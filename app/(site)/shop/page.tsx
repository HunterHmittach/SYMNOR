"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";
import { useFirstWingCollection, GarmentDrawing, type CollectionFilter } from "./first-wing";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });

const FILTERS: Array<{ value: CollectionFilter; label: string }> = [
  { value: "all", label: "All pieces" },
  { value: "upper", label: "Tops" },
  { value: "lower", label: "Trousers" },
  { value: "accessories", label: "Objects" },
];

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


export default function Shop() {
  const collection = useFirstWingCollection();
  const [filter, setFilter] = useState<CollectionFilter>("all");
  const [accessOpen, setAccessOpen] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const pendingRef = useRef(false);

  const visiblePieces = filter === "all"
    ? collection
    : collection.filter((piece) => piece.category === filter);

  useEffect(() => {
    if (!accessOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    if (dialog) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [accessOpen]);

  function openAccess() {
    if (!pendingRef.current) {
      setRequestSent(false);
      setRequestError("");
      formRef.current?.reset();
    }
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
    <div className={`symnor-collection-page ${bodyFont.className}`}>
      <section className="symnor-collection-hero" aria-labelledby="symnor-shop-title">
        <div>
          <p className="symnor-collection-label">The debut collection</p>
          <h1 id="symnor-shop-title" className={displayFont.className}>
            The First <em>Wing.</em>
          </h1>
        </div>
        <div className="symnor-collection-hero-copy">
          <p>
            Eight pieces in ink, bone and silver. Sculpted cotton, considered
            proportions and the first signatures of SYMNOR.
          </p>
          <p className="symnor-collection-release-date">
            Planned release <time dateTime="2027-12-31">31 December 2027</time>
          </p>
        </div>
      </section>

      <div className="symnor-filter-bar">
        <div role="group" aria-label="Filter the collection" className="symnor-filter-list">
          {FILTERS.map((item) => {
            const count = item.value === "all"
              ? collection.length
              : collection.filter((piece) => piece.category === item.value).length;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={filter === item.value}
                aria-controls="symnor-collection-grid"
                onClick={() => setFilter(item.value)}
              >
                {item.label}<span>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="symnor-result-count" role="status" aria-live="polite" aria-atomic="true">
          {visiblePieces.length} {visiblePieces.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <section id="symnor-collection-grid" className="symnor-shop-grid" aria-label="The First Wing collection studies">
        {visiblePieces.map((piece) => (
          <Link className="symnor-shop-card" href={`/shop/${piece.slug}`} key={piece.slug}>
            <div className="symnor-shop-drawing">
              <GarmentDrawing piece={piece} />
              <span className="symnor-shop-card-action" aria-hidden="true">Explore piece</span>
            </div>
            <div className="symnor-shop-card-info">
              <h2>{piece.name}</h2>
              <p>{piece.type} · {piece.color}</p>
            </div>
          </Link>
        ))}
      </section>
      <p className="symnor-shop-note">Collection design studies. Materials and details will be confirmed through final sampling.</p>

      <section className="symnor-collection-invitation" aria-labelledby="symnor-invitation-title">
        <div>
          <p className="symnor-collection-label">The First Wing · 2027</p>
          <h2 id="symnor-invitation-title" className={displayFont.className}>
            Be part of<br /><em>the first chapter.</em>
          </h2>
        </div>
        <div className="symnor-invitation-copy">
          <p>Leave your details to request early access to the first SYMNOR collection.</p>
          <button type="button" className="symnor-collection-button" onClick={openAccess} aria-haspopup="dialog">
            Request private access
          </button>
        </div>
      </section>

      <footer className="symnor-collection-footer">
        <Link href="/" className="symnor-collection-footer-logo" aria-label="SYMNOR home"><SymnorWordmark /></Link>
        <div className="symnor-collection-footer-row">
          <span>Tangier / Amsterdam</span>
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            <Link href="/about">Story</Link>
            <Link href="/contact">Contact</Link>
            <button type="button" onClick={openAccess} aria-haspopup="dialog">Private access</button>
          </nav>
          <span>© {new Date().getFullYear()} SYMNOR</span>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="symnor-collection-access-dialog"
        aria-labelledby="symnor-collection-access-title"
        aria-describedby="symnor-collection-access-description"
        onClose={() => {
          if (!dialogRef.current?.open) setAccessOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setAccessOpen(false);
        }}
      >
        <div className="symnor-collection-access-panel">
          <div className="symnor-collection-access-top">
            <p>The First Wing · 2027</p>
            <button type="button" className="symnor-collection-access-close" onClick={() => setAccessOpen(false)} aria-label="Close private access">×</button>
          </div>
          <h2 id="symnor-collection-access-title" className={displayFont.className}>
            {requestSent ? "Request received." : "An early beginning."}
          </h2>
          <p id="symnor-collection-access-description" className="symnor-collection-access-description">
            {requestSent
              ? "Thank you for your interest in SYMNOR. We will contact you about early access to The First Wing."
              : "Leave your details to request early access to the first SYMNOR collection."}
          </p>

          {requestSent ? (
            <div className="symnor-collection-access-success">
              <p role="status">Your request has been received.</p>
              <button type="button" className="symnor-collection-submit" onClick={() => setAccessOpen(false)}>Continue exploring</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submitAccessRequest} className="symnor-collection-access-form" aria-busy={requestLoading}>
              <label htmlFor="symnor-collection-access-name">Name</label>
              <input id="symnor-collection-access-name" name="name" autoComplete="name" required minLength={2} maxLength={80} disabled={requestLoading} />
              <label htmlFor="symnor-collection-access-email">Email address</label>
              <input id="symnor-collection-access-email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={requestLoading} />
              {requestError && <p role="alert" className="symnor-collection-access-error">{requestError}</p>}
              <button type="submit" className="symnor-collection-submit" disabled={requestLoading}>
                {requestLoading ? "Submitting…" : "Request access"}
              </button>
              <p className="symnor-collection-access-consent">By submitting, you ask SYMNOR to contact you about access to The First Wing.</p>
            </form>
          )}
        </div>
      </dialog>
      <style>{`
        .symnor-collection-page {
          --collection-ink: #141414;
          --collection-ivory: #f4f1ea;
          --collection-tide: #213b40;
          padding-top: 83px;
          background: var(--collection-ivory);
          color: var(--collection-ink);
          -webkit-font-smoothing: antialiased;
        }
        .symnor-collection-page * {
          box-sizing: border-box;
        }
        .symnor-collection-page h1,
        .symnor-collection-page h2,
        .symnor-collection-page p {
          margin: 0;
        }
        .symnor-collection-page a {
          color: inherit;
          text-decoration: none;
        }
        .symnor-collection-page button {
          font: inherit;
          cursor: pointer;
        }
        .symnor-collection-page em {
          font-weight: 400;
        }
        .symnor-collection-page a:focus-visible,
        .symnor-collection-page button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 5px;
        }
        .symnor-collection-label {
          font-size: 14px;
          line-height: 1.6;
          letter-spacing: .12em;
          text-transform: uppercase;
        }
        .symnor-collection-hero {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          align-items: end;
          gap: 7vw;
          padding: 76px 5vw 56px;
        }
        .symnor-collection-hero h1 {
          margin-top: 24px;
          font-size: clamp(68px, 8vw, 120px);
          font-weight: 400;
          line-height: .95;
          letter-spacing: -.04em;
        }
        .symnor-collection-hero-copy > p {
          max-width: 410px;
          font-size: 17px;
          line-height: 1.85;
          color: #59564f;
        }
        .symnor-collection-hero-copy .symnor-collection-release-date {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 20px;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid #14141433;
          font-size: 14px;
        }
        .symnor-filter-bar {
          position: sticky;
          top: 83px;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin: 0 5vw 30px;
          padding: 18px 0;
          border-top: 1px solid #14141433;
          border-bottom: 1px solid #14141433;
          background: #f4f1eaf5;
          backdrop-filter: blur(18px);
        }
        .symnor-filter-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .symnor-filter-list button {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          min-height: 44px;
          padding: 11px 18px;
          border: 1px solid transparent;
          background: transparent;
          color: #141414;
          font-size: 14px;
          line-height: 1.5;
          transition: background .25s, color .25s, border-color .25s;
        }
        .symnor-filter-list button[aria-pressed="true"] {
          background: #141414;
          color: #f4f1ea;
        }
        .symnor-filter-list button[aria-pressed="false"]:hover {
          border-color: #14141455;
        }
        .symnor-filter-list span {
          font-variant-numeric: tabular-nums;
        }
        .symnor-result-count {
          flex-shrink: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #59564f;
        }
        .symnor-shop-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 40px 18px;
          padding: 0 5vw;
        }
        .symnor-shop-card {
          display: block;
          min-width: 0;
        }
        .symnor-shop-drawing {
          position: relative;
          overflow: hidden;
          aspect-ratio: 10 / 13;
          background: #d7d3ca;
        }
        .symnor-shop-drawing > svg {
          display: block;
          width: 100%;
          height: 100%;
          transition: transform .7s cubic-bezier(.22, 1, .36, 1);
        }
        .symnor-shop-card:hover .symnor-shop-drawing > svg,
        .symnor-shop-card:focus-visible .symnor-shop-drawing > svg {
          transform: scale(1.04);
        }
        .symnor-shop-card-action {
          position: absolute;
          right: 12px;
          bottom: 12px;
          left: 12px;
          padding: 12px;
          background: #141414;
          color: #f4f1ea;
          font-size: 14px;
          line-height: 1.6;
          text-align: center;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity .25s, transform .25s;
        }
        .symnor-shop-card:hover .symnor-shop-card-action,
        .symnor-shop-card:focus-visible .symnor-shop-card-action {
          opacity: 1;
          transform: translateY(0);
        }
        .symnor-shop-card-info {
          padding-top: 16px;
        }
        .symnor-shop-card-info h2 {
          font-size: 16px;
          font-weight: 500;
          line-height: 1.5;
        }
        .symnor-shop-card-info p {
          margin-top: 5px;
          font-size: 14px;
          line-height: 1.6;
          color: #59564f;
        }
        .symnor-collection-page .symnor-shop-note {
          padding: 32px 5vw 72px;
          font-size: 14px;
          line-height: 1.8;
          color: #59564f;
        }
        .symnor-collection-invitation {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: center;
          gap: 8vw;
          padding: 88px 7vw;
          background: var(--collection-tide);
          color: var(--collection-ivory);
        }
        .symnor-collection-invitation h2 {
          margin-top: 24px;
          font-size: clamp(52px, 6vw, 88px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -.035em;
        }
        .symnor-invitation-copy p {
          max-width: 380px;
          color: #dddcd4;
          font-size: 17px;
          line-height: 1.85;
        }
        .symnor-collection-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          margin-top: 28px;
          padding: 15px 24px;
          border: 1px solid #f4f1ea;
          background: #f4f1ea;
          color: #141414;
          font-size: 14px;
          line-height: 1.6;
          transition: background .25s, color .25s;
        }
        .symnor-collection-button:hover {
          background: transparent;
          color: #f4f1ea;
        }
        .symnor-collection-footer {
          padding: 72px 4vw 28px;
          background: #141414;
          color: #f4f1ea;
        }
        .symnor-collection-footer-logo {
          display: block;
          width: min(100%, 1200px);
          margin: 0 auto;
        }
        .symnor-collection-footer-logo svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .symnor-collection-footer-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-top: 64px;
          padding-top: 24px;
          border-top: 1px solid #ffffff26;
          color: #c8c3b9;
          font-size: 14px;
          line-height: 1.7;
        }
        .symnor-collection-footer nav {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 24px;
        }
        .symnor-collection-footer button {
          padding: 0;
          border: 0;
          background: transparent;
          color: inherit;
        }
        .symnor-collection-footer a:hover,
        .symnor-collection-footer button:hover {
          text-decoration: underline;
          text-underline-offset: 5px;
        }
        .symnor-collection-access-dialog {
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
        .symnor-collection-access-dialog[open] {
          display: grid;
          align-items: center;
          justify-items: center;
        }
        .symnor-collection-access-dialog::backdrop {
          background: #000000b8;
          backdrop-filter: blur(5px);
        }
        .symnor-collection-access-panel {
          width: 100%;
          max-width: 560px;
          padding: 36px;
          background: #f4f1ea;
          border-top: 2px solid #e3c776;
        }
        .symnor-collection-access-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .symnor-collection-access-top p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #59564f;
        }
        .symnor-collection-access-close {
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
        .symnor-collection-access-panel h2 {
          margin: 24px 0 16px;
          font-size: clamp(42px, 6vw, 58px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -.025em;
        }
        .symnor-collection-access-description {
          margin: 0;
          font-size: 16px;
          line-height: 1.8;
          color: #59564f;
        }
        .symnor-collection-access-form {
          display: grid;
          margin-top: 28px;
        }
        .symnor-collection-access-form label {
          margin: 0 0 8px;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-collection-access-form input {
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
        .symnor-collection-access-form input:focus-visible {
          outline: 2px solid #213b40;
          outline-offset: 2px;
        }
        .symnor-collection-submit {
          width: 100%;
          min-height: 52px;
          padding: 14px 20px;
          border: 1px solid #141414;
          background: #141414;
          color: #f4f1ea;
          font-size: 16px;
          line-height: 1.5;
        }
        .symnor-collection-submit:hover {
          background: #213b40;
          border-color: #213b40;
        }
        .symnor-collection-submit:disabled {
          cursor: wait;
          opacity: .6;
        }
        .symnor-collection-access-error {
          margin: 0 0 20px;
          color: #932d27;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-collection-access-consent {
          margin: 18px 0 0;
          font-size: 14px;
          line-height: 1.7;
          color: #59564f;
        }
        .symnor-collection-access-success {
          margin-top: 32px;
        }
        .symnor-collection-access-success p {
          margin: 0 0 24px;
          font-size: 16px;
          line-height: 1.7;
        }
        @media (max-width: 950px) {
          .symnor-collection-hero {
            grid-template-columns: 1fr;
            align-items: start;
            gap: 24px;
            padding: 56px 24px 36px;
          }
          .symnor-collection-hero h1 {
            font-size: clamp(64px, 10vw, 98px);
          }
          .symnor-collection-hero-copy > p {
            max-width: 580px;
          }
          .symnor-filter-bar {
            margin-right: 24px;
            margin-left: 24px;
          }
          .symnor-shop-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 32px 14px;
            padding-right: 24px;
            padding-left: 24px;
          }
          .symnor-collection-page .symnor-shop-note {
            padding: 28px 24px 56px;
          }
          .symnor-collection-invitation {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 64px 24px;
          }
          .symnor-invitation-copy p {
            max-width: 520px;
          }
          .symnor-collection-footer {
            padding: 56px 24px 28px;
          }
          .symnor-collection-footer-row {
            margin-top: 40px;
          }
        }
        @media (max-width: 550px) {
          .symnor-filter-bar {
            flex-wrap: wrap;
            gap: 12px;
            padding: 12px 0;
          }
          .symnor-filter-list {
            flex-wrap: nowrap;
            width: 100%;
            gap: 4px;
          }
          .symnor-filter-list button {
            justify-content: center;
            gap: 6px;
            padding: 10px 8px;
          }
          .symnor-result-count {
            width: 100%;
          }
          .symnor-shop-card-info h2 {
            font-size: 15px;
          }
          .symnor-collection-access-dialog {
            padding: 16px;
          }
          .symnor-collection-access-panel {
            padding: 24px;
          }
        }
        @media (max-width: 380px) {
          .symnor-filter-bar {
            margin-right: 18px;
            margin-left: 18px;
          }
          .symnor-filter-list button {
            padding-right: 6px;
            padding-left: 6px;
            font-size: 13px;
          }
          .symnor-shop-grid {
            gap: 28px 10px;
            padding-right: 18px;
            padding-left: 18px;
          }
          .symnor-collection-hero, .symnor-collection-invitation, .symnor-collection-footer {
            padding-right: 18px;
            padding-left: 18px;
          }
          .symnor-collection-page .symnor-shop-note {
            padding-right: 18px;
            padding-left: 18px;
          }
        }
        @media (hover: none) {
          .symnor-shop-card-action {
            display: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .symnor-collection-page *, .symnor-collection-page *::after {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}




