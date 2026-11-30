import "server-only";
import { randomUUID } from "node:crypto";
import type Stripe from "stripe";
import { Resend, type CreateEmailOptions } from "resend";
import supabaseAdmin from "@/lib/supabase-admin";
import { stripe } from "@/lib/stripe";

type Actor = { id: string; email: string };
type Item = { product_id: number; product_name: string | null; size: string | null; quantity: number; price: number | string };
type Purchased = { id: number; size: string | null; quantity: number };
type Receipt = { order_id: number; total_cents: number; purchased: Purchased[] };
type Recorded = { order_id: number; receipt: Receipt };

export class ConfirmationError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}

function money(cents: number) { return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" }).format(cents / 100); }
function priceCents(value: unknown) {
  if ((typeof value !== "number" && typeof value !== "string") || String(value).trim() === "") return null;
  const amount = Number(value) * 100;
  return Number.isFinite(amount) && amount >= 0 && Number.isSafeInteger(Math.round(amount)) && Math.abs(amount - Math.round(amount)) < 1e-7 ? Math.round(amount) : null;
}
function escapeHtml(value: string) { return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!); }
function emailAddress(value: string) { return value.length <= 254 && /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(value); }
function logFailure(stage: string, error: unknown) {
  const problem = error as { code?: unknown; name?: unknown } | null;
  console.error("SYMNOR confirmation failed", { stage, code: typeof problem?.code === "string" ? problem.code : typeof problem?.name === "string" ? problem.name : "unknown" });
}

function mailPayloads(orderId: number, name: string, email: string, totalCents: number, items: Item[]) {
  const from = process.env.ORDER_FROM_EMAIL?.trim() || "SYMNOR <onboarding@resend.dev>";
  const configuredAdmin = process.env.ORDER_EMAIL?.trim() || "symnorofficial@gmail.com";
  const adminEmail = emailAddress(configuredAdmin) ? configuredAdmin : "symnorofficial@gmail.com";
  const summary = items.map((item) => `${item.product_name || "SYMNOR piece"}${item.size ? ` / ${item.size}` : ""} × ${item.quantity} — ${money(priceCents(item.price)! * item.quantity)}`).join("\n");
  const rows = items.map((item) => `<tr><td style="padding:16px 0;border-bottom:1px solid #d8d3c9">${escapeHtml(item.product_name || "SYMNOR piece")}${item.size ? `<br><span style="color:#69655f">Size ${escapeHtml(item.size)}</span>` : ""}<br><span style="color:#69655f">Quantity ${item.quantity}</span></td><td style="text-align:right;padding:16px 0;border-bottom:1px solid #d8d3c9">${money(priceCents(item.price)! * item.quantity)}</td></tr>`).join("");
  const html = (admin: boolean) => `<div style="background:#f4f1ea;color:#141414;padding:40px 24px;font-family:Arial,Helvetica,sans-serif"><div style="max-width:560px;margin:auto"><p style="letter-spacing:6px;font-family:Georgia,serif;font-size:24px">SYMNOR</p><h1 style="font-family:Georgia,serif;font-size:38px;font-weight:normal">${admin ? "A new paid order." : "Your order is confirmed."}</h1><p>${admin ? `Customer: ${escapeHtml(name)}<br>Email: ${escapeHtml(email)}` : `Thank you for your order, ${escapeHtml(name)}.`}</p><p>Order #${orderId}</p><table style="width:100%;border-collapse:collapse">${rows}</table><p style="font-size:20px;margin-top:28px">Total ${money(totalCents)}</p><p>${admin ? "Payment has been confirmed. Review the order before dispatch." : "Your payment has been confirmed. Keep this email for your records."}</p><p><a style="color:#213b40" href="https://symnor.com/${admin ? "admin/orders" : `account/orders/${orderId}`}">${admin ? "View orders" : "View your order"}</a></p><p style="margin-top:40px;color:#69655f;font-size:12px">SYMNOR · Tangier / Amsterdam<br>A symphony of light.</p></div></div>`;
  const base = { from, replyTo: "symnorofficial@gmail.com" };
  return {
    customer: { ...base, to: email, subject: `SYMNOR — Order confirmation #${orderId}`, html: html(false), text: `SYMNOR\n\nThank you for your order, ${name}.\nYour payment is confirmed.\nOrder #${orderId}\n\n${summary}\n\nTotal ${money(totalCents)}\n\nhttps://symnor.com/account/orders/${orderId}\n\nsymnorofficial@gmail.com` },
    admin: { ...base, to: adminEmail, subject: `SYMNOR — New paid order #${orderId}`, html: html(true), text: `SYMNOR\nNew paid order #${orderId}\nCustomer: ${name}\nEmail: ${email}\n\n${summary}\n\nTotal ${money(totalCents)}` },
  };
}

