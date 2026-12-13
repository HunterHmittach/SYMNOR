"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";
import { useAuth } from "@/app/auth-provider";

const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });
const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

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
    <svg viewBox="-2.9106 -2.9106 421.7092 70.5012" aria-hidden="true" focusable="false">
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


export default function Navbar() {
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  const accountHref = !authLoading && !user ? "/login" : "/account/entry";
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pendingRef = useRef(false);

  const collectionActive = pathname.startsWith("/shop");
  const storyActive = pathname.startsWith("/about");
  const contactActive = pathname.startsWith("/contact");
  const accountActive = /^\/(account|login|auth|admin)(\/|$)/.test(pathname);

  useEffect(() => {
    if (!menuOpen && !accessOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen, accessOpen]);

  useEffect(() => {
    if (!accessOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [accessOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 1101px)");
    function closeOnDesktop() {
      if (desktop.matches) setMenuOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  function openAccess() {
    if (!pendingRef.current) {
      setRequestSent(false);
      setRequestError("");
      formRef.current?.reset();
    }
    setMenuOpen(false);
    setAccessOpen(true);
  }

  async function submitAccessRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim().toLowerCase();

    if (name.length < 2 || !email) {
      setRequestError("Please enter your name and email address.");
      return;
    }

    pendingRef.current = true;
    setRequestLoading(true);
    setRequestError("");

    try {
      const { error } = await supabase.from("access_requests").insert({ name, email });
      // Existing requests receive the same acknowledgement.
      if (error && error.code !== "23505") {
        setRequestError("We could not save your request. Please try again.");
        return;
      }
      setRequestSent(true);
    } catch {
      setRequestError("We could not connect. Check your connection and try again.");
    } finally {
      pendingRef.current = false;
      setRequestLoading(false);
    }
  }

  return (
    <div className={`symnor-navigation ${bodyFont.className}`}>
      <header className="symnor-nav-header">
        <nav aria-label="Primary" className="symnor-nav-primary">
          <Link href="/shop" aria-current={collectionActive ? "page" : undefined}>The chain</Link>
          <Link href="/about" aria-current={storyActive ? "page" : undefined}>Story</Link>
          <Link href="/contact" aria-current={contactActive ? "page" : undefined}>Contact</Link>
        </nav>

        <Link href="/" aria-label="SYMNOR home" className="symnor-nav-brand" onClick={() => setMenuOpen(false)}>
          <span className="symnor-nav-symbol"><SymnorSymbol /></span>
          <span className="symnor-nav-wordmark"><SymnorWordmark /></span>
        </Link>

        <nav aria-label="Secondary" className="symnor-nav-secondary">
          <Link href="/">The First Wing</Link>
          <Link href={accountHref} prefetch={false} aria-current={accountActive ? "page" : undefined}>Account</Link>
          <button type="button" className="symnor-access-button" onClick={openAccess} aria-haspopup="dialog">Private access</button>
        </nav>

        <div className="symnor-mobile-actions">
        <Link href={accountHref} prefetch={false} className="symnor-mobile-account" aria-current={accountActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>Account</Link>
        <button
          ref={menuButtonRef}
          type="button"
          className="symnor-menu-button"
          aria-controls="symnor-mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="symnor-menu-label">{menuOpen ? "Close" : "Menu"}</span>
          <span className={`symnor-menu-icon ${menuOpen ? "is-open" : ""}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        </div>
      </header>

      {menuOpen && (
        <>
          <button type="button" className="symnor-menu-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} tabIndex={-1} />
          <nav id="symnor-mobile-menu" className="symnor-mobile-menu" aria-label="Mobile navigation">
            <Link href="/shop" aria-current={collectionActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>The chain</Link>
            <Link href="/about" aria-current={storyActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>Story</Link>
            <Link href="/contact" aria-current={contactActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link href={accountHref} prefetch={false} aria-current={accountActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>Account</Link>
            <button type="button" className="symnor-mobile-access" onClick={openAccess} aria-haspopup="dialog">Request private access</button>
          </nav>
        </>
      )}

      <dialog
        ref={dialogRef}
        className="symnor-access-dialog"
        aria-labelledby="symnor-access-title"
        aria-describedby="symnor-access-description"
        onClose={() => {
          if (!dialogRef.current?.open) setAccessOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setAccessOpen(false);
        }}
      >
        <div className="symnor-access-panel">
          <div className="symnor-access-top">
            <p>The First Wing · Chapter 01</p>
            <button type="button" className="symnor-access-close" onClick={() => setAccessOpen(false)} aria-label="Close private access">×</button>
          </div>
          <h2 id="symnor-access-title" className={displayFont.className}>
            {requestSent ? "Request received." : "Eighth Door Chain."}
          </h2>
          <p id="symnor-access-description" className="symnor-access-description">
            {requestSent
              ? "Thank you for your interest in SYMNOR. We will contact you about early access to the Eighth Door Chain."
              : "Leave your details to request early access to the Eighth Door Chain."}
          </p>

          {requestSent ? (
            <div className="symnor-access-success">
              <p role="status">Your request has been received.</p>
              <button type="button" className="symnor-form-submit" onClick={() => setAccessOpen(false)}>Continue exploring</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submitAccessRequest} className="symnor-access-form" aria-busy={requestLoading}>
              <label htmlFor="symnor-access-name">Name</label>
              <input id="symnor-access-name" name="name" autoComplete="name" required minLength={2} maxLength={80} disabled={requestLoading} />
              <label htmlFor="symnor-access-email">Email address</label>
              <input id="symnor-access-email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={requestLoading} />
              {requestError && <p role="alert" className="symnor-access-error">{requestError}</p>}
              <button type="submit" className="symnor-form-submit" disabled={requestLoading}>
                {requestLoading ? "Submitting…" : "Request access"}
              </button>
              <p className="symnor-access-consent">By submitting, you ask SYMNOR to contact you about access to the Eighth Door Chain.</p>
            </form>
          )}
        </div>
      </dialog>

      <style>{`
        .symnor-navigation {
          color: #141414;
          font-size: 14px;
        }
        .symnor-navigation * {
          box-sizing: border-box;
        }
        .symnor-navigation a {
          color: inherit;
          text-decoration: none;
        }
        .symnor-navigation button {
          font: inherit;
          cursor: pointer;
        }
        .symnor-navigation a:focus-visible,
        .symnor-navigation button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 5px;
        }
        .symnor-nav-header {
          position: fixed;
          inset: 0 0 auto;
          z-index: 50;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
          align-items: center;
          column-gap: 40px;
          height: 83px;
          padding: 0 40px;
          border-bottom: 1px solid #14141426;
          background: #f4f1eaf5;
          backdrop-filter: blur(18px);
        }
        .symnor-nav-primary,
        .symnor-nav-secondary {
          display: flex;
          align-items: center;
          gap: 26px;
          white-space: nowrap;
        }
        .symnor-nav-primary {
          justify-self: start;
        }
        .symnor-nav-secondary {
          justify-self: end;
        }
        .symnor-nav-primary a,
        .symnor-nav-secondary a {
          position: relative;
          padding: 10px 0;
          font-size: 14px;
          line-height: 1.5;
        }
        .symnor-nav-primary a::after,
        .symnor-nav-secondary a::after {
          position: absolute;
          right: 0;
          bottom: 4px;
          left: 0;
          height: 1px;
          background: currentColor;
          content: "";
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .25s ease;
        }
        .symnor-nav-primary a:hover::after,
        .symnor-nav-primary a[aria-current="page"]::after,
        .symnor-nav-secondary a[aria-current="page"]::after,
        .symnor-nav-secondary a:hover::after {
          transform: scaleX(1);
        }
        .symnor-nav-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 8px 0;
        }
        .symnor-nav-symbol {
          display: block;
          width: 48px;
        }
        .symnor-nav-wordmark {
          display: block;
          width: 150px;
        }
        .symnor-nav-brand svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .symnor-access-button {
          min-height: 42px;
          padding: 10px 17px;
          border: 1px solid #141414;
          background: transparent;
          color: #141414;
          line-height: 1.5;
          transition: background .25s, color .25s;
        }
        .symnor-access-button:hover {
          background: #141414;
          color: #f4f1ea;
        }
        .symnor-mobile-actions { display: none; align-items: center; gap: 18px; }
        .symnor-mobile-account { display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; }
        .symnor-mobile-account[aria-current="page"] { text-decoration: underline; text-underline-offset: 5px; }
        .symnor-menu-button {
          display: none;
          align-items: center;
          gap: 14px;
          min-height: 44px;
          padding: 8px 0 8px 12px;
          border: 0;
          background: transparent;
          color: #141414;
        }
        .symnor-menu-icon {
          position: relative;
          display: block;
          width: 22px;
          height: 16px;
        }
        .symnor-menu-icon span {
          position: absolute;
          right: 0;
          left: 0;
          top: 4px;
          height: 1px;
          background: currentColor;
          transition: transform .25s, top .25s;
        }
        .symnor-menu-icon span + span {
          top: 11px;
        }
        .symnor-menu-icon.is-open span {
          top: 8px;
          transform: rotate(45deg);
        }
        .symnor-menu-icon.is-open span + span {
          transform: rotate(-45deg);
        }
        .symnor-menu-backdrop {
          position: fixed;
          inset: 83px 0 0;
          z-index: 48;
          width: 100%;
          border: 0;
          background: #00000073;
        }
        .symnor-mobile-menu {
          position: fixed;
          inset: 83px 0 auto;
          z-index: 49;
          display: grid;
          gap: 0;
          max-height: calc(100dvh - 83px);
          overflow-y: auto;
          padding: 20px 24px 28px;
          border-bottom: 1px solid #14141426;
          background: #f4f1ea;
        }
        .symnor-mobile-menu a {
          padding: 19px 0;
          border-bottom: 1px solid #14141426;
          font-size: 22px;
          line-height: 1.4;
        }
        .symnor-mobile-menu a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }
        .symnor-mobile-access {
          min-height: 52px;
          margin-top: 26px;
          padding: 14px 20px;
          border: 1px solid #141414;
          background: #141414;
          color: #f4f1ea;
          font-size: 16px;
        }
        .symnor-access-dialog {
          position: fixed;
          inset: 0;
          width: 100%;
          max-width: none;
          height: 100%;
          max-height: none;
          margin: 0;
          padding: 24px;
          border: 0;
          background: transparent;
          color: #141414;
          font-family: inherit;
          overflow-y: auto;
          overscroll-behavior: contain;
        }
        .symnor-access-dialog[open] {
          display: grid;
          align-items: center;
          justify-items: center;
        }
        .symnor-access-dialog::backdrop {
          background: #000000b8;
          backdrop-filter: blur(5px);
        }
        .symnor-access-panel {
          width: 100%;
          max-width: 560px;
          padding: 36px;
          background: #f4f1ea;
          border-top: 2px solid #e3c776;
        }
        .symnor-access-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .symnor-access-top p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #59564f;
        }
        .symnor-access-close {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          margin-right: -10px;
          border: 0;
          background: transparent;
          color: #141414;
          font-size: 30px !important;
          line-height: 1;
        }
        .symnor-access-panel h2 {
          margin: 24px 0 16px;
          font-size: clamp(42px, 6vw, 58px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -.025em;
        }
        .symnor-access-description {
          margin: 0;
          font-size: 16px;
          line-height: 1.8;
          color: #59564f;
        }
        .symnor-access-form {
          display: grid;
          margin-top: 28px;
        }
        .symnor-access-form label {
          margin: 0 0 8px;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-access-form input {
          width: 100%;
          min-height: 48px;
          margin-bottom: 20px;
          padding: 10px 12px;
          border: 1px solid #14141455;
          border-radius: 0;
          background: transparent;
          color: #141414;
          font: inherit;
          font-size: 16px;
        }
        .symnor-access-form input:focus-visible {
          outline: 2px solid #213b40;
          outline-offset: 2px;
        }
        .symnor-form-submit {
          width: 100%;
          min-height: 52px;
          padding: 14px 20px;
          border: 1px solid #141414;
          background: #141414;
          color: #f4f1ea;
          font-size: 16px;
          line-height: 1.5;
        }
        .symnor-form-submit:hover {
          background: #213b40;
          border-color: #213b40;
        }
        .symnor-form-submit:disabled {
          cursor: wait;
          opacity: .6;
        }
        .symnor-access-error {
          margin: 0 0 20px;
          color: #932d27;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-access-consent {
          margin: 18px 0 0;
          font-size: 14px;
          line-height: 1.7;
          color: #59564f;
        }
        .symnor-access-success {
          margin-top: 32px;
        }
        .symnor-access-success p {
          margin: 0 0 24px;
          font-size: 16px;
          line-height: 1.7;
        }
        @media (max-width: 1100px) {
          .symnor-nav-header {
            grid-template-columns: 1fr auto;
            column-gap: 20px;
            padding: 0 24px;
          }
          .symnor-nav-primary, .symnor-nav-secondary {
            display: none;
          }
          .symnor-nav-brand {
            justify-self: start;
          }
          .symnor-menu-button {
            display: inline-flex;
          }
          .symnor-mobile-actions { display: flex; }
        }
        @media (max-width: 600px) {
          .symnor-nav-symbol { width: 36px; }
          .symnor-nav-wordmark { width: 124px; }
          .symnor-nav-brand { gap: 10px; }
          .symnor-mobile-actions { gap: 10px; }
          .symnor-menu-label { display: none; }
          .symnor-menu-button { min-width: 44px; justify-content: center; padding: 8px; }
        }
        @media (max-width: 400px) {
          .symnor-nav-header {
            padding: 0 18px;
          }
          .symnor-nav-symbol {
            width: 28px;
          }
          .symnor-nav-wordmark {
            width: 100px;
          }
          .symnor-nav-brand {
            gap: 10px;
          }
          .symnor-access-dialog {
            padding: 16px;
          }
          .symnor-access-panel {
            padding: 24px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .symnor-navigation *, .symnor-navigation *::after {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}




