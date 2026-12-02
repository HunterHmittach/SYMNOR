"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";
import { passwordProblem } from "@/lib/symnor-auth-flow";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500"],
  style: ["normal", "italic"], display: "swap",
});
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });

// This selects the landing page. Admin permissions must be enforced separately.
const ADMIN_EMAILS = ["hunterhmittach@gmail.com", "m.hmittach@gmail.com"];

function SymnorSymbol() {
  return (
    <svg viewBox="-24 -24 808 522" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path
          fillRule="evenodd"
          d="M0 247C81 221 180 180 245 146C306 114 349 70 378 0C398 88 434 146 494 179C559 215 653 228 760 234C668 258 591 285 531 320C461 360 413 412 388 474C353 414 310 370 247 332C175 289 91 262 0 247ZM49 245C126 219 197 187 252 158C308 128 351 87 375 42C395 110 430 158 488 191C541 221 612 235 699 239C634 257 574 280 522 310C459 346 413 390 387 442C355 392 308 352 254 319C191 282 119 256 49 245Z"
        />
        <path d="M217 164C263 137 308 110 349 109C396 107 441 132 444 173C448 215 417 244 365 253C339 258 313 258 283 264C261 268 252 278 253 296C254 322 285 340 329 341C398 344 471 331 554 293L560 300C483 341 399 360 329 358C277 357 238 333 237 296C236 268 251 254 278 247C302 241 335 242 363 236C406 228 431 205 428 174C425 142 392 124 349 124C307 125 265 147 217 170Z" />
      </g>
    </svg>
  );
}

function SymnorWordmark() {
  return (
    <svg viewBox="-2.9106 -2.9106 421.7092 70.5012" role="img" aria-label="SYMNOR">
      <g fill="currentColor" transform="translate(-169.224 -9.091)">
        <path
          transform="translate(165.000 72.891) scale(0.088 -0.088)"
          d="M258 -10Q159 -10 103.5 29.5Q48 69 48 128Q48 198 120 198Q121 100 156.5 50.0Q192 0 265 0Q329 0 368.5 37.5Q408 75 408 148Q408 193 391.5 221.0Q375 249 338.5 271.5Q302 294 243 321Q212 336 179.5 353.5Q147 371 119.5 395.5Q92 420 75.5 455.5Q59 491 59 540Q59 630 116.5 677.0Q174 724 270 724Q329 724 372.5 708.0Q416 692 440.5 666.0Q465 640 465 609Q465 580 443.0 563.5Q421 547 386 547Q386 630 359.0 672.0Q332 714 269 714Q211 714 176.5 679.0Q142 644 142 576Q142 527 160.0 497.0Q178 467 214.5 445.5Q251 424 306 398Q356 375 398.5 350.0Q441 325 467.0 287.0Q493 249 493 187Q493 96 431.5 43.0Q370 -10 258 -10Z"
        />
        <path
          transform="translate(220.872 72.891) scale(0.088 -0.088)"
          d="M159 0V10H182Q264 10 264 82V313L86 651Q70 681 55.0 692.5Q40 704 15 704H-5V714H270V704H236Q190 704 190 677Q190 659 210 619L296 453Q317 413 333.5 379.0Q350 345 360 322Q372 345 389.5 380.0Q407 415 427 453L503 600Q527 645 527 669Q527 689 511.0 696.5Q495 704 461 704H421V714H635V704H610Q586 704 568.5 687.0Q551 670 528 626L365 311V82Q365 10 447 10H470V0Z"
        />
        <path
          transform="translate(285.872 72.891) scale(0.088 -0.088)"
          d="M38 0V10H77Q159 10 159 82V636Q159 704 77 704H38V714H241L496 112L717 714H900V704H887Q805 704 805 632V82Q805 10 887 10H900V0H634V10H637Q670 10 689.5 28.0Q709 46 709 82V662L466 0H442L169 649V82Q169 10 251 10H269V0Z"
        />
        <path
          transform="translate(377.416 72.891) scale(0.088 -0.088)"
          d="M38 0V10H67Q149 10 149 82V636Q149 704 67 704H38V714H233L614 143V632Q614 704 532 704H504V714H735V704H706Q624 704 624 632V0H594L159 652V82Q159 10 241 10H269V0Z"
        />
        <path
          transform="translate(453.560 72.891) scale(0.088 -0.088)"
          d="M371 -10Q265 -10 195.0 36.0Q125 82 90.5 165.0Q56 248 56 359Q56 470 90.5 552.0Q125 634 195.5 679.5Q266 725 372 725Q473 725 542.5 679.5Q612 634 648.5 551.5Q685 469 685 358Q685 247 648.5 164.5Q612 82 542.0 36.0Q472 -10 371 -10ZM371 0Q478 0 526.0 85.0Q574 170 574 358Q574 546 526.0 630.5Q478 715 372 715Q265 715 216.0 630.5Q167 546 167 358Q167 170 215.5 85.0Q264 0 371 0Z"
        />
        <path
          transform="translate(526.856 72.891) scale(0.088 -0.088)"
          d="M38 0V10H51Q133 10 133 82V636Q133 704 51 704H38V714H307Q437 714 500.5 665.5Q564 617 564 527Q564 469 540.5 431.5Q517 394 480.5 373.0Q444 352 405 341L546 121Q587 57 611.0 33.5Q635 10 659 10H662V0H648Q601 0 570.5 3.5Q540 7 520.0 16.0Q500 25 484.5 42.5Q469 60 451 88L297 333H234V82Q234 10 316 10H329V0ZM304 343Q387 343 422.0 383.5Q457 424 457 520Q457 619 421.0 661.5Q385 704 302 704H234V343Z"
        />
      </g>
    </svg>
  );
}