async function sendOrderEmails(orderId: number): Promise<"sent" | "pending" | "review"> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (apiKey) {
    const resend = new Resend(apiKey);
    for (const kind of ["customer", "admin"] as const) {
      const lease = randomUUID();
      try {
        const { data: job, error: claimError } = await supabaseAdmin.rpc("symnor_claim_order_email", { p_order_id: orderId, p_kind: kind, p_lease: lease });
        if (claimError) throw claimError;
        if (!job) continue;
        let providerId: string | null = null;
        try {
          const { data, error } = await resend.emails.send(job.payload as CreateEmailOptions, { idempotencyKey: `symnor-paid-order/${orderId}/${kind}/v1` });
          if (error || !data?.id) logFailure("email provider", error);
          else providerId = data.id;
        } catch (error) { logFailure("email transport", error); }
        const { error: finishError } = await supabaseAdmin.rpc("symnor_finish_order_email", { p_order_id: orderId, p_kind: kind, p_lease: lease, p_provider_id: providerId });
        if (finishError) throw finishError;
      } catch (error) { logFailure("email bookkeeping", error); }
    }
  }
  const { data: customer, error } = await supabaseAdmin.from("symnor_order_emails").select("status").eq("order_id", orderId).eq("kind", "customer").maybeSingle();
  if (error) { logFailure("email status", error); return "pending"; }
  return customer?.status === "sent" ? "sent" : customer?.status === "review" ? "review" : "pending";
}

