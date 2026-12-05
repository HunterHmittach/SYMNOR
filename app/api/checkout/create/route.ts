import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import supabaseAdmin from "@/lib/supabase-admin";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";

type CartLine = { id: number; size: string | null; quantity: number; quoted: number | null };
type Product = { checkout_enabled: boolean; id: number; name: string; price: number | string | null; image_url: string | null };
type SnapshotItem = { product_id: number; name: string; size: string | null; quantity: number; unit_amount: number; image: string | null };
type Snapshot = { email: string; origin: string; items: SnapshotItem[]; total_cents: number };
type Attempt = { user_id: string; request_key: string; cart_hash: string; order_id: number; snapshot: Snapshot; stripe_session_id: string | null; created_at: string };

const ATTEMPTS = "symnor_checkout_attempts";
const MAX_BODY_BYTES = 65_536;
const MAX_TOTAL_CENTS = 99_999_999;

class CheckoutError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function numeric(value: unknown) {
  return typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
}

function cents(value: unknown) {
  const price = numeric(value);
  const amount = Math.round(price * 100);
  return Number.isFinite(price) && price > 0 && Number.isSafeInteger(amount)
    && Math.abs(price * 100 - amount) < 1e-7 ? amount : null;
}

function parseLines(body: unknown): CartLine[] {
  const cart = body && typeof body === "object" ? (body as Record<string, unknown>).cart : null;
  if (!Array.isArray(cart) || cart.length < 1 || cart.length > 100) {
    throw new CheckoutError(400, "INVALID_CART", "Please review the items in your bag.");
  }
  const variants = new Map<string, CartLine>();
  for (const raw of cart) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new CheckoutError(400, "INVALID_CART", "Please review your bag.");
    const row = raw as Record<string, unknown>;
    const id = numeric(row.id);
    const quantity = numeric(row.quantity);
    if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 999
      || (row.size != null && (typeof row.size !== "string" || row.size.length > 80))) {
      throw new CheckoutError(400, "INVALID_CART", "Please review the product quantities and sizes in your bag.");
    }
    const size = typeof row.size === "string" ? row.size.trim() || null : null;
    const quoted = row.price === undefined ? null : cents(row.price);
    if (row.price !== undefined && quoted === null) throw new CheckoutError(400, "INVALID_CART", "Please refresh the prices in your bag.");
    const key = JSON.stringify([id, size]);
    const previous = variants.get(key);
    if (previous) {
      if (previous.quoted !== quoted || previous.quantity + quantity > 999) throw new CheckoutError(400, "INVALID_CART", "Please review your bag.");
      previous.quantity += quantity;
    } else variants.set(key, { id, quantity, size, quoted });
  }
  return [...variants.values()].sort((a, b) => a.id - b.id || (a.size || "").localeCompare(b.size || "", "en"));
}

function checkoutOrigin(req: Request) {
  const incoming = new URL(req.url);
  if (process.env.NODE_ENV !== "production" && ["localhost", "127.0.0.1", "[::1]"].includes(incoming.hostname)) return incoming.origin;
  const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://symnor.com");
  if (origin.protocol !== "https:" || origin.username || origin.password) throw new Error("Invalid checkout origin configuration.");
  return origin.origin;
}

