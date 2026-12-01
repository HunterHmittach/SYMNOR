import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store, max-age=0", Vary: "Authorization" };
const checks = new Set(["all", "missing_image", "missing_description", "missing_category", "review_price"]);
const sorts = new Set(["newest", "name", "price_low", "price_high"]);
function reply(body: unknown, status = 200) { return NextResponse.json(body, { status, headers }); }

export async function GET(req: Request) {
  try {
    const token = /^Bearer ([^\s]+)$/i.exec(req.headers.get("authorization") || "")?.[1];
    if (!token || token.length > 8192) return reply({ error: "Please sign in again." }, 401);
    const { data: auth, error: authError } = await supabaseAdmin.auth.getUser(token);
    if (authError || !auth.user?.email_confirmed_at) return reply({ error: "Please sign in again." }, 401);
    const params = new URL(req.url).searchParams;
    const page = params.get("page") || "1";
    const size = params.get("size") || "25";
    const query = (params.get("q") || "").trim();
    const category = params.get("category") || "";
    const check = params.get("check") || "all";
    const sort = params.get("sort") || "newest";
    if (!/^[1-9]\d{0,6}$/.test(page) || Number(page) > 1000000 || !["25", "50"].includes(size)
      || query.length > 120 || category.length > 200 || !checks.has(check) || !sorts.has(sort)) {
      return reply({ error: "Please check the product filters." }, 400);
    }
    const { data, error } = await supabaseAdmin.rpc("symnor_admin_products", {
      p_actor: auth.user.id, p_page: Number(page), p_page_size: Number(size), p_query: query,
      p_category: category, p_check: check, p_sort: sort,
    });
    if (error) {
      if (error.code === "42501") return reply({ error: "Your role cannot view the product catalogue." }, 403);
      if (error.message === "INVALID_PRODUCT_FILTERS") return reply({ error: "Please check the product filters." }, 400);
      if (["PGRST202", "42P01", "42883"].includes(error.code || "")) {
        return reply({ error: "The product workspace database setup is not installed yet.", code: "ADMIN_PRODUCTS_SETUP_REQUIRED" }, 503);
      }
      console.error("SYMNOR product workspace failed", { code: error.code || "unknown" });
      return reply({ error: "The products could not be loaded. Please try again." }, 503);
    }
    if (!data) return reply({ error: "No product data was returned." }, 503);
    return reply(data);
  } catch {
    return reply({ error: "The product workspace is temporarily unavailable." }, 503);
  }
}