// Call only from a verified customer request or a signature-verified Stripe webhook.
export async function confirmCheckout(sessionId: string, expectedOrderId?: number, actor?: Actor) {
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge"] });
  const orderText = session.metadata?.order_id || "";
  const ownerId = session.metadata?.user_id || "";
  const orderId = /^\d+$/.test(orderText) ? Number(orderText) : NaN;
  if (!Number.isSafeInteger(orderId) || orderId <= 0 || !/^[0-9a-f-]{36}$/i.test(ownerId)
    || (expectedOrderId !== undefined && expectedOrderId !== orderId) || (actor && actor.id !== ownerId)
    || (session.client_reference_id && session.client_reference_id !== String(orderId))) {
    throw new ConfirmationError(404, "ORDER_NOT_FOUND", "This payment could not be matched to your order.");
  }
  const { data: order, error: orderError } = await supabaseAdmin.from("orders").select("id, user_id, email, total, status, payment_intent_id").eq("id", orderId).eq("user_id", ownerId).maybeSingle();
  if (orderError) throw orderError;
  if (!order) throw new ConfirmationError(404, "ORDER_NOT_FOUND", "This order could not be found in your account.");
  if (session.status === "expired" && session.payment_status !== "paid") throw new ConfirmationError(409, "PAYMENT_NOT_COMPLETED", "This checkout expired without a confirmed payment.");
  if (session.status !== "complete" || session.payment_status !== "paid") throw new ConfirmationError(202, "PAYMENT_PENDING", "Your payment is not confirmed yet.");
  const amount = priceCents(order.total);
  if (session.mode !== "payment" || session.currency !== "eur" || amount === null || amount <= 0 || session.amount_total !== amount) {
    throw new ConfirmationError(409, "PAYMENT_REVIEW", "The payment details need to be reviewed. Please contact SYMNOR.");
  }
  let intent: Stripe.PaymentIntent;
  if (typeof session.payment_intent === "string") intent = await stripe.paymentIntents.retrieve(session.payment_intent, { expand: ["latest_charge"] });
  else if (session.payment_intent) intent = session.payment_intent;
  else throw new ConfirmationError(409, "PAYMENT_REVIEW", "The payment details need to be reviewed. Please contact SYMNOR.");
  if (intent.status !== "succeeded") throw new ConfirmationError(202, "PAYMENT_PENDING", "Your payment is still being processed.");
  const charge = typeof intent.latest_charge === "string" ? await stripe.charges.retrieve(intent.latest_charge) : intent.latest_charge;
  if (!/^pi_[A-Za-z0-9_]+$/.test(intent.id) || intent.currency !== "eur" || intent.amount !== amount || intent.amount_received !== amount
    || (intent.metadata?.order_id && intent.metadata.order_id !== String(orderId))
    || (intent.metadata?.user_id && intent.metadata.user_id !== ownerId)
    || charge?.refunded || (charge?.amount_refunded || 0) > 0) {
    throw new ConfirmationError(409, "PAYMENT_REVIEW", "The payment details need to be reviewed. Please contact SYMNOR.");
  }

  const { data, error: itemsError } = await supabaseAdmin.from("order_items").select("product_id, product_name, size, quantity, price").eq("order_id", orderId);
  if (itemsError) throw itemsError;
  const items = (data || []) as Item[];
  if (!items.length || items.some((item) => !Number.isSafeInteger(Number(item.product_id)) || Number(item.product_id) <= 0 || !Number.isSafeInteger(item.quantity) || item.quantity <= 0 || priceCents(item.price) === null)
    || items.reduce((sum, item) => sum + priceCents(item.price)! * item.quantity, 0) !== amount) {
    throw new ConfirmationError(409, "PAYMENT_REVIEW", "Your order details need to be reviewed. Please contact SYMNOR.");
  }
  const email = actor?.email || order.email;
  if (typeof email !== "string" || !emailAddress(email)) throw new ConfirmationError(409, "PAYMENT_REVIEW", "Your order email needs to be reviewed. Please contact SYMNOR.");
  const name = (session.customer_details?.name || "SYMNOR customer").slice(0, 200);
  const payloads = mailPayloads(orderId, name, email, amount, items);
  const receipt: Receipt = { order_id: orderId, total_cents: amount, purchased: items.map((item) => ({ id: Number(item.product_id), size: item.size || null, quantity: item.quantity })) };
  const { data: saved, error: saveError } = await supabaseAdmin.rpc("symnor_confirm_checkout", {
    p_user_id: ownerId, p_order_id: orderId, p_session_id: session.id, p_intent_id: intent.id,
    p_amount_cents: amount, p_receipt: receipt, p_customer_email: payloads.customer, p_admin_email: payloads.admin,
  });
  if (saveError) {
    if (saveError.message?.includes("ORDER_NOT_FOUND")) throw new ConfirmationError(404, "ORDER_NOT_FOUND", "This order could not be found in your account.");
    if (/PAYMENT_MISMATCH|ORDER_REQUIRES_REVIEW/.test(saveError.message || "")) throw new ConfirmationError(409, "PAYMENT_REVIEW", "This order needs to be reviewed. Please contact SYMNOR.");
    throw saveError;
  }
  const recorded = saved as Recorded | null;
  if (!recorded?.receipt || Number(recorded.order_id) !== orderId) throw new Error("Payment receipt was not recorded.");
  let emailStatus: "sent" | "pending" | "review" = "pending";
  // Email delivery failures never turn a confirmed payment into a failed payment.
  try { emailStatus = await sendOrderEmails(orderId); } catch (error) { logFailure("email dispatch", error); }
  return { success: true, confirmed: true, order_id: orderId, email_status: emailStatus, total_cents: recorded.receipt.total_cents, purchased: recorded.receipt.purchased };
}



