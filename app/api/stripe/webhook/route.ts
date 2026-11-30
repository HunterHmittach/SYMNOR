import { NextResponse } from "next/server";
import type Stripe from "stripe";
import supabaseAdmin from "@/lib/supabase-admin";
import { stripe } from "@/lib/stripe";
import { confirmCheckout, ConfirmationError } from "@/lib/confirm-checkout";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 1_048_576;

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function parseOrderId(value: string | undefined) {
  const id = value && /^\d+$/.test(value) ? Number(value) : NaN;
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function logFailure(event: Stripe.Event, stage: string, code: string) {
  // Keep customer information, tokens and provider error bodies out of logs.
  console.error("SYMNOR webhook requires attention", { eventId: event.id, type: event.type, stage, code });
}

async function checkEmails(orderId: number) {
  const { data, error } = await supabaseAdmin.from("symnor_order_emails")
    .select("kind, status").eq("order_id", orderId);
  if (error) throw error;
  const jobs = (data || []) as { kind: string; status: string }[];
  if (jobs.length !== 2 || !jobs.some((job) => job.kind === "customer") || !jobs.some((job) => job.kind === "admin")) {
    throw new Error("Order email records are incomplete.");
  }
  return {
    pending: jobs.some((job) => job.status !== "sent" && job.status !== "review"),
    review: jobs.some((job) => job.status === "review"),
  };
}

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  if (!signature) return reply({ error: "Missing webhook signature." }, 400);
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!secret) {
    console.error("SYMNOR webhook signing secret is not configured.");
    return reply({ error: "Webhook temporarily unavailable." }, 503);
  }

  let event: Stripe.Event;
  try {
    const length = req.headers.get("content-length");
    if (length && Number(length) > MAX_BODY_BYTES) return reply({ error: "Webhook payload is too large." }, 413);
    // Verify the exact bytes Stripe sent, before parsing or trusting event data.
    const raw = Buffer.from(await req.arrayBuffer());
    if (raw.byteLength > MAX_BODY_BYTES) return reply({ error: "Webhook payload is too large." }, 413);
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return reply({ error: "Invalid webhook signature or payload." }, 400);
  }

  if (!event || typeof event !== "object" || typeof event.id !== "string" || !event.id || typeof event.type !== "string" || !event.type || !event.data?.object) return reply({ error: "Invalid webhook event." }, 400);

  let stage = "event mapping";
  try {
    let sessionId: string;
    let orderId: number;

    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object;
      const id = parseOrderId(session.metadata?.order_id);
      // Other Checkout integrations can share the same Stripe account.
      if (id === null) return reply({ received: true, ignored: true });
      sessionId = session.id;
      orderId = id;
    } else if (event.type === "payment_intent.succeeded") {
      const intent = event.data.object;
      const id = parseOrderId(intent.metadata?.order_id);
      if (id === null) return reply({ received: true, ignored: true });
      stage = "Checkout session lookup";
      const sessions = await stripe.checkout.sessions.list({ payment_intent: intent.id, limit: 2 });
      const matches = sessions.data.filter((session) => {
        const linkedIntent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
        return linkedIntent === intent.id && parseOrderId(session.metadata?.order_id) === id
          && (!intent.metadata?.user_id || session.metadata?.user_id === intent.metadata.user_id);
      });
      // A PaymentIntent can arrive before its Checkout session is visible.
      // Retry unresolved/ambiguous mappings rather than marking an order paid.
      if (sessions.has_more || matches.length !== 1) {
        logFailure(event, stage, "CHECKOUT_SESSION_UNRESOLVED");
        return reply({ error: "Checkout session is not ready for confirmation." }, 503);
      }
      sessionId = matches[0].id;
      orderId = id;
    } else return reply({ received: true, ignored: true });

    stage = "payment confirmation";
    // The shared service retrieves current Stripe data and checks ownership,
    // amount, currency, refunds and saved order state before recording payment.
    const confirmation = await confirmCheckout(sessionId, orderId);

    stage = "email completion";
    const emails = await checkEmails(confirmation.order_id);
    if (emails.pending) {
      logFailure(event, stage, "EMAILS_PENDING");
      // Payment is already recorded; retries only resume outstanding emails.
      return reply({ error: "Order confirmed; email processing is still pending." }, 503);
    }
    if (emails.review) logFailure(event, stage, "EMAIL_REQUIRES_MANUAL_REVIEW");
    return reply({ received: true, ...(emails.review ? { review_required: true } : {}) });
  } catch (error) {
    if (error instanceof ConfirmationError) {
      if (error.code === "PAYMENT_PENDING" && event.type === "checkout.session.completed") {
        // Delayed payment methods are completed by a later success event.
        return reply({ received: true, awaiting_payment: true });
      }
      if (error.code === "PAYMENT_NOT_COMPLETED" && event.type === "checkout.session.completed") {
        return reply({ received: true, payment_not_completed: true });
      }
      logFailure(event, stage, error.code);
      return reply({ error: "Payment confirmation is pending or requires review." }, 503);
    }
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "unknown";
    logFailure(event, stage, code);
    return reply({ error: "Webhook processing could not be completed. Please retry." }, 503);
  }
}



