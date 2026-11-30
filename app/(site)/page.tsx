"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { COLLECTION, GarmentDrawing } from "./shop/first-wing";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });
const LAUNCH_DATE = "2027-12-31T00:00:00+01:00";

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

function LaunchCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    function updateCountdown() {
      setRemaining(Math.max(0, new Date(LAUNCH_DATE).getTime() - Date.now()));
    }

    const initialUpdate = window.setTimeout(updateCountdown, 0);
    const interval = window.setInterval(updateCountdown, 1_000);

    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, []);

  const units = [
    { label: "Days", duration: 86_400_000, cycle: Infinity },
    { label: "Hours", duration: 3_600_000, cycle: 24 },
    { label: "Minutes", duration: 60_000, cycle: 60 },
    { label: "Seconds", duration: 1_000, cycle: 60 },
  ];

  return (
    <div className="symnor-countdown" aria-label="Time until 31 December 2027">
      {units.map(({ label, duration, cycle }) => (
        <div className="symnor-time-unit" key={label}>
          <span className={`symnor-time-value ${displayFont.className}`}>
            {remaining === null
              ? "—"
              : String(Math.floor(remaining / duration) % cycle).padStart(2, "0")}
          </span>
          <span className="symnor-time-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [quarterTurn, setQuarterTurn] = useState(false);

  return (
    <div className={`symnor-home ${bodyFont.className}`}>
      <section className="symnor-hero" aria-labelledby="symnor-title">
        <div className="symnor-hero-copy">
          <p className="symnor-eyebrow symnor-origin">Tangier / Amsterdam</p>
          <h1 id="symnor-title" className={displayFont.className}>
            A symphony
            <br />
            <em>of light.</em>
          </h1>
          <p className="symnor-introduction">
            A personal language of form, texture and movement.
            <br className="symnor-desktop-break" />
            The first chapter of SYMNOR.
          </p>
          <div className="symnor-hero-links">
            <Link href="/shop" className="symnor-button">
              Discover The First Wing
            </Link>
            <Link href="/about" className="symnor-text-link">
              Our story
            </Link>
          </div>
          <p className="symnor-hero-release">
            First collection
            <span>31 December 2027</span>
          </p>
        </div>

        <div className="symnor-symbol-panel">
          <span className="symnor-light-line" aria-hidden="true" />
          <button
            type="button"
            className={`symnor-symbol-button ${quarterTurn ? "is-turned" : ""}`}
            onClick={() => setQuarterTurn((current) => !current)}
            aria-label="Turn the SYMNOR star a quarter turn"
            aria-pressed={quarterTurn}
            aria-describedby="symnor-symbol-description"
          >
            <SymnorSymbol />
          </button>
          <div className="symnor-symbol-caption">
            <span id="symnor-symbol-description">One mark. Another perspective.</span>
            <button
              type="button"
              className="symnor-turn-control"
              onClick={() => setQuarterTurn((current) => !current)}
              aria-pressed={quarterTurn}
            >
              {quarterTurn ? "Return to the original" : "Change perspective"}
            </button>
          </div>
        </div>
      </section>

      <section className="symnor-collection" aria-labelledby="symnor-collection-title">
        <div className="symnor-section-heading">
          <div>
            <p className="symnor-eyebrow">The debut collection</p>
            <h2 id="symnor-collection-title" className={displayFont.className}>
              The First <em>Wing.</em>
            </h2>
          </div>
          <p className="symnor-collection-intro">
            Eight pieces, from sculpted cotton to silver-toned objects.
            A first expression of the house.
          </p>
        </div>

        <div className="symnor-product-grid">
          {COLLECTION.map((piece) => (
            <Link
              href={`/shop/${piece.slug}`}
              className="symnor-product"
              key={piece.slug}
            >
              <div className="symnor-product-image">
                <GarmentDrawing piece={piece} />
                <span className="symnor-product-action" aria-hidden="true">
                  Explore piece
                </span>
              </div>
              <div className="symnor-product-info">
                <h3>{piece.name}</h3>
                <p>{piece.type} · {piece.color}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="symnor-collection-bottom">
          <p>Design studies for the first collection.</p>
          <Link className="symnor-text-link" href="/shop">
            Explore the collection
          </Link>
        </div>
      </section>

      <section className="symnor-story" aria-labelledby="symnor-story-title">
        <div className="symnor-story-heading">
          <p className="symnor-eyebrow">The origin of SYMNOR</p>
          <h2 id="symnor-story-title" className={displayFont.className}>
            Light has
            <br />
            <em>its own rhythm.</em>
          </h2>
        </div>
        <div className="symnor-story-copy">
          <p>
            SYMNOR brings together symphony and nour, the Arabic word for
            light. A name for finding your own rhythm and shaping your own
            direction.
          </p>
          <p>
            Its signature began with a hand-drawn star. An S and an N emerge
            as the perspective changes. The same idea runs through the
            collection, in lines and details revealed through movement.
          </p>
          <Link href="/about" className="symnor-text-link">
            Discover the story
          </Link>
        </div>
      </section>

      <section className="symnor-release" aria-labelledby="symnor-release-title">
        <div>
          <p className="symnor-eyebrow">The First Wing</p>
          <h2 id="symnor-release-title" className={displayFont.className}>
            The beginning
            <br />
            <em>is taking shape.</em>
          </h2>
        </div>
        <div className="symnor-release-details">
          <p className="symnor-release-date">
            <time dateTime={LAUNCH_DATE}>31 December 2027</time>
          </p>
          <LaunchCountdown />
          <Link href="/contact" className="symnor-text-link">
            Contact the house
          </Link>
        </div>
      </section>

      <footer className="symnor-footer">
        <Link href="/" className="symnor-footer-logo" aria-label="SYMNOR home">
          <SymnorWordmark />
        </Link>
        <div className="symnor-footer-bottom">
          <span>Tangier / Amsterdam</span>
          <nav aria-label="Footer">
            <Link href="/shop">Collection</Link>
            <Link href="/about">Story</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <span>© {new Date().getFullYear()} SYMNOR</span>
        </div>
      </footer>

      <style>{`
        .symnor-home {
          --symnor-ink: #141414;
          --symnor-ivory: #f4f1ea;
          --symnor-gold: #e3c776;
          --symnor-tide: #213b40;
          background: var(--symnor-ivory);
          color: var(--symnor-ink);
          padding-top: 83px;
          -webkit-font-smoothing: antialiased;
        }

        .symnor-home * {
          box-sizing: border-box;
        }
        .symnor-home h1,
        .symnor-home h2,
        .symnor-home h3,
        .symnor-home p {
          margin: 0;
        }
        .symnor-home a {
          color: inherit;
          text-decoration: none;
        }
        .symnor-home button {
          font: inherit;
          cursor: pointer;
        }
        .symnor-home em {
          font-weight: 400;
        }
        .symnor-home a:focus-visible,
        .symnor-home button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 6px;
        }

        .symnor-eyebrow {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.5;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .symnor-hero {
          display: grid;
          grid-template-columns: 1.06fr 1fr;
          min-height: calc(100svh - 83px);
          background: var(--symnor-ink);
          color: var(--symnor-ivory);
        }

        .symnor-hero-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          padding: 72px clamp(28px, 6vw, 100px) 40px;
        }

        .symnor-origin {
          color: #c8c3b9;
        }
        .symnor-home .symnor-hero h1 {
          margin-top: 38px;
          font-size: clamp(68px, 7.8vw, 124px);
          font-weight: 400;
          line-height: .91;
          letter-spacing: -.045em;
        }

        .symnor-hero h1 em {
          color: var(--symnor-gold);
        }
        .symnor-home .symnor-introduction {
          max-width: 410px;
          margin-top: 35px;
          font-size: 16px;
          line-height: 1.85;
          color: #c8c3b9;
        }

        .symnor-hero-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 28px;
          margin-top: 40px;
        }

        .symnor-home .symnor-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          padding: 16px 24px;
          border: 1px solid var(--symnor-ivory);
          background: var(--symnor-ivory);
          color: var(--symnor-ink);
          font-size: 14px;
          line-height: 1.5;
          transition: background .25s, color .25s;
        }

        .symnor-home .symnor-button:hover {
          background: transparent;
          color: var(--symnor-ivory);
        }

        .symnor-text-link {
          display: inline-block;
          width: fit-content;
          padding: 7px 0;
          border-bottom: 1px solid currentColor;
          font-size: 14px;
          line-height: 1.6;
          transition: opacity .25s;
        }

        .symnor-text-link:hover {
          opacity: .7;
        }
        .symnor-home .symnor-hero-release {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 24px;
          width: 100%;
          margin-top: 72px;
          padding-top: 20px;
          border-top: 1px solid #ffffff26;
          color: #c8c3b9;
          font-size: 14px;
          line-height: 1.6;
        }

        .symnor-hero-release span {
          margin-left: auto;
        }
        .symnor-symbol-panel {
          position: relative;
          display: grid;
          min-width: 0;
          place-items: center;
          border-left: 1px solid #ffffff1f;
          background: radial-gradient(ellipse at 50% 42%, #284044 0%, #172326 42%, #141819 80%);
          isolation: isolate;
        }

        .symnor-light-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 1px;
          background: linear-gradient(transparent, #e3c7763b, transparent);
          z-index: -1;
        }

        .symnor-symbol-button {
          display: grid;
          width: 88%;
          max-width: 660px;
          aspect-ratio: 1;
          place-items: center;
          border: 0;
          background: transparent;
          color: var(--symnor-ivory);
          padding: 8%;
        }

        .symnor-symbol-button svg {
          width: 100%;
          height: auto;
          overflow: visible;
          filter: drop-shadow(0 0 35px #e3c77616);
          transition: transform 1.1s cubic-bezier(.22, 1, .36, 1), color .4s;
        }

        .symnor-symbol-button:hover {
          color: var(--symnor-gold);
        }
        .symnor-symbol-button.is-turned svg {
          transform: rotate(-90deg);
        }
        .symnor-symbol-caption {
          position: absolute;
          right: 32px;
          bottom: 36px;
          left: 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 14px;
          line-height: 1.6;
          color: #c8c3b9;
        }

        .symnor-turn-control {
          border: 0;
          border-bottom: 1px solid #c8c3b96b;
          padding: 4px 0;
          background: transparent;
          color: var(--symnor-ivory);
        }

        .symnor-collection {
          padding: 112px 4vw 72px;
        }
        .symnor-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 52px;
        }

        .symnor-home .symnor-section-heading h2 {
          margin-top: 16px;
          font-size: clamp(54px, 6.7vw, 104px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -.04em;
        }

        .symnor-collection-intro {
          max-width: 340px;
          padding-bottom: 6px;
          font-size: 16px;
          line-height: 1.8;
          color: #59564f;
        }

        .symnor-product-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 40px 18px;
        }

        .symnor-product {
          display: block;
          min-width: 0;
        }
        .symnor-product-image {
          position: relative;
          aspect-ratio: 10 / 13;
          overflow: hidden;
          background: #d7d3ca;
        }

        .symnor-product-image > svg {
          width: 100%;
          height: 100%;
          transition: transform .7s cubic-bezier(.22, 1, .36, 1);
        }

        .symnor-product-image > svg > text {
          display: none;
        }
        .symnor-product:hover .symnor-product-image > svg,
        .symnor-product:focus-visible .symnor-product-image > svg {
          transform: scale(1.04);
        }

        .symnor-product-action {
          position: absolute;
          right: 12px;
          bottom: 12px;
          left: 12px;
          padding: 12px;
          background: var(--symnor-ink);
          color: var(--symnor-ivory);
          text-align: center;
          font-size: 14px;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity .25s, transform .25s;
        }

        .symnor-product:hover .symnor-product-action,
        .symnor-product:focus-visible .symnor-product-action {
          opacity: 1;
          transform: translateY(0);
        }

        .symnor-product-info {
          padding-top: 16px;
        }
        .symnor-product-info h3 {
          font-size: 16px;
          line-height: 1.5;
          font-weight: 500;
        }
        .symnor-home .symnor-product-info p {
          margin-top: 5px;
          color: #59564f;
          font-size: 14px;
          line-height: 1.6;
        }

        .symnor-collection-bottom {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-top: 48px;
          padding-top: 24px;
          border-top: 1px solid #14141426;
          font-size: 14px;
          line-height: 1.7;
        }

        .symnor-collection-bottom p {
          color: #59564f;
        }
        .symnor-story {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8vw;
          padding: 112px 7vw;
          border-top: 1px solid #14141426;
        }

        .symnor-home .symnor-story h2 {
          margin-top: 28px;
          font-size: clamp(56px, 6.5vw, 96px);
          font-weight: 400;
          line-height: .98;
          letter-spacing: -.04em;
        }

        .symnor-story-copy {
          align-self: center;
          max-width: 510px;
        }
        .symnor-story-copy p {
          font-size: 17px;
          line-height: 1.9;
          color: #4b4943;
        }
        .symnor-story-copy p + p {
          margin-top: 24px;
        }
        .symnor-story-copy .symnor-text-link {
          margin-top: 30px;
        }
        .symnor-release {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 8vw;
          padding: 96px 7vw;
          background: var(--symnor-tide);
          color: var(--symnor-ivory);
        }

        .symnor-home .symnor-release h2 {
          margin-top: 24px;
          font-size: clamp(50px, 5.7vw, 88px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -.035em;
        }

        .symnor-release-date {
          font-size: 16px;
          line-height: 1.6;
        }
        .symnor-countdown {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 24px;
          border-top: 1px solid #f4f1ea40;
          border-bottom: 1px solid #f4f1ea40;
        }

        .symnor-time-unit {
          padding: 24px 4px;
          text-align: center;
        }
        .symnor-time-unit + .symnor-time-unit {
          border-left: 1px solid #f4f1ea26;
        }
        .symnor-time-value {
          display: block;
          font-size: clamp(36px, 4vw, 60px);
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .symnor-time-label {
          display: block;
          margin-top: 10px;
          font-size: 14px;
          line-height: 1.5;
          color: #dddcd4;
        }
        .symnor-release-details .symnor-text-link {
          margin-top: 28px;
        }
        .symnor-footer {
          padding: 72px 4vw 28px;
          background: var(--symnor-ink);
          color: var(--symnor-ivory);
        }
        .symnor-footer-logo {
          display: block;
          width: min(100%, 1200px);
          margin: 0 auto;
        }
        .symnor-footer-logo svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .symnor-footer-bottom {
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

        .symnor-footer nav {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }
        .symnor-footer nav a:hover {
          color: var(--symnor-ivory);
          text-decoration: underline;
          text-underline-offset: 5px;
        }

        @media (min-width: 1600px) {
          .symnor-hero-copy {
            padding-left: max(7vw, calc((100vw - 1440px) / 2));
          }
          .symnor-collection {
            padding-right: max(4vw, calc((100vw - 1440px) / 2));
            padding-left: max(4vw, calc((100vw - 1440px) / 2));
          }
        }

        @media (max-width: 1050px) {
          .symnor-hero-copy {
            padding-right: 28px;
            padding-left: 28px;
          }
          .symnor-hero-links {
            gap: 22px;
          }
          .symnor-symbol-caption {
            right: 24px;
            left: 24px;
          }
          .symnor-section-heading {
            align-items: flex-start;
          }
          .symnor-product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .symnor-story, .symnor-release {
            padding-right: 5vw;
            padding-left: 5vw;
            gap: 5vw;
          }
        }

        @media (max-width: 760px) {
          .symnor-hero {
            grid-template-columns: 1fr;
          }
          .symnor-hero-copy {
            padding: 64px 24px 32px;
          }
          .symnor-home .symnor-hero h1 {
            margin-top: 30px;
            font-size: clamp(72px, 15vw, 110px);
          }
          .symnor-home .symnor-hero-release {
            margin-top: 44px;
          }
          .symnor-symbol-panel {
            min-height: 430px;
            border-top: 1px solid #ffffff1f;
            border-left: 0;
          }
          .symnor-symbol-button {
            width: min(78%, 460px);
            margin-bottom: 45px;
          }
          .symnor-symbol-caption {
            bottom: 24px;
          }
          .symnor-home .symnor-hero h1 {
            font-size: clamp(64px, 10vw, 92px);
          }
          .symnor-collection {
            padding: 72px 24px 48px;
          }
          .symnor-section-heading {
            flex-direction: column;
            gap: 20px;
            margin-bottom: 32px;
          }
          .symnor-collection-intro {
            max-width: 460px;
          }
          .symnor-product-grid {
            gap: 28px 12px;
          }
          .symnor-product-info h3 {
            font-size: 15px;
          }
          .symnor-story, .symnor-release {
            grid-template-columns: 1fr;
            padding: 72px 24px;
            gap: 36px;
          }
          .symnor-story-copy {
            max-width: 100%;
          }
          .symnor-release-details {
            width: 100%;
            max-width: 540px;
          }
          .symnor-time-value {
            font-size: 48px;
          }
          .symnor-footer {
            padding: 56px 24px 28px;
          }
          .symnor-footer-bottom {
            margin-top: 40px;
          }
        }

        @media (max-width: 380px) {
          .symnor-home .symnor-hero h1 {
            font-size: 58px;
          }
          .symnor-hero-copy, .symnor-collection, .symnor-story, .symnor-release, .symnor-footer {
            padding-right: 18px;
            padding-left: 18px;
          }
          .symnor-desktop-break {
            display: none;
          }
          .symnor-hero-release span {
            margin-left: 0;
          }
          .symnor-symbol-caption {
            right: 18px;
            left: 18px;
          }
          .symnor-time-value {
            font-size: 40px;
          }
        }

        @media (hover: none) {
          .symnor-product-action {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .symnor-home *, .symnor-home *::before, .symnor-home *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}



