"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500"],
  style: ["normal", "italic"], display: "swap",
});
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });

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

export default function AccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "error" | "redirecting">("loading");
  const [attempt, setAttempt] = useState(0);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const pendingRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let signedOut = false;

    function redirectToLogin() {
      if (cancelled) return;
      signedOut = true;
      setEmail("");
      setStatus("redirecting");
      router.replace("/login");
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") redirectToLogin();
    });

    async function loadUser() {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (cancelled || signedOut) return;
        if (error) {
          if (error.name === "AuthSessionMissingError" || error.status === 401 || error.status === 403) {
            redirectToLogin();
          } else {
            setStatus("error");
          }
          return;
        }
        if (!data.user) {
          redirectToLogin();
          return;
        }
        setEmail(data.user.email || "");
        setStatus("ready");
      } catch {
        if (!cancelled && !signedOut) setStatus("error");
      }
    }

    void loadUser();
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, [router, attempt]);

  async function logout() {
    if (pendingRef.current) return;
    pendingRef.current = true;
    setLogoutLoading(true);
    setLogoutError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setLogoutError("We could not sign you out. Please try again.");
        return;
      }
      setEmail("");
      setStatus("redirecting");
      router.replace("/login");
    } catch {
      setLogoutError("We could not connect. Please check your connection and try again.");
    } finally {
      pendingRef.current = false;
      setLogoutLoading(false);
    }
  }

  function retry() {
    setStatus("loading");
    setAttempt((current) => current + 1);
  }

  return (
    <div className={`sa-page ${bodyFont.className}`}>
      <main>
        {status !== "ready" ? (
          <section className="sa-account-state" aria-labelledby="account-state-title" aria-busy={status === "loading"}>
            <p className="sa-kicker">SYMNOR account</p>
            <h1 id="account-state-title" className={`sa-state-title ${displayFont.className}`}>{status === "error" ? "A moment, please." : status === "redirecting" ? "Taking you to sign in." : "Opening your account."}</h1>
            {status === "error" ? (
              <>
                <p role="alert" className="sa-text">We could not load your account. Check your connection and try again.</p>
                <div className="sa-state-actions"><button type="button" className="sa-button" onClick={retry}>Try again</button><Link className="sa-link" href="/login">Go to sign in</Link></div>
              </>
            ) : <p role="status" className="sa-text">{status === "redirecting" ? "Please sign in to continue." : "Checking your session…"}</p>}
          </section>
        ) : (
          <>
            <section className="sa-account-heading" aria-labelledby="account-title">
              <div>
                <p className="sa-kicker">Your space at SYMNOR</p>
                <h1 id="account-title" className={`sa-title ${displayFont.className}`}>Your account.</h1>
                <p className="sa-text sa-email">{email ? <>Signed in as <span>{email}</span></> : "You are signed in."}</p>
              </div>
              <div className="sa-heading-symbol"><SymnorSymbol /></div>
            </section>

            <section className="sa-account-content" aria-label="Manage your account">
              <div className="sa-account-grid">
                <Link href="/account/orders" className="sa-account-card">
                  <h2 className={displayFont.className}>Your orders</h2>
                  <p>View your order history and order details.</p>
                  <span className="sa-card-action">View orders</span>
                </Link>
                <Link href="/account/wishlist" className="sa-account-card">
                  <h2 className={displayFont.className}>Saved pieces</h2>
                  <p>Return to the pieces you have kept in mind.</p>
                  <span className="sa-card-action">Open wishlist</span>
                </Link>
                <div className="sa-account-card sa-session-card">
                  <h2 className={displayFont.className}>Your session</h2>
                  <p>Finished for now? Sign out of your account.</p>
                  <button type="button" onClick={logout} disabled={logoutLoading} className="sa-card-action">{logoutLoading ? "Signing out…" : "Sign out"}</button>
                </div>
              </div>
              {logoutError && <p role="alert" className="sa-alert sa-logout-error">{logoutError}</p>}

              <div className="sa-account-help"><p>Need a hand with your account or an order?</p><Link className="sa-link" href="/contact">Contact SYMNOR</Link></div>
            </section>

            <section className="sa-collection-panel" aria-labelledby="account-collection-title">
              <div><p className="sa-kicker">The debut collection</p><h2 id="account-collection-title" className={displayFont.className}>The First <em>Wing.</em></h2><p>Eight pieces. The first chapter of SYMNOR.</p></div>
              <Link href="/shop" className="sa-collection-link">Explore the collection</Link>
            </section>
          </>
        )}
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

        .sa-account-heading { display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 70px clamp(24px, 6vw, 96px) 60px; border-bottom: 1px solid #14141426; }
        .sa-account-heading .sa-title { margin: 30px 0 28px; }
        .sa-email { overflow-wrap: anywhere; }
        .sa-email span { color: #141414; }
        .sa-heading-symbol { width: min(24vw, 280px); flex-shrink: 0; color: #213b40; }
        .sa-heading-symbol svg { display: block; width: 100%; height: auto; }
        .sa-account-content { padding: 56px clamp(24px, 6vw, 96px) 70px; }
        .sa-account-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border: 1px solid #14141426; }
        .sa-account-card { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; min-height: 285px; padding: clamp(24px, 3vw, 44px); }
        .sa-account-card + .sa-account-card { border-left: 1px solid #14141426; }
        a.sa-account-card:hover { background: #213b400a; }
        .sa-account-card h2 { font-size: clamp(32px, 3vw, 44px); line-height: 1; font-weight: 400; letter-spacing: -.02em; }
        .sa-account-card p { font-size: 15px; color: #6b675f; }
        .sa-card-action { margin-top: auto; border: 0; border-bottom: 1px solid #14141499; border-radius: 0; padding: 6px 0; background: transparent; color: #141414; font-size: 14px !important; }
        .sa-logout-error { margin-top: 24px !important; }
        .sa-account-help { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 18px; margin-top: 36px; font-size: 14px; color: #6b675f; }
        .sa-account-help a { color: #141414; }
        .sa-collection-panel { display: flex; justify-content: space-between; align-items: center; gap: 40px; padding: 64px clamp(24px, 6vw, 96px); background: #213b40; color: #f4f1ea; }
        .sa-collection-panel h2 { font-size: clamp(50px, 6vw, 86px); font-weight: 400; line-height: 1; margin: 22px 0 !important; letter-spacing: -.03em; }
        .sa-collection-panel em { font-weight: 400; color: #e3c776; }
        .sa-collection-panel p:last-child { color: #f4f1eabf; }
        .sa-collection-link { border: 1px solid #f4f1ea66; padding: 18px 28px; font-size: 14px; white-space: nowrap; }
        .sa-collection-link:hover { background: #f4f1ea; color: #213b40; }
        .sa-account-state { min-height: 60vh; padding: 80px clamp(24px, 6vw, 96px); }
        .sa-state-title { font-weight: 400; font-size: clamp(44px, 6vw, 80px); line-height: 1; margin: 32px 0 24px !important; }
        .sa-state-actions { display: flex; gap: 28px; align-items: center; flex-wrap: wrap; margin-top: 30px; }
        @media (max-width: 900px) { .sa-account-heading { padding-top: 48px; } .sa-account-grid { grid-template-columns: 1fr; } .sa-account-card { min-height: 220px; padding: 30px; } .sa-account-card + .sa-account-card { border-left: 0; border-top: 1px solid #14141426; } .sa-account-card h2 { font-size: 42px; } .sa-collection-panel { align-items: flex-start; flex-direction: column; } }
        @media (max-width: 600px) { .sa-heading-symbol { display: none; } .sa-account-heading .sa-title { font-size: 64px; } .sa-account-content { padding-top: 32px; padding-bottom: 42px; } .sa-account-card { padding: 26px; } }
      `}</style>
    </div>
  );
}



