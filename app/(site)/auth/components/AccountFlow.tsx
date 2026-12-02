"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  changeRecoveredPassword, passwordProblem, requestAccountEmail, verifyEmailLink,
  type EmailProof,
} from "@/lib/symnor-auth-flow";

type Mode = "confirm" | "reset" | "forgot";
type Stage = "checking" | "ready" | "success" | "invalid";

function BrandMark() {
  return <svg viewBox="-24 -24 808 522" aria-hidden="true" focusable="false">
    <g fill="currentColor">
      <path fillRule="evenodd" d="M0 247C81 221 180 180 245 146C306 114 349 70 378 0C398 88 434 146 494 179C559 215 653 228 760 234C668 258 591 285 531 320C461 360 413 412 388 474C353 414 310 370 247 332C175 289 91 262 0 247ZM49 245C126 219 197 187 252 158C308 128 351 87 375 42C395 110 430 158 488 191C541 221 612 235 699 239C634 257 574 280 522 310C459 346 413 390 387 442C355 392 308 352 254 319C191 282 119 256 49 245Z" />
      <path d="M217 164C263 137 308 110 349 109C396 107 441 132 444 173C448 215 417 244 365 253C339 258 313 258 283 264C261 268 252 278 253 296C254 322 285 340 329 341C398 344 471 331 554 293L560 300C483 341 399 360 329 358C277 357 238 333 237 296C236 268 251 254 278 247C302 241 335 242 363 236C406 228 431 205 428 174C425 142 392 124 349 124C307 125 265 147 217 170Z" />
    </g>
  </svg>;
}