function productImage(image: string | null, origin: string) {
  if (!image || image.includes("\\") || image.startsWith("//")) return null;
  try {
    const url = new URL(image, origin);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

function databaseError(error: { message?: string; code?: string }): never {
  if (error.message?.includes("CHECKOUT_KEY_CONFLICT")) throw new CheckoutError(409, "KEY_CONFLICT", "This checkout request changed. Reload checkout to start again.");
  if (error.message?.includes("CHECKOUT_RATE_LIMIT")) throw new CheckoutError(429, "RATE_LIMIT", "Too many checkout attempts. Please try again later.");
  throw error;
}

function readAttempt(value: unknown): Attempt {
  const attempt = value as Attempt | null;
  if (!attempt || !Number.isSafeInteger(Number(attempt.order_id)) || Number(attempt.order_id) <= 0
    || !attempt.snapshot || !Array.isArray(attempt.snapshot.items) || !attempt.snapshot.items.length
    || !Number.isSafeInteger(attempt.snapshot.total_cents) || attempt.snapshot.total_cents < 50
    || Number.isNaN(new Date(attempt.created_at).getTime())) throw new Error("Invalid saved checkout attempt.");
  return { ...attempt, order_id: Number(attempt.order_id) };
}

function verifySession(session: Stripe.Checkout.Session, attempt: Attempt, ownerTest = false) {
  if (session.metadata?.order_id !== String(attempt.order_id) || session.metadata?.user_id !== attempt.user_id
    || session.amount_total !== attempt.snapshot.total_cents || session.currency !== "eur") throw new Error("Checkout session does not match the saved order.");
  if (session.status === "complete") throw new CheckoutError(409, "CHECKOUT_COMPLETE", "This checkout has already completed. Please view your orders.");
  if (session.status !== "open" || session.expires_at <= Math.floor(Date.now() / 1000)) throw new CheckoutError(409, "RESTART_REQUIRED", "This checkout has expired. Reload checkout to start again.");
  if (ownerTest) {
    if (session.livemode !== false || !session.url) throw new Error("Invalid Sandbox session.");
    const destination = new URL(session.url);
    if (destination.protocol !== "https:" || destination.hostname !== "checkout.stripe.com" || destination.username || destination.password) throw new Error("Invalid Sandbox destination.");
  } else if (!session.client_secret) throw new Error("Checkout session has no client secret.");
}

export async function POST(req: Request) {
  let stage = "authentication";
  try {
    const token = req.headers.get("authorization")?.match(/^Bearer ([^\s]+)$/i)?.[1];
    if (!token) throw new CheckoutError(401, "SIGN_IN_REQUIRED", "Please sign in before checkout.");
    const { data: authData, error: authError } = await supabaseAdmin.auth.getUser(token);
    if (authError || !authData.user?.email) throw new CheckoutError(401, "SIGN_IN_REQUIRED", "Please sign in again before checkout.");
    const user = authData.user;
    const email = user.email!;
    const ownerTest = req.headers.get("x-symnor-owner-test") === "1";
    if (ownerTest) {
      if (!process.env.STRIPE_SECRET_KEY?.trim().startsWith("sk_test_")) throw new CheckoutError(403, "TEST_DISABLED", "Sandbox testing is unavailable.");
      const { data: role, error: roleError } = await supabaseAdmin.rpc("symnor_staff_role", { p_actor: user.id });
      if (roleError || role !== "owner") throw new CheckoutError(403, "OWNER_REQUIRED", "Only an active Owner can start this test.");
    }
    const requestKey = req.headers.get("idempotency-key") || "";
    if (!/^[A-Za-z0-9_-]{16,128}$/.test(requestKey)) throw new CheckoutError(400, "INVALID_REQUEST_KEY", "Reload checkout to start a new payment attempt.");

    stage = "validation";
    const contentLength = req.headers.get("content-length");
    if (contentLength && Number(contentLength) > MAX_BODY_BYTES) throw new CheckoutError(413, "REQUEST_TOO_LARGE", "Your bag contains too much data.");
    const text = await req.text();
    if (Buffer.byteLength(text, "utf8") > MAX_BODY_BYTES) throw new CheckoutError(413, "REQUEST_TOO_LARGE", "Your bag contains too much data.");
    let body: unknown;
    try { body = JSON.parse(text); } catch { throw new CheckoutError(400, "INVALID_JSON", "The checkout request could not be read."); }
    const lines = parseLines(body);
    if (ownerTest && (lines.length !== 1 || lines[0].id !== 69 || lines[0].quantity !== 1 || lines[0].size !== null || lines[0].quoted !== 100)) throw new CheckoutError(400, "INVALID_TEST", "Use the fixed one-euro test selection.");
    const origin = checkoutOrigin(req);
    const cartHash = createHash("sha256").update(JSON.stringify({ lines, origin, ...(ownerTest ? { ownerTest: true } : {}) })).digest("hex");

    stage = "product availability";
    const { data: available, error: availabilityError } = await supabaseAdmin.from("products").select("id, name, price, image_url, checkout_enabled").in("id", [...new Set(lines.map((line) => line.id))]);
    if (availabilityError) databaseError(availabilityError);
    const products = new Map(((available || []) as Product[]).map((product) => [Number(product.id), product]));
    if (ownerTest) {
      const testProduct = products.get(69);
      if (!testProduct) throw new CheckoutError(409, "PRODUCT_UNAVAILABLE", "The test reference product was not found.");
      // A request-local snapshot only. Never update the catalogue or sales flag.
      products.set(69, { ...testProduct, name: "[TEST] First Wing Cap", price: 1, checkout_enabled: true });
    }
    if (lines.some((line) => products.get(line.id)?.checkout_enabled !== true)) {
      throw new CheckoutError(409, "PRODUCT_UNAVAILABLE", "A piece in your bag is not available for purchase yet. Please review your bag.");
    }

    stage = "saved checkout lookup";
    const { data: existing, error: lookupError } = await supabaseAdmin.from(ATTEMPTS).select("*").eq("user_id", user.id).eq("request_key", requestKey).maybeSingle();
    if (lookupError) databaseError(lookupError);
    let attempt: Attempt;

    if (existing) attempt = readAttempt(existing);
    else {
      const items: SnapshotItem[] = lines.map((line) => {
        const product = products.get(line.id);
        if (!product) throw new CheckoutError(409, "PRODUCT_UNAVAILABLE", "A product is no longer available. Please review your bag.");
        const amount = cents(product.price);
        if (amount === null || !product.name?.trim() || product.name.length > 200) throw new Error("Invalid product configuration.");
        return { product_id: line.id, name: product.name.trim(), size: line.size, quantity: line.quantity, unit_amount: amount, image: productImage(product.image_url, origin) };
      });
      const totalCents = items.reduce((sum, item) => sum + item.unit_amount * item.quantity, 0);
      if (!Number.isSafeInteger(totalCents) || totalCents < 50 || totalCents > MAX_TOTAL_CENTS) throw new CheckoutError(400, "INVALID_TOTAL", "Please review your order total.");

      if (lines.some((line, index) => line.quoted !== null && line.quoted !== items[index].unit_amount)) {
        return reply({ error: "Prices have changed. Please review the updated bag.", code: "PRICES_CHANGED", cart: items.map((item) => ({ id: item.product_id, name: item.name, price: item.unit_amount / 100, image: item.image || "", image_url: item.image || "", size: item.size, quantity: item.quantity })) }, 409);
      }

      stage = "order preparation";
      const snapshot: Snapshot = { email, origin, items, total_cents: totalCents };
      const { data: prepared, error: prepareError } = await supabaseAdmin.rpc("symnor_prepare_checkout", { p_user_id: user.id, p_request_key: requestKey, p_cart_hash: cartHash, p_snapshot: snapshot });
      if (prepareError) databaseError(prepareError);
      attempt = readAttempt(prepared);
    }

    if (attempt.user_id !== user.id || attempt.cart_hash !== cartHash) throw new CheckoutError(409, "KEY_CONFLICT", "This checkout request changed. Reload checkout to start again.");
    if (attempt.snapshot.email !== email) throw new CheckoutError(409, "RESTART_REQUIRED", "Your account details changed. Reload checkout to start again.");
    const age = Date.now() - new Date(attempt.created_at).getTime();
    if (age < -60_000 || age > 23 * 60 * 60 * 1000) throw new CheckoutError(409, "RESTART_REQUIRED", "This checkout attempt expired. Reload checkout to start again.");

    stage = "order state verification";
    const { data: savedOrder, error: stateError } = await supabaseAdmin.from("orders").select("id, status, total").eq("id", attempt.order_id).eq("user_id", user.id).maybeSingle();
    if (stateError) databaseError(stateError);
    if (!savedOrder || cents(savedOrder.total) !== attempt.snapshot.total_cents) throw new Error("Saved order does not match checkout.");
    if (["paid", "shipped", "fulfilled", "delivered"].includes(String(savedOrder.status))) throw new CheckoutError(409, "CHECKOUT_COMPLETE", "This order has already been paid. Please view your orders.");
    if (savedOrder.status !== "pending") throw new CheckoutError(409, "RESTART_REQUIRED", "This order is no longer payable. Reload checkout to start again.");

    stage = "Stripe checkout";
    let session: Stripe.Checkout.Session;
    if (attempt.stripe_session_id) session = await stripe.checkout.sessions.retrieve(attempt.stripe_session_id);
    else {
      const metadata = { order_id: String(attempt.order_id), user_id: user.id, customer_email: attempt.snapshot.email };
      const stripeKey = createHash("sha256").update(`${user.id}:${requestKey}:${cartHash}`).digest("hex");
      session = await stripe.checkout.sessions.create({
        ui_mode: ownerTest ? "hosted" : "embedded", mode: "payment", locale: "en", customer_email: attempt.snapshot.email,
        client_reference_id: String(attempt.order_id),
        line_items: attempt.snapshot.items.map((item) => ({
          price_data: { currency: "eur", unit_amount: item.unit_amount, product_data: { name: item.size ? `${item.name} - Size ${item.size}` : item.name, ...(item.image ? { images: [item.image] } : {}) } }, quantity: item.quantity,
        })),
        metadata, payment_intent_data: { metadata },
        ...(ownerTest ? {
          success_url: `${attempt.snapshot.origin}/checkout/success?order=${attempt.order_id}&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${attempt.snapshot.origin}/admin/checkout-test`,
        } : {
          redirect_on_completion: "if_required" as const,
          return_url: `${attempt.snapshot.origin}/checkout/success?order=${attempt.order_id}&session_id={CHECKOUT_SESSION_ID}`,
        }),
      }, { idempotencyKey: `symnor-checkout-${stripeKey}` });
    }
    verifySession(session, attempt, ownerTest);

    stage = "checkout session recording";
    const { data: recorded, error: recordError } = await supabaseAdmin.from(ATTEMPTS).update({ stripe_session_id: session.id }).eq("user_id", user.id).eq("request_key", requestKey).eq("order_id", attempt.order_id).select("order_id").maybeSingle();
    if (recordError) databaseError(recordError);
    if (!recorded) throw new Error("Checkout session could not be recorded.");
    // Store the actual PaymentIntent ID only; never put a cs_ ID in that field.
    const intentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
    if (intentId) {
      const { error: intentError } = await supabaseAdmin.from("orders").update({ payment_intent_id: intentId }).eq("id", attempt.order_id).eq("user_id", user.id);
      if (intentError) databaseError(intentError);
    }
    if (ownerTest) return reply({ success: true, order_id: attempt.order_id, url: session.url });
    return reply({ success: true, order_id: attempt.order_id, session_id: session.id, clientSecret: session.client_secret });
  } catch (error) {
    if (error instanceof CheckoutError) return reply({ error: error.message, code: error.code }, error.status);
    const details = error as { code?: unknown; statusCode?: unknown } | null;
    const code = typeof details?.code === "string" ? details.code : "unknown";
    console.error("SYMNOR checkout failed", { stage, code });
    if (code === "idempotency_key_in_use" || details?.statusCode === 409) return reply({ error: "This checkout is still being prepared. Please try again shortly.", code: "CHECKOUT_BUSY" }, 409);
    return reply({ error: "We could not prepare your checkout. Please try again or contact SYMNOR.", code: "CHECKOUT_FAILED" }, 500);
  }
}