function AccountFooter() {
  return (
    <footer className="sa-footer">
      <div className="sa-footer-top">
        <p>Tangier / Amsterdam</p>
        <nav aria-label="Footer"><Link href="/shop">Collection</Link><Link href="/about">Story</Link><Link href="/contact">Contact</Link></nav>
      </div>
      <Link href="/" aria-label="SYMNOR home" className="sa-wordmark"><SymnorWordmark /></Link>
      <p className="sa-copyright">© {new Date().getFullYear()} SYMNOR</p>
    </footer>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const pendingRef = useRef(false);

  function changeMode(nextMode: "login" | "signup") {
    if (pendingRef.current || nextMode === mode) return;
    setMode(nextMode);
    setError("");
    setMessage("");
    setPassword("");
    setShowPassword(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    if (mode === "signup") {
      const problem = passwordProblem(password, password);
      if (problem) { setError(problem); return; }
    }

    pendingRef.current = true;
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const credentials = { email: normalizedEmail, password };
      const { data, error: authError } = mode === "login"
        ? await supabase.auth.signInWithPassword(credentials)
        : await supabase.auth.signUp(credentials);

      if (authError) {
        setError(authError.message);
        return;
      }

      if (data.session?.user) {
        const authenticatedEmail = (data.session.user.email || "").toLowerCase();
        router.replace(ADMIN_EMAILS.includes(authenticatedEmail) ? "/admin" : "/account");
        return;
      }

      if (mode === "signup") {
        setPassword("");
        setShowPassword(false);
        setMessage("Check your inbox for a confirmation email before signing in. If you already have an account, use Sign in.");
      } else {
        setError("We could not start your session. Please try signing in again.");
      }
    } catch {
      setError("We could not connect. Please check your connection and try again.");
    } finally {
      pendingRef.current = false;
      setLoading(false);
    }
  }

  return (
    <div className={`sa-page ${bodyFont.className}`}>
      <main className="sa-login">
        <section className="sa-introduction" aria-labelledby="login-title">
          <p className="sa-kicker">Your SYMNOR account</p>
          <h1 id="login-title" className={`sa-title ${displayFont.className}`}>A place<br />of <em>your own.</em></h1>
          <p className="sa-intro-copy">Your orders, your saved pieces.<br />Your connection to SYMNOR.</p>
          <div className="sa-login-symbol"><SymnorSymbol /></div>
          <p className="sa-kicker sa-origin">Tangier / Amsterdam</p>
        </section>

        <section className="sa-form-section" aria-labelledby="form-title">
          <div className="sa-form-wrap">
            <div className="sa-mode-switch" aria-label="Account options">
              <button type="button" aria-pressed={mode === "login"} disabled={loading} onClick={() => changeMode("login")}>Sign in</button>
              <button type="button" aria-pressed={mode === "signup"} disabled={loading} onClick={() => changeMode("signup")}>Create account</button>
            </div>
            <h2 id="form-title" className={`sa-form-title ${displayFont.className}`}>{mode === "login" ? "Welcome back." : "Make it yours."}</h2>
            <p className="sa-text">{mode === "login" ? "Sign in to continue to your account." : "Create an account to keep your orders and saved pieces together."}</p>

            <form onSubmit={handleSubmit} className="sa-form" aria-busy={loading}>
              <div className="sa-field">
                <label htmlFor="symnor-login-email">Email address</label>
                <input id="symnor-login-email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254} value={email} disabled={loading} onChange={(event) => setEmail(event.target.value)} />
              </div>
              <div className="sa-field">
                <div className="sa-password-label">
                  <label htmlFor="symnor-login-password">Password</label>
                  <button type="button" aria-controls="symnor-login-password" aria-pressed={showPassword} disabled={loading} onClick={() => setShowPassword((current) => !current)}>{showPassword ? "Hide password" : "Show password"}</button>
                </div>
                <input id="symnor-login-password" name="password" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "signup" ? 12 : undefined} maxLength={mode === "signup" ? 64 : undefined} value={password} disabled={loading} onChange={(event) => setPassword(event.target.value)} aria-describedby={mode === "signup" ? "symnor-password-hint" : undefined} />
                {mode === "signup" && <p id="symnor-password-hint" className="sa-hint">Use 12–64 characters. Choose a unique password.</p>}
              </div>
              {error && <p role="alert" className="sa-alert">{error}</p>}
              {message && <p role="status" className="sa-notice">{message}</p>}
              <button type="submit" className="sa-button" disabled={loading}>{loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
            </form>
            <div className="sa-account-help"><Link className="sa-link" href="/auth/forgot">Forgot password?</Link><Link className="sa-help" href="/auth/forgot?purpose=confirm">Resend confirmation email</Link></div>
            <div className="sa-form-bottom"><Link className="sa-link" href="/shop">Explore the collection</Link><Link className="sa-help" href="/contact">Need help?</Link></div>
          </div>
        </section>
      </main>
      <AccountFooter />
      <style>{`
        .sa-page { background: #f4f1ea; color: #141414; min-height: 100vh; padding-top: 83px; font-size: 16px; line-height: 1.65; }
        .sa-page *, .sa-page *::before, .sa-page *::after { box-sizing: border-box; }
        .sa-page h1, .sa-page h2, .sa-page p { margin: 0; }
        .sa-page a { color: inherit; text-decoration: none; }
        .sa-page button, .sa-page input { font: inherit; }
        .sa-page button { cursor: pointer; }
        .sa-page button:disabled { cursor: wait; opacity: .55; }
        .sa-page :focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
        .sa-kicker { font-size: 12px; text-transform: uppercase; letter-spacing: .16em; }
        .sa-title { font-weight: 400; font-size: clamp(64px, 8vw, 116px); line-height: .96; letter-spacing: -.04em; }
        .sa-title em { color: #e3c776; font-weight: 400; }
        .sa-text { color: #6b675f; max-width: 35em; }
        .sa-link { display: inline-block; border-bottom: 1px solid currentColor; padding: 4px 0; }
        .sa-link:hover { opacity: .65; }
        .sa-button { display: inline-flex; min-height: 54px; align-items: center; justify-content: center; border: 1px solid #141414; border-radius: 0; padding: 14px 24px; background: #141414; color: #f4f1ea; font-size: 14px; }
        .sa-button:hover { background: #213b40; }
        .sa-page a.sa-button { color: #f4f1ea; }
        .sa-alert { border-left: 2px solid #8a2727; background: #8a272708; padding: 14px 18px; color: #842727; font-size: 14px; }
        .sa-footer { padding: 44px clamp(20px, 5vw, 80px) 24px; background: #141414; color: #f4f1ea; }
        .sa-footer-top { display: flex; justify-content: space-between; gap: 24px; font-size: 13px; }
        .sa-footer nav { display: flex; gap: 26px; flex-wrap: wrap; }
        .sa-footer a:hover { color: #e3c776; }
        .sa-wordmark { display: block; margin: 58px 0 30px; }
        .sa-wordmark svg { display: block; width: 100%; height: auto; }
        .sa-copyright { border-top: 1px solid #f4f1ea26; padding-top: 18px; font-size: 12px; color: #f4f1ea99; }
        @media (max-width: 600px) { .sa-footer-top { flex-direction: column; } .sa-wordmark { margin-top: 38px; } }
        @media (prefers-reduced-motion: reduce) { .sa-page *, .sa-page *::before, .sa-page *::after { transition: none !important; animation: none !important; } }

        .sa-login { display: grid; grid-template-columns: 1fr 1fr; }
        .sa-introduction { position: relative; overflow: hidden; background: #213b40; color: #f4f1ea; padding: clamp(36px, 5vw, 80px); min-height: 790px; }
        .sa-introduction .sa-title { margin-top: 40px; }
        .sa-intro-copy { margin-top: 32px !important; color: #f4f1eac7; }
        .sa-login-symbol { width: min(75%, 360px); margin: 54px auto; color: #e3c776; }
        .sa-login-symbol svg { display: block; width: 100%; height: auto; }
        .sa-origin { color: #f4f1ea99; }
        .sa-form-section { display: grid; align-items: center; padding: clamp(28px, 5vw, 80px); }
        .sa-form-wrap { width: 100%; max-width: 460px; margin: 0 auto; }
        .sa-mode-switch { display: flex; border-bottom: 1px solid #14141426; margin-bottom: 42px; gap: 30px; }
        .sa-mode-switch button { min-height: 48px; padding: 8px 0; color: #6b675f; border: 0; border-bottom: 2px solid transparent; background: transparent; font-size: 14px; }
        .sa-mode-switch button[aria-pressed="true"] { border-bottom-color: #141414; color: #141414; }
        .sa-form-title { font-size: clamp(44px, 4.5vw, 64px); font-weight: 400; line-height: 1; margin-bottom: 20px !important; letter-spacing: -.03em; }
        .sa-form { display: grid; gap: 26px; margin-top: 40px; }
        .sa-field { display: grid; gap: 8px; }
        .sa-field label { font-size: 14px; }
        .sa-field input { width: 100%; min-width: 0; min-height: 48px; padding: 10px 2px; color: #141414; border: 0; border-radius: 0; border-bottom: 1px solid #14141466; background: transparent; }
        .sa-field input:focus { border-bottom-color: #141414; }
        .sa-password-label { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .sa-password-label button { min-height: 32px; padding: 0; border: 0; background: transparent; color: #6b675f; font-size: 13px; text-decoration: underline; text-underline-offset: 4px; }
        .sa-hint { font-size: 13px; color: #6b675f; }
        .sa-notice { padding: 16px 18px; background: #213b400c; border-left: 2px solid #213b40; font-size: 14px; }
        .sa-account-help { display: flex; justify-content: space-between; gap: 18px; flex-wrap: wrap; margin-top: 24px; font-size: 14px; align-items: center; }
        .sa-form-bottom { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-top: 28px; font-size: 13px; flex-wrap: wrap; }
        .sa-help { color: #6b675f !important; }
        @media (max-width: 900px) { .sa-login { grid-template-columns: 1fr; } .sa-introduction { min-height: 0; padding: 42px 24px; } .sa-introduction .sa-title { font-size: clamp(64px, 10vw, 96px); margin-top: 28px; } .sa-login-symbol { width: 170px; position: absolute; right: 20px; bottom: 25px; margin: 0; opacity: .22; } .sa-intro-copy, .sa-origin { position: relative; z-index: 1; } .sa-origin { margin-top: 30px !important; } .sa-form-section { padding: 48px 24px 64px; } }
      `}</style>
    </div>
  );
}