export default function AccountFlow({ mode }: { mode: Mode }) {
  const [stage, setStage] = useState<Stage>(mode === "forgot" ? "ready" : "checking");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState<"reset" | "confirm">("reset");
  const [password, setPassword] = useState("");
  const [repeated, setRepeated] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const pendingRef = useRef(false);
  const mountedRef = useRef(false);
  const proofRef = useRef<EmailProof | null>(null);
  const verificationRef = useRef<Promise<EmailProof> | null>(null);

  useEffect(() => {
    let active = true;
    mountedRef.current = true;
    if (mode === "forgot") {
      if (new URL(window.location.href).searchParams.get("purpose") === "confirm") setPurpose("confirm");
    } else {
      // Capture once, then remove the credential from the address bar/history.
      // Strict Mode may replay this effect: it must reuse the same request.
      if (!verificationRef.current) {
        const href = window.location.href;
        window.history.replaceState(window.history.state, "", window.location.pathname);
        verificationRef.current = verifyEmailLink(href, mode);
      }
      void verificationRef.current.then((proof) => {
        if (!active) return;
        proofRef.current = proof;
        setStage(mode === "confirm" ? "success" : "ready");
      }).catch(() => {
        if (active) setStage("invalid");
      });
    }
    return () => { active = false; mountedRef.current = false; };
  }, [mode]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current || seconds > 0) return;
    pendingRef.current = true; setBusy(true); setError(""); setSent(false);
    try {
      await requestAccountEmail(email, purpose, window.location.origin);
      if (!mountedRef.current) return;
      setSent(true); setSeconds(60);
    } catch (problem) {
      if (!mountedRef.current) return;
      const code = problem instanceof Error ? problem.message : "";
      if (code === "RATE_LIMITED") setSeconds(60);
      setError(code === "INVALID_EMAIL" ? "Enter a valid email address."
        : code === "RATE_LIMITED" ? "Please wait a minute before requesting another email."
        : "We could not request the email. Please try again shortly.");
    } finally {
      pendingRef.current = false;
      if (mountedRef.current) setBusy(false);
    }
  }

  async function savePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current || stage !== "ready") return;
    const problem = passwordProblem(password, repeated);
    if (problem) { setError(problem); return; }
    const proof = proofRef.current;
    if (!proof) { setStage("invalid"); return; }
    pendingRef.current = true; setBusy(true); setError("");
    try {
      await changeRecoveredPassword(proof, password);
      proofRef.current = null;
      if (!mountedRef.current) return;
      setPassword(""); setRepeated(""); setShowPassword(false); setStage("success");
    } catch (problem) {
      if (!mountedRef.current) return;
      const code = problem instanceof Error ? problem.message : "";
      if (code === "INVALID_LINK") {
        proofRef.current = null; setPassword(""); setRepeated(""); setStage("invalid");
      } else {
        setError(code === "SAME_PASSWORD" ? "Choose a password you have not used for this account before."
          : code === "WEAK_PASSWORD" ? "Choose a stronger password with more words or characters."
          : "We could not save your password. Please try again.");
      }
    } finally {
      pendingRef.current = false;
      if (mountedRef.current) setBusy(false);
    }
  }

  const title = mode === "forgot" ? "Let’s get you back."
    : stage === "checking" ? "Checking your link."
    : stage === "invalid" ? "A fresh link, please."
    : stage === "success" ? mode === "confirm" ? "Your email is confirmed." : "Your password is updated."
    : "Choose a new password.";

  return <div className="sf-page">
    <main className="sf-layout">
      <section className="sf-intro" aria-label="SYMNOR account">
        <p className="sf-kicker">Your SYMNOR account</p>
        <p className="sf-display">A place<br />of <em>your own.</em></p>
        <div className="sf-symbol"><BrandMark /></div>
        <p className="sf-origin">Tangier / Amsterdam</p>
      </section>
      <section className="sf-panel" aria-labelledby="sf-title" aria-busy={stage === "checking" || busy}>
        <div className="sf-content">
          <p className="sf-kicker">{mode === "confirm" ? "Email confirmation" : "Account access"}</p>
          <h1 id="sf-title" tabIndex={-1}>{title}</h1>

          {stage === "checking" && <p className="sf-copy" role="status">Please keep this page open while we check your email link.</p>}
          {mode !== "forgot" && stage === "invalid" && <>
            <p className="sf-copy" role="alert">This link has expired, has already been used, or is incomplete. Request a new email to continue.</p>
            <Link className="sf-button" href={mode === "confirm" ? "/auth/forgot?purpose=confirm" : "/auth/forgot"}>Request a new email</Link>
            <Link className="sf-link" href="/login">Already confirmed? Sign in</Link>
          </>}
          {stage === "success" && <>
            <p className="sf-copy" role="status">{mode === "confirm"
              ? "Welcome to SYMNOR. Sign in with your email address and password to view your account."
              : "Your new password is ready. Sign in with it to continue to your account."}</p>
            <Link className="sf-button" href="/login">Sign in to your account</Link>
            <Link className="sf-link" href="/shop">Explore the collection</Link>
          </>}

          {mode === "forgot" && <>
            <p className="sf-copy">Request a password reset or another confirmation email for your account.</p>
            <form onSubmit={sendEmail} className="sf-form">
              <label htmlFor="sf-purpose">What do you need?</label>
              <select id="sf-purpose" value={purpose} disabled={busy} onChange={(event) => {
                setPurpose(event.target.value as "reset" | "confirm"); setError(""); setSent(false);
              }}>
                <option value="reset">Reset my password</option>
                <option value="confirm">Confirm my email address</option>
              </select>
              <label htmlFor="sf-email">Email address</label>
              <input id="sf-email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254}
                value={email} disabled={busy} onChange={(event) => { setEmail(event.target.value); setError(""); setSent(false); }} />
              {error && <p className="sf-alert" role="alert">{error}</p>}
              {sent && <p className="sf-notice" role="status">If this address is eligible, an email will arrive shortly. Check your inbox and spam folder, and use the newest email.</p>}
              <button className="sf-button" type="submit" disabled={busy || seconds > 0}>{busy ? "Sending…" : seconds > 0 ? `Request again in ${seconds}s` : "Send email"}</button>
            </form>
            <Link className="sf-link" href="/login">Return to sign in</Link>
          </>}

          {mode === "reset" && stage === "ready" && <>
            <p className="sf-copy">Use a unique password with 12–64 characters. A few unrelated words work well.</p>
            <form className="sf-form" onSubmit={savePassword}>
              <div className="sf-password-label"><label htmlFor="sf-password">New password</label>
                <button type="button" className="sf-show" aria-pressed={showPassword} aria-controls="sf-password sf-repeated" disabled={busy}
                  onClick={() => setShowPassword((value) => !value)}>{showPassword ? "Hide passwords" : "Show passwords"}</button></div>
              <input id="sf-password" name="new-password" type={showPassword ? "text" : "password"} autoComplete="new-password" required minLength={12} maxLength={64}
                disabled={busy} value={password} onChange={(event) => setPassword(event.target.value)} />
              <label htmlFor="sf-repeated">Confirm new password</label>
              <input id="sf-repeated" name="confirm-password" type={showPassword ? "text" : "password"} autoComplete="new-password" required minLength={12} maxLength={64}
                disabled={busy} value={repeated} onChange={(event) => setRepeated(event.target.value)} />
              {error && <p className="sf-alert" role="alert">{error}</p>}
              <button className="sf-button" type="submit" disabled={busy}>{busy ? "Saving…" : "Save new password"}</button>
            </form>
          </>}
          <p className="sf-help">Need a hand? <Link href="/contact">Contact SYMNOR</Link></p>
        </div>
      </section>
    </main>
    <footer className="sf-footer"><p>SYMNOR — A symphony of light.</p><Link href="/">Return home</Link></footer>
    <style>{`
      .sf-page{min-height:100vh;padding-top:83px;background:#f4f1ea;color:#141414;font-family:Arial,sans-serif;font-size:16px;line-height:1.65}
      .sf-page *{box-sizing:border-box}.sf-page p,.sf-page h1{margin:0}.sf-page a{color:inherit}.sf-page :focus-visible{outline:2px solid #8c6b16;outline-offset:5px}
      .sf-layout{display:grid;grid-template-columns:1fr 1fr;min-height:calc(100vh - 155px)}
      .sf-intro{padding:clamp(32px,5vw,80px);background:#213b40;color:#f4f1ea;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
      .sf-kicker{font-size:14px;letter-spacing:.13em;text-transform:uppercase}.sf-display{font-family:Georgia,serif;font-size:clamp(64px,7vw,112px);letter-spacing:-.045em;line-height:.98;margin-top:40px!important;font-weight:400}.sf-display em{font-weight:400;color:#e3c776}
      .sf-symbol{color:#e3c776;width:min(78%,330px);margin:38px auto}.sf-symbol svg{display:block;width:100%;height:auto}.sf-origin{font-size:14px;color:#f4f1eabf}
      .sf-panel{padding:clamp(30px,5vw,80px);display:flex;align-items:center}.sf-content{width:100%;max-width:500px;margin:auto}
      .sf-panel .sf-kicker{color:#68665f;margin-bottom:26px}.sf-panel h1{font-family:Georgia,serif;font-size:clamp(38px,4vw,60px);font-weight:400;line-height:1.08;letter-spacing:-.03em}.sf-copy{margin-top:24px!important;color:#595a53}
      .sf-form{display:grid;gap:12px;margin-top:30px}.sf-form label{font-size:16px}.sf-form label:not(:first-child){margin-top:10px}.sf-form input,.sf-form select{font:inherit;width:100%;min-width:0;min-height:52px;padding:12px;border:1px solid #aeb2a7;border-radius:0;color:#141414;background:#fffefa}.sf-form select{appearance:none;padding-right:42px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='m1 1 5 5 5-5' fill='none' stroke='%23213b40' stroke-width='1.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center}
      .sf-button{display:flex;align-items:center;justify-content:center;min-height:54px;padding:14px 22px;background:#213b40;color:#f4f1ea!important;border:1px solid #213b40;text-decoration:none;font:inherit;cursor:pointer;margin-top:24px}.sf-button:hover{background:#152b2f}.sf-form .sf-button{margin-top:14px}.sf-button:disabled{opacity:.6;cursor:default}
      .sf-link{display:block;width:fit-content;margin-top:24px;text-underline-offset:5px}.sf-help{font-size:14px;margin-top:36px!important;color:#68665f}.sf-help a{text-underline-offset:4px}
      .sf-alert,.sf-notice{padding:14px 16px;font-size:16px;border-left:2px solid #213b40;background:#213b400c}.sf-alert{border-color:#842727;background:#84272708;color:#842727}.sf-password-label{display:flex;justify-content:space-between;align-items:center;gap:10px}.sf-show{font:inherit;font-size:14px;border:0;background:none;color:#595a53;text-decoration:underline;text-underline-offset:4px;cursor:pointer;padding:5px}
      .sf-footer{min-height:72px;padding:22px clamp(24px,5vw,80px);display:flex;justify-content:space-between;gap:16px;border-top:1px solid #d5d4cb;font-size:14px}
      @media(max-width:850px){.sf-layout{grid-template-columns:1fr}.sf-intro{position:relative;padding:32px 24px}.sf-display{font-size:58px;margin-top:20px!important}.sf-symbol{position:absolute;width:180px;right:20px;bottom:0;opacity:.18;margin:0}.sf-origin{margin-top:22px!important}.sf-panel{padding:42px 24px 60px}.sf-footer{flex-wrap:wrap}}
      @media(prefers-reduced-motion:reduce){.sf-page *{animation:none!important;transition:none!important}}
    `}</style>
  </div>;
}
