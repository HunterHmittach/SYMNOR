import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function reply(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Vary: "Authorization",
    },
  });
}

// Routing only. Every workspace endpoint still enforces its own permissions.
export async function GET(req: Request) {
  try {
    const token = /^Bearer ([^\s]+)$/i.exec(req.headers.get("authorization") || "")?.[1];
    if (!token || token.length > 8192) return reply({ error: "Please sign in again." }, 401);

    const { data: auth, error: authError } = await supabaseAdmin.auth.getUser(token);
    if (authError) {
      const status = authError.status;
      if (status === 400 || status === 401 || status === 403 || status === 404) {
        return reply({ error: "Please sign in again." }, 401);
      }
      return reply({ error: "Your account could not be checked. Please retry." }, 503);
    }
    if (!auth.user?.id || !auth.user.email_confirmed_at || auth.user.is_anonymous) {
      return reply({ error: "Please sign in with a confirmed account." }, 401);
    }

    // The actor always comes from verified authentication, never query parameters,
    // browser storage, user-editable metadata or an email allowlist in the browser.
    const { data: role, error: roleError } = await supabaseAdmin.rpc("symnor_staff_role", {
      p_actor: auth.user.id,
    });
    if (roleError) return reply({ error: "Your access could not be checked. Please retry." }, 503);

    if (role === null) return reply({ userId: auth.user.id, role: "customer", destination: "/account" });
    if (role === "owner" || role === "analyst" || role === "operations") {
      return reply({ userId: auth.user.id, role, destination: "/admin" });
    }
    return reply({ error: "Your access could not be checked. Please retry." }, 503);
  } catch {
    return reply({ error: "Account access is temporarily unavailable. Please retry." }, 503);
  }
}
