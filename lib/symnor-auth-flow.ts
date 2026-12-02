import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type EmailLinkKind = "confirm" | "reset";
export type EmailProof = { client: SupabaseClient; userId: string; kind: EmailLinkKind };

// Every email link uses an isolated, memory-only session. Confirming another
// account must never replace the owner's current browser session.
export function createEmailClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } },
  );
}

export function readEmailLink(href: string, kind: EmailLinkKind): string | null {
  const url = new URL(href);
  const fields = new URLSearchParams(url.hash.slice(1));
  const token = fields.get("token_hash") || "";
  const expectedType = kind === "confirm" ? "email" : "recovery";
  if (fields.getAll("token_hash").length !== 1 || fields.getAll("type").length !== 1 ||
      fields.get("type") !== expectedType || !/^[a-zA-Z0-9_-]{16,512}$/.test(token)) return null;
  return token;
}

export async function verifyEmailLink(href: string, kind: EmailLinkKind): Promise<EmailProof> {
  const token = readEmailLink(href, kind);
  if (!token) throw new Error("INVALID_LINK");
  const client = createEmailClient();
  const { data, error } = await client.auth.verifyOtp({
    token_hash: token, type: kind === "confirm" ? "email" : "recovery",
  });
  if (error || !data.session || !data.user?.id) throw new Error("INVALID_LINK");
  const { data: verified, error: userError } = await client.auth.getUser();
  if (userError || verified.user?.id !== data.user.id || !verified.user.email_confirmed_at) {
    throw new Error("INVALID_LINK");
  }
  return { client, userId: data.user.id, kind };
}

export function passwordProblem(password: string, repeated: string): string | null {
  if (password.length < 12) return "Use at least 12 characters.";
  if (password.length > 64 || new TextEncoder().encode(password).length > 72) {
    return "This password is too long. Use fewer characters.";
  }
  if (password !== repeated) return "The passwords do not match.";
  return null;
}

export async function changeRecoveredPassword(proof: EmailProof, password: string) {
  if (proof.kind !== "reset") throw new Error("INVALID_LINK");
  const { data: current, error: identityError } = await proof.client.auth.getUser();
  if (identityError || current.user?.id !== proof.userId) throw new Error("INVALID_LINK");
  const { data, error } = await proof.client.auth.updateUser({ password });
  if (error) {
    if (error.code === "same_password") throw new Error("SAME_PASSWORD");
    if (error.code === "weak_password") throw new Error("WEAK_PASSWORD");
    if (error.status === 401 || error.status === 403 || error.code === "session_not_found") {
      throw new Error("INVALID_LINK");
    }
    throw new Error("SAVE_FAILED");
  }
  if (data.user?.id !== proof.userId) throw new Error("SAVE_FAILED");
  // The password has already been saved. A logout/network error must not turn
  // that successful mutation into a retryable password-save error.
  try { await proof.client.auth.signOut({ scope: "global" }); } catch { /* best effort */ }
}

export async function requestAccountEmail(email: string, purpose: "reset" | "confirm", origin: string) {
  const normalized = email.trim().toLowerCase();
  if (normalized.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw new Error("INVALID_EMAIL");
  }
  const client = createEmailClient();
  const { error } = purpose === "reset"
    ? await client.auth.resetPasswordForEmail(normalized, { redirectTo: `${origin}/auth/reset` })
    : await client.auth.resend({ type: "signup", email: normalized });
  if (!error) return;
  if (error.status === 429 || ["over_email_send_rate_limit", "over_request_rate_limit"].includes(error.code || "")) {
    throw new Error("RATE_LIMITED");
  }
  // Do not distinguish registered, unregistered or already confirmed emails.
  if (["user_not_found", "email_not_confirmed", "email_exists", "user_already_exists"].includes(error.code || "")) return;
  throw new Error("REQUEST_FAILED");
}
