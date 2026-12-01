"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";
import { useFirstWingCollection, GarmentDrawing, type CollectionPiece } from "../first-wing";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });
const SIZES = ["XS", "S", "M", "L", "XL"];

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


export default function ProductPage() {
  const collection = useFirstWingCollection();
  const params = useParams();
  const requestedSlug = Array.isArray(params.id)
    ? params.id[0]
    : String(params.id || "");
  const currentIndex = collection.findIndex((piece) => piece.slug === requestedSlug);
  const product = collection[currentIndex];

  if (!product) {
    return (
      <div className={`${bodyFont.className} grid min-h-screen place-items-center bg-[#f4f1ea] px-6 pb-16 pt-36 text-center text-[#141414]`}>
        <div>
          <h1 className={`${displayFont.className} text-6xl font-normal leading-tight`}>Piece not found.</h1>
          <p className="mx-auto mt-5 max-w-sm text-base leading-7 text-[#59564f]">
            Explore the eight pieces in The First Wing.
          </p>
          <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center justify-center border border-[#141414] bg-[#141414] px-6 py-3 text-sm text-[#f4f1ea]">
            Return to the collection
          </Link>
        </div>
      </div>
    );
  }

  const previous = collection[(currentIndex - 1 + collection.length) % collection.length];
  const next = collection[(currentIndex + 1) % collection.length];

  return <ProductDetails key={product.slug} product={product} previous={previous} next={next} total={collection.length} />;
}

function ProductDetails({ product, previous, next, total }: {
  product: CollectionPiece;
  previous: CollectionPiece;
  next: CollectionPiece;
  total: number;
}) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [accessOpen, setAccessOpen] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const pendingRef = useRef(false);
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
    <div className={`symnor-product-page ${bodyFont.className}`}>
      <nav className="symnor-product-breadcrumb" aria-label="Breadcrumb">
        <Link href="/shop">The First Wing</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="symnor-product-layout" aria-labelledby="symnor-product-title">
        <figure
          className="symnor-product-stage"
          style={{ background: product.category === "accessories" ? "#cbc7be" : "#d7d3ca" }}
        >
          <GarmentDrawing piece={product} className="symnor-product-drawing" />
        </figure>

        <div className="symnor-product-copy">
          <p className="symnor-product-label">The First Wing · {product.index} / {String(total).padStart(2, "0")}</p>
          <h1 id="symnor-product-title" className={displayFont.className}>{product.name}</h1>
          <p className="symnor-product-description">{product.story}</p>

          <dl className="symnor-product-summary">
            <div><dt>Colour</dt><dd>{product.color}</dd></div>
            <div><dt>Category</dt><dd>{product.type}</dd></div>
          </dl>

          {product.category !== "accessories" && (
            <fieldset className="symnor-size-selection" aria-describedby="symnor-size-note">
              <legend>Preview size</legend>
              <div className="symnor-size-buttons">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={selectedSize === size}
                    aria-label={`Preview size ${size}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p id="symnor-size-note">Final sizing will be confirmed after sampling.</p>
            </fieldset>
          )}

          <div className="symnor-product-release">
            <span>Planned release</span>
            <time dateTime="2027-12-31">31 December 2027</time>
          </div>
          <button type="button" className="symnor-product-request" onClick={openAccess} aria-haspopup="dialog">
            Request private access
          </button>
          <p className="symnor-product-access-note">Request early access to The First Wing.</p>

          <dl className="symnor-product-details">
            {[
              ["Material", product.material],
              ["Silhouette", product.fit],
              ["Details", product.detail],
            ].map(([term, description]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          <p className="symnor-product-sampling-note">
            Collection design study. Materials, measurements and details will
            be confirmed through final sampling.
          </p>
        </div>
      </section>

      <nav className="symnor-product-pagination" aria-label="Browse the collection">
        <Link href={`/shop/${previous.slug}`} aria-label={`Previous piece, ${previous.name}`}>
          <span>Previous piece</span>
          <strong className={displayFont.className}>{previous.name}</strong>
        </Link>
        <Link href={`/shop/${next.slug}`} aria-label={`Next piece, ${next.name}`}>
          <span>Next piece</span>
          <strong className={displayFont.className}>{next.name}</strong>
        </Link>
      </nav>

      <footer className="symnor-product-footer">
        <Link href="/" className="symnor-product-footer-logo" aria-label="SYMNOR home"><SymnorWordmark /></Link>
        <div className="symnor-product-footer-row">
          <span>Tangier / Amsterdam</span>
          <nav aria-label="Footer">
            <Link href="/shop">Collection</Link>
            <Link href="/about">Story</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <span>© {new Date().getFullYear()} SYMNOR</span>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="symnor-product-access-dialog"
        aria-labelledby="symnor-product-access-title"
        aria-describedby="symnor-product-access-description"
        onClose={() => {
          if (!dialogRef.current?.open) setAccessOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setAccessOpen(false);
        }}
      >
        <div className="symnor-product-access-panel">
          <div className="symnor-product-access-top">
            <p>The First Wing · 2027</p>
            <button type="button" className="symnor-product-access-close" onClick={() => setAccessOpen(false)} aria-label="Close private access">×</button>
          </div>
          <h2 id="symnor-product-access-title" className={displayFont.className}>
            {requestSent ? "Request received." : "An early beginning."}
          </h2>
          <p id="symnor-product-access-description" className="symnor-product-access-description">
            {requestSent
              ? "Thank you for your interest in SYMNOR. We will contact you about early access to The First Wing."
              : "Leave your details to request early access to the first SYMNOR collection."}
          </p>

          {requestSent ? (
            <div className="symnor-product-access-success">
              <p role="status">Your request has been received.</p>
              <button type="button" className="symnor-product-submit" onClick={() => setAccessOpen(false)}>Continue exploring</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submitAccessRequest} className="symnor-product-access-form" aria-busy={requestLoading}>
              <label htmlFor="symnor-product-access-name">Name</label>
              <input id="symnor-product-access-name" name="name" autoComplete="name" required minLength={2} maxLength={80} disabled={requestLoading} />
              <label htmlFor="symnor-product-access-email">Email address</label>
              <input id="symnor-product-access-email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={requestLoading} />
              {requestError && <p role="alert" className="symnor-product-access-error">{requestError}</p>}
              <button type="submit" className="symnor-product-submit" disabled={requestLoading}>
                {requestLoading ? "Submitting…" : "Request access"}
              </button>
              <p className="symnor-product-access-consent">By submitting, you ask SYMNOR to contact you about access to The First Wing.</p>
            </form>
          )}
        </div>
      </dialog>
      <style>{`
        .symnor-product-page {
          --product-ink: #141414;
          --product-ivory: #f4f1ea;
          --product-tide: #213b40;
          padding-top: 83px;
          background: var(--product-ivory);
          color: var(--product-ink);
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
        }
        .symnor-product-page * {
          box-sizing: border-box;
        }
        .symnor-product-page h1,
        .symnor-product-page h2,
        .symnor-product-page p,
        .symnor-product-page figure,
        .symnor-product-page dl,
        .symnor-product-page dd {
          margin: 0;
        }
        .symnor-product-page a {
          color: inherit;
          text-decoration: none;
        }
        .symnor-product-page button {
          font: inherit;
          cursor: pointer;
        }
        .symnor-product-page a:focus-visible,
        .symnor-product-page button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 5px;
        }
        .symnor-product-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          padding: 22px 5vw;
          border-bottom: 1px solid #14141426;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-product-breadcrumb a {
          padding: 4px 0;
          border-bottom: 1px solid #14141466;
        }
        .symnor-product-breadcrumb span[aria-current="page"] {
          color: #59564f;
        }
        .symnor-product-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
          align-items: start;
        }
        .symnor-product-stage {
          position: sticky;
          top: 83px;
          display: grid;
          place-items: center;
          min-width: 0;
          min-height: 540px;
          height: calc(100svh - 83px);
          overflow: hidden;
        }
        .symnor-product-stage > svg {
          display: block;
          width: 90%;
          height: 90%;
          max-width: 730px;
          max-height: 950px;
        }
        .symnor-product-copy {
          width: 100%;
          max-width: 740px;
          padding: 52px 5vw 64px;
        }
        .symnor-product-label {
          font-size: 14px;
          line-height: 1.6;
          letter-spacing: .1em;
          text-transform: uppercase;
        }
        .symnor-product-copy h1 {
          margin-top: 24px;
          font-size: clamp(54px, 5.6vw, 82px);
          font-weight: 400;
          line-height: .98;
          letter-spacing: -.035em;
          overflow-wrap: break-word;
        }
        .symnor-product-description {
          margin-top: 26px !important;
          font-size: 17px;
          line-height: 1.85;
          color: #59564f;
        }
        .symnor-product-page .symnor-product-summary {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-top: 30px;
          padding: 20px 0;
          border-top: 1px solid #14141426;
          border-bottom: 1px solid #14141426;
        }
        .symnor-product-summary dt {
          margin-bottom: 8px;
          font-size: 14px;
          line-height: 1.5;
          color: #59564f;
        }
        .symnor-product-summary dd {
          font-size: 16px;
          line-height: 1.5;
        }
        .symnor-size-selection {
          margin: 28px 0 0;
          padding: 0;
          border: 0;
          min-width: 0;
        }
        .symnor-size-selection legend {
          margin-bottom: 12px;
          padding: 0;
          font-size: 16px;
          line-height: 1.5;
        }
        .symnor-size-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .symnor-size-buttons button {
          display: grid;
          place-items: center;
          min-width: 48px;
          min-height: 48px;
          padding: 10px;
          border: 1px solid #14141455;
          background: transparent;
          color: #141414;
          font-size: 14px;
          line-height: 1.5;
          transition: background .25s, color .25s;
        }
        .symnor-size-buttons button[aria-pressed="true"],
        .symnor-size-buttons button:hover {
          background: #141414;
          color: #f4f1ea;
        }
        .symnor-size-selection p {
          margin-top: 12px;
          color: #59564f;
          font-size: 14px;
          line-height: 1.7;
        }
        .symnor-product-release {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 8px 20px;
          margin-top: 30px;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-product-release > span {
          color: #59564f;
        }
        .symnor-product-request {
          width: 100%;
          min-height: 54px;
          margin-top: 18px;
          padding: 16px 22px;
          border: 1px solid #141414;
          background: #141414;
          color: #f4f1ea;
          font-size: 16px;
          line-height: 1.5;
          transition: background .25s, border-color .25s;
        }
        .symnor-product-request:hover {
          border-color: #213b40;
          background: #213b40;
        }
        .symnor-product-access-note {
          margin-top: 12px !important;
          color: #59564f;
          font-size: 14px;
          line-height: 1.7;
        }
        .symnor-product-page .symnor-product-details {
          margin-top: 32px;
          border-top: 1px solid #14141426;
        }
        .symnor-product-details > div {
          display: grid;
          grid-template-columns: 100px minmax(0, 1fr);
          gap: 20px;
          padding: 18px 0;
          border-bottom: 1px solid #14141426;
          font-size: 14px;
          line-height: 1.8;
        }
        .symnor-product-details dt {
          color: #59564f;
        }
        .symnor-product-sampling-note {
          margin-top: 20px !important;
          color: #59564f;
          font-size: 14px;
          line-height: 1.8;
        }
        .symnor-product-pagination {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-top: 1px solid #14141426;
        }
        .symnor-product-pagination a {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 36px 5vw;
          transition: background .25s, color .25s;
        }
        .symnor-product-pagination a + a {
          border-left: 1px solid #14141426;
          text-align: right;
        }
        .symnor-product-pagination a:hover {
          background: #213b40;
          color: #f4f1ea;
        }
        .symnor-product-pagination span {
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-product-pagination strong {
          font-size: clamp(30px, 3vw, 46px);
          font-weight: 400;
          line-height: 1.1;
        }
        .symnor-product-footer {
          padding: 72px 4vw 28px;
          background: #141414;
          color: #f4f1ea;
        }
        .symnor-product-footer-logo {
          display: block;
          width: min(100%, 1200px);
          margin: 0 auto;
        }
        .symnor-product-footer-logo svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .symnor-product-footer-row {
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
        .symnor-product-footer nav {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }
        .symnor-product-footer nav a:hover {
          text-decoration: underline;
          text-underline-offset: 5px;
        }
        .symnor-product-access-dialog {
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
        .symnor-product-access-dialog[open] {
          display: grid;
          align-items: center;
          justify-items: center;
        }
        .symnor-product-access-dialog::backdrop {
          background: #000000b8;
          backdrop-filter: blur(5px);
        }
        .symnor-product-access-panel {
          width: 100%;
          max-width: 560px;
          padding: 36px;
          background: #f4f1ea;
          border-top: 2px solid #e3c776;
        }
        .symnor-product-access-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .symnor-product-access-top p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #59564f;
        }
        .symnor-product-access-close {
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
        .symnor-product-access-panel h2 {
          margin: 24px 0 16px;
          font-size: clamp(42px, 6vw, 58px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -.025em;
        }
        .symnor-product-access-description {
          margin: 0;
          font-size: 16px;
          line-height: 1.8;
          color: #59564f;
        }
        .symnor-product-access-form {
          display: grid;
          margin-top: 28px;
        }
        .symnor-product-access-form label {
          margin: 0 0 8px;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-product-access-form input {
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
        .symnor-product-access-form input:focus-visible {
          outline: 2px solid #213b40;
          outline-offset: 2px;
        }
        .symnor-product-submit {
          width: 100%;
          min-height: 52px;
          padding: 14px 20px;
          border: 1px solid #141414;
          background: #141414;
          color: #f4f1ea;
          font-size: 16px;
          line-height: 1.5;
        }
        .symnor-product-submit:hover {
          background: #213b40;
          border-color: #213b40;
        }
        .symnor-product-submit:disabled {
          cursor: wait;
          opacity: .6;
        }
        .symnor-product-access-error {
          margin: 0 0 20px;
          color: #932d27;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-product-access-consent {
          margin: 18px 0 0;
          font-size: 14px;
          line-height: 1.7;
          color: #59564f;
        }
        .symnor-product-access-success {
          margin-top: 32px;
        }
        .symnor-product-access-success p {
          margin: 0 0 24px;
          font-size: 16px;
          line-height: 1.7;
        }
        @media (max-width: 950px) {
          .symnor-product-layout {
            grid-template-columns: 1fr;
          }
          .symnor-product-breadcrumb {
            padding-right: 24px;
            padding-left: 24px;
          }
          .symnor-product-stage {
            position: relative;
            top: auto;
            min-height: 0;
            height: min(80svh, 740px);
          }
          .symnor-product-copy {
            max-width: 100%;
            padding: 44px 24px 56px;
          }
          .symnor-product-copy h1 {
            font-size: clamp(56px, 8vw, 80px);
          }
          .symnor-product-description {
            max-width: 650px;
          }
          .symnor-product-pagination a {
            padding: 30px 24px;
          }
          .symnor-product-footer {
            padding: 56px 24px 28px;
          }
          .symnor-product-footer-row {
            margin-top: 40px;
          }
        }
        @media (max-width: 550px) {
          .symnor-product-stage {
            height: min(72svh, 600px);
          }
          .symnor-product-stage > svg {
            width: 96%;
            height: 96%;
          }
          .symnor-product-copy h1 {
            font-size: 60px;
          }
          .symnor-product-details > div {
            grid-template-columns: 1fr;
            gap: 5px;
          }
          .symnor-product-pagination a {
            padding: 26px 20px;
          }
          .symnor-product-pagination strong {
            font-size: 30px;
          }
          .symnor-product-access-dialog {
            padding: 16px;
          }
          .symnor-product-access-panel {
            padding: 24px;
          }
        }
        @media (max-width: 380px) {
          .symnor-product-breadcrumb, .symnor-product-copy, .symnor-product-footer {
            padding-right: 18px;
            padding-left: 18px;
          }
          .symnor-product-copy h1 {
            font-size: 52px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .symnor-product-page *, .symnor-product-page *::after {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}




