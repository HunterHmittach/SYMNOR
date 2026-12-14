import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store, max-age=0", Vary: "Authorization" };
function reply(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers });
}
async function actor(req: Request) {
  const match = /^Bearer ([^\s]+)$/i.exec(req.headers.get("authorization") || "");
  if (!match || match[1].length > 8192) return null;
  const { data, error } = await supabaseAdmin.auth.getUser(match[1]);
  return error || !data.user?.email_confirmed_at ? null : data.user.id;
}
function failure(error: { code?: string; message?: string }) {
  const code = error.code || "unknown";
  if (code === "42501") return reply({ error: "This account does not have workspace access." }, 403);
  if (["PGRST202", "42P01", "42883"].includes(code)) {
    return reply({ error: "The workspace database setup is not installed yet.", code: "ADMIN_SETUP_REQUIRED" }, 503);
  }
  const messages: Record<string, string> = {
    CONFIRMED_ACCOUNT_REQUIRED: "This person needs an existing account with a confirmed email. Ask them to create one at /login first.",
    OWNER_ACCESS_LOCKED: "Owner accounts cannot be changed here.",
    STAFF_NOT_FOUND: "This team member could not be found.",
    INVALID_TEAM_REQUEST: "Please check the name and email address.",
    INVALID_STAFF_ROLE: "Choose Analyst or Operations.",
    TEAM_LIMIT_REACHED: "The workspace has reached its team limit.",
  };
  if (error.message && messages[error.message]) return reply({ error: messages[error.message] }, 400);
  console.error("SYMNOR workspace request failed", { code });
  return reply({ error: "The workspace could not be loaded. Please try again." }, 503);
}
export async function GET(req: Request) {
  try {
    const userId = await actor(req);
    if (!userId) return reply({ error: "Please sign in again." }, 401);
    const raw = new URL(req.url).searchParams.get("days") || "30";
    if (!["7", "30", "90"].includes(raw)) return reply({ error: "Choose a 7, 30 or 90 day period." }, 400);
    const { data, error } = await supabaseAdmin.rpc("symnor_admin_snapshot", { p_actor: userId, p_days: Number(raw) });
    if (error) return failure(error);
    if (!data) return reply({ error: "No workspace data was returned." }, 503);
    const params = new URL(req.url).searchParams;
    if (params.get("view") === "waitlist") {
      if (data.role !== "owner") return reply({error:"Owner access required."},403);
      const page = Number(params.get("page") || 0);
      if (!Number.isInteger(page) || page < 0 || page > 100000) return reply({error:"Invalid page."},400);
      const list = await supabaseAdmin.from("access_requests").select("name,email",{count:"exact"})
        .order("email").range(page*50,page*50+49);
      if (list.error) return failure(list.error);
      return reply({entries:list.data,total:list.count});
    }
    return reply(data);
  } catch {
    return reply({ error: "The workspace is temporarily unavailable." }, 503);
  }
}
export async function POST(req: Request) {
  try {
    const userId = await actor(req);
    if (!userId) return reply({ error: "Please sign in again." }, 401);
    if (Number(req.headers.get("content-length") || 0) > 4096) return reply({ error: "Request too large." }, 413);
    const text = await req.text();
    if (new TextEncoder().encode(text).length > 4096) return reply({ error: "Request too large." }, 413);
    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(text);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return reply({ error: "Invalid request." }, 400);
      body = parsed as Record<string, unknown>;
    } catch { return reply({ error: "Invalid request." }, 400); }
    const { action, email, role, name } = body;
    if (!['grant','revoke'].includes(String(action)) || typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !['analyst','operations'].includes(String(role)) || (name !== undefined && (typeof name !== 'string' || name.trim().length > 80))) {
      return reply({ error: "Please check the email, name and role." }, 400);
    }
    const { data, error } = await supabaseAdmin.rpc("symnor_admin_team_change", {
      p_actor: userId, p_action: action, p_email: email.trim().toLowerCase(), p_role: role, p_name: typeof name === 'string' ? name.trim() : '',
    });
    if (error) return failure(error);
    return reply(data);
  } catch {
    return reply({ error: "The team change could not be saved. Please try again." }, 503);
  }
}
