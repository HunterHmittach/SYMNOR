"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabase";

export default function AccountEntry() {
  const router = useRouter();
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let actor: string | null = null;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    function goToSignIn() {
      if (!active) return;
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
      router.replace("/login");
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      // Keep auth callbacks synchronous; further auth calls can deadlock here.
      if (event === "SIGNED_OUT" || (actor && session && session.user.id !== actor)) {
        goToSignIn();
      }
    });

    async function openAccount() {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession();
        if (!active) return;
        if (sessionError) throw new Error("SESSION_CHECK_FAILED");
        if (!data.session) { goToSignIn(); return; }
        actor = data.session.user.id;

        const response = await fetch("/api/account/access", {
          headers: { Authorization: `Bearer ${data.session.access_token}` },
          cache: "no-store",
          signal: controller.signal,
        });
        if (!active || controller.signal.aborted) return;
        if (response.status === 401) { goToSignIn(); return; }
        if (!response.ok) throw new Error("ACCESS_CHECK_FAILED");
        const result: unknown = await response.json();
        if (!active || controller.signal.aborted) return;
        if (!result || typeof result !== "object") throw new Error("INVALID_ACCESS_RESPONSE");
        const access = result as Record<string, unknown>;
        const destination = access.role === "customer" ? "/account"
          : ["owner", "analyst", "operations"].includes(String(access.role)) ? "/admin" : null;
        if (!destination || access.destination !== destination || access.userId !== actor) {
          throw new Error("INVALID_ACCESS_RESPONSE");
        }

        // A delayed response must never route a different or signed-out account.
        const { data: current, error: currentError } = await supabase.auth.getSession();
        if (!active || controller.signal.aborted) return;
        if (currentError) throw new Error("SESSION_CHECK_FAILED");
        if (current.session?.user.id !== actor) { goToSignIn(); return; }
        router.replace(destination);
      } catch {
        if (active) setError("We could not open your account. Please check your connection and try again.");
      } finally {
        window.clearTimeout(timeout);
      }
    }

    // A stalled request gets a usable retry state even if the request ignores abort.
    controller.signal.addEventListener("abort", () => {
      if (active) setError("We could not open your account. Please check your connection and try again.");
    }, { once: true });
    void openAccount();
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
      listener.subscription.unsubscribe();
    };
  }, [router, attempt]);

  return (
    <main className="symnor-account-entry" aria-busy={!error}>
      <p className="entry-kicker">Your SYMNOR account</p>
      <h1>{error ? "A moment, please." : "Opening your account."}</h1>
      {error ? <>
        <p role="alert">{error}</p>
        <div className="entry-actions">
          <button type="button" onClick={() => { setError(""); setAttempt(value => value + 1); }}>Try again</button>
          <Link href="/account">Your customer account</Link>
          <Link href="/login">Go to sign in</Link>
        </div>
      </> : <p role="status">Checking your access…</p>}
      <style>{`
        .symnor-account-entry { box-sizing: border-box; min-height: 85vh; padding: 160px clamp(24px, 6vw, 96px) 72px; background: #f4f1ea; color: #141414; font: 16px/1.7 Arial, sans-serif; }
        .symnor-account-entry .entry-kicker { text-transform: uppercase; letter-spacing: .14em; font-size: 14px; }
        .symnor-account-entry h1 { font: 400 clamp(44px, 6vw, 76px)/1.1 Georgia, serif; margin: 30px 0 24px; }
        .symnor-account-entry p { max-width: 40em; }
        .symnor-account-entry .entry-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-top: 32px; }
        .symnor-account-entry button { border: 1px solid #213b40; padding: 14px 28px; background: #213b40; color: #f4f1ea; font: inherit; cursor: pointer; min-height: 48px; }
        .symnor-account-entry a { color: inherit; text-underline-offset: 5px; }
        .symnor-account-entry :focus-visible { outline: 2px solid #213b40; outline-offset: 5px; }
      `}</style>
    </main>
  );
}
