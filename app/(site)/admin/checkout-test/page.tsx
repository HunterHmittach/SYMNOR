"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import supabase from "@/lib/supabase";

export default function OwnerCheckoutTestPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const requestKey = useRef<string | null>(null);
  const lock = useRef(false);
  const actor = useRef<string | null>(null);

  async function startTest() {
    if (lock.current) return;
    lock.current = true; setBusy(true); setError("");
    let navigating = false;
    try {
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (authError || !auth.user) throw new Error("Sign in with your Owner account first.");
      const { data: session, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !session.session || session.session.user.id !== auth.user.id) throw new Error("Please sign in again.");
      if (actor.current !== auth.user.id) { actor.current = auth.user.id; requestKey.current = null; }
      requestKey.current ??= crypto.randomUUID();
      const response = await fetch("/api/checkout/create", {
        method: "POST", cache: "no-store",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.session.access_token}`, "Idempotency-Key": requestKey.current, "X-Symnor-Owner-Test": "1" },
        body: JSON.stringify({ cart: [{ id: 69, quantity: 1, size: null, price: 1 }] }),
      });
      const result = await response.json();
      if (!response.ok) {
        if (["RESTART_REQUIRED", "CHECKOUT_COMPLETE", "KEY_CONFLICT"].includes(result.code)) requestKey.current = null;
        throw new Error(typeof result.error === "string" ? result.error : "The test checkout could not be prepared.");
      }
      const destination = new URL(result.url);
      if (destination.protocol !== "https:" || destination.hostname !== "checkout.stripe.com" || destination.username || destination.password) throw new Error("Unexpected payment destination.");
      const current = await supabase.auth.getUser();
      if (current.error || current.data.user?.id !== auth.user.id) throw new Error("Your account changed. Please start again.");
      navigating = true;
      window.location.assign(destination.href);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The test could not be opened. Please retry.");
    } finally { if (!navigating) { lock.current = false; setBusy(false); } }
  }

  return <main style={{ padding: "140px 24px 64px", background: "#f4f1ea", color: "#17231f", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
    <section style={{ maxWidth: 640, margin: "0 auto", border: "1px solid #d5d8ce", padding: 32, background: "#fbfaf5" }}>
      <p style={{ fontSize: 12, letterSpacing: ".14em" }}>SYMNOR / OWNER TOOLS</p>
      <h1 style={{ font: "40px Georgia, serif" }}>Sandbox checkout.</h1>
      <p>One test piece. €1.00 EUR. No real payment.</p>
      <p>This creates a pending test order using your signed-in account and opens Stripe Sandbox. Complete it with a Stripe test card. An active Owner role and a test secret key are required by the server.</p>
      <p>Your catalogue prices and sales settings stay unchanged. Your shopping bag stays unchanged. Test orders are recorded in the existing order database and can appear in reports.</p>
      <p>This checks payment creation, the webhook and the order result. The public bag and embedded payment form need their own test before launch.</p>
      <button type="button" disabled={busy} onClick={() => void startTest()} style={{ padding: "15px 24px", color: "white", background: "#254741", border: 0, cursor: "pointer" }}>{busy ? "Preparing Sandbox…" : "Start €1 Sandbox test"}</button>
      {error && <p role="alert" style={{ color: "#8c3831" }}>{error}</p>}
      <p><Link href="/admin">Back to workspace</Link> · <Link href="/login">Sign in</Link></p>
    </section>
  </main>;
}
