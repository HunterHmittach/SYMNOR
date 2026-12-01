import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store, max-age=0", Vary: "Authorization" };
const statuses = new Set(["all","to_fulfil","pending","paid","processing","shipped","fulfilled","delivered","completed","cancelled","refunded","failed"]);
function reply(body: unknown, status = 200) { return NextResponse.json(body, { status, headers }); }
function failure(error: { code?: string; message?: string }) {
  if (error.code === "42501") return reply({ error: "Your role cannot view individual orders." }, 403);
  if (error.message === "ORDER_NOT_FOUND") return reply({ error: "This order could not be found." }, 404);
  if (["PGRST202","42P01","42883"].includes(error.code || "")) {
    return reply({ error: "The order workspace database setup is not installed yet.", code: "ADMIN_ORDERS_SETUP_REQUIRED" }, 503);
  }
  if (["INVALID_ORDER_FILTERS","INVALID_ORDER_ID"].includes(error.message || "")) return reply({ error: "Please check the order filters." }, 400);
  console.error("SYMNOR order workspace failed", { code: error.code || "unknown" });
  return reply({ error: "The orders could not be loaded. Please try again." }, 503);
}
export async function GET(req: Request) {
  try {
    const token = /^Bearer ([^\s]+)$/i.exec(req.headers.get("authorization") || "")?.[1];
    if (!token || token.length > 8192) return reply({ error: "Please sign in again." }, 401);
    const { data: auth, error: authError } = await supabaseAdmin.auth.getUser(token);
    if (authError || !auth.user?.email_confirmed_at) return reply({ error: "Please sign in again." }, 401);
    const params = new URL(req.url).searchParams;
    if (params.has("order")) {
      const id = params.get("order") || "";
if (
  !/^[1-9]\d{0,18}$/.test(id) ||
  BigInt(id) > BigInt("9223372036854775807")
) {
  return reply({ error: "Invalid order reference." }, 400);
}      const { data, error } = await supabaseAdmin.rpc("symnor_admin_order", { p_actor: auth.user.id, p_order_id: id });
      if (error) return failure(error);
      if (!data) return reply({ error: "No order details were returned." }, 503);
      return reply(data);
    }
    const pageRaw = params.get("page") || "1";
    const sizeRaw = params.get("size") || "25";
    const query = (params.get("q") || "").trim();
    const status = params.get("status") || "all";
    const period = params.get("period") || "all";
    if (!/^[1-9]\d{0,6}$/.test(pageRaw) || Number(pageRaw) > 1000000 || !["25","50"].includes(sizeRaw) || query.length > 120 || !statuses.has(status) || !["all","7","30","90"].includes(period)) {
      return reply({ error: "Please check the period, status and search filters." }, 400);
    }
    const { data, error } = await supabaseAdmin.rpc("symnor_admin_orders", {
      p_actor: auth.user.id, p_page: Number(pageRaw), p_page_size: Number(sizeRaw), p_query: query, p_status: status, p_period: period,
    });
    if (error) return failure(error);
    if (!data) return reply({ error: "No order data was returned." }, 503);
    return reply(data);
  } catch {
    return reply({ error: "The order workspace is temporarily unavailable." }, 503);
  }
}
