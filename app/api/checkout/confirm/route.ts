import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";
import { confirmCheckout, ConfirmationError } from "@/lib/confirm-checkout";

export const runtime = "nodejs";

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  try {
    const token = req.headers.get("authorization")?.match(/^Bearer ([^\s]+)$/i)?.[1];
    if (!token) return reply({ success: false, confirmed: false, code: "SIGN_IN_REQUIRED", error: "Please sign in to confirm your order." }, 401);
    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data.user?.email) return reply({ success: false, confirmed: false, code: "SIGN_IN_REQUIRED", error: "Please sign in again to confirm your order." }, 401);
    const text = await req.text();
    if (Buffer.byteLength(text, "utf8") > 4096) return reply({ success: false, confirmed: false, error: "The confirmation request is too large." }, 413);
    let body: unknown;
    try { body = JSON.parse(text); } catch { return reply({ success: false, confirmed: false, error: "The confirmation request could not be read." }, 400); }
    const values = body && typeof body === "object" ? body as Record<string, unknown> : {};
    const sessionId = typeof values.sessionId === "string" ? values.sessionId : "";
    const orderId = typeof values.orderId === "number" ? values.orderId : typeof values.orderId === "string" && /^\d+$/.test(values.orderId) ? Number(values.orderId) : NaN;
    if (!/^cs_[A-Za-z0-9_]{1,240}$/.test(sessionId) || sessionId.includes("_secret_") || !Number.isSafeInteger(orderId) || orderId <= 0) {
      return reply({ success: false, confirmed: false, error: "The payment reference is missing or invalid." }, 400);
    }
    return reply(await confirmCheckout(sessionId, orderId, { id: data.user.id, email: data.user.email }));
  } catch (error) {
    if (error instanceof ConfirmationError) return reply({ success: false, confirmed: false, code: error.code, error: error.message }, error.status);
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "unknown";
    console.error("SYMNOR payment confirmation failed", { code });
    return reply({ success: false, confirmed: false, code: "CONFIRMATION_UNAVAILABLE", error: "We could not confirm your order yet. Please try again or contact SYMNOR." }, 503);
  }
}



