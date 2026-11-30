"use client";

import { useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { COLLECTION, GarmentDrawing, type CollectionPiece } from "../shop/first-wing";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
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


export default function AboutPage() {
  const [quarterTurn, setQuarterTurn] = useState(false);
  const [activePiece, setActivePiece] = useState<CollectionPiece>(COLLECTION[0]);

  return (
    <div className={`symnor-story-page ${bodyFont.className}`}>
      <section className="symnor-story-hero" aria-labelledby="symnor-story-heading">
        <div className="symnor-story-hero-copy">
          <p className="symnor-story-label">The story of SYMNOR</p>
          <h1 id="symnor-story-heading" className={displayFont.className}>
            A rhythm
            <br />
            <em>of our own.</em>
          </h1>
          <p className="symnor-story-lead">
            A name drawn from symphony and light. A signature drawn by hand.
            A house taking shape between Tangier and Amsterdam.
          </p>
          <a href="#symnor-name" className="symnor-story-link">Discover the name</a>
        </div>
        <div className="symnor-origin-quote">
          <blockquote>
            <p className={displayFont.className}>
              A symphony<br /><em>to light my way.</em>
            </p>
          </blockquote>
          <span>Tangier / Amsterdam</span>
        </div>
      </section>

      <section id="symnor-name" className="symnor-name-section" aria-labelledby="symnor-name-heading">
        <div className="symnor-story-section-head">
          <p className="symnor-story-label">The name</p>
          <h2 id="symnor-name-heading" className={displayFont.className}>
            Where rhythm<br /><em>meets light.</em>
          </h2>
        </div>
        <div className="symnor-name-body">
          <p>
            SYMNOR brings together the beginning of symphony and nour, the Arabic
            word for light. One gives the name its rhythm. The other gives it
            direction.
          </p>
          <p>
            It carries a personal intention, to build something of your own and
            let that work illuminate the path ahead.
          </p>
          <dl className="symnor-name-parts">
            <div>
              <dt className={displayFont.className}>SYM</dt>
              <dd>Symphony</dd>
            </div>
            <div>
              <dt className={displayFont.className}>NOR</dt>
              <dd>Nour · Light</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="symnor-signature-section" aria-labelledby="symnor-signature-heading">
        <figure className="symnor-signature-study">
          <button
            type="button"
            className={`symnor-story-symbol ${quarterTurn ? "is-turned" : ""}`}
            aria-label="Turn the SYMNOR star a quarter turn"
            aria-pressed={quarterTurn}
            aria-describedby="symnor-signature-description"
            onClick={() => setQuarterTurn((current) => !current)}
          >
            <SymnorSymbol />
          </button>
          <figcaption>
            <span>From the original hand-drawn star</span>
            <button
              type="button"
              className="symnor-story-link"
              aria-pressed={quarterTurn}
              onClick={() => setQuarterTurn((current) => !current)}
            >
              {quarterTurn ? "Return to the original" : "Change perspective"}
            </button>
          </figcaption>
        </figure>
        <div className="symnor-signature-copy">
          <p className="symnor-story-label">The signature</p>
          <h2 id="symnor-signature-heading" className={displayFont.className}>
            Look once.<br /><em>Look again.</em>
          </h2>
          <p id="symnor-signature-description">
            The signature began as a pencil drawing. A four-point star holds a
            curved line at its centre. Change the angle and an S or an N begins
            to emerge.
          </p>
          <p>
            The star carries the light. The inner line carries the rhythm.
            Together, they give SYMNOR its signature.
          </p>
        </div>
      </section>

      <section className="symnor-roots-section" aria-labelledby="symnor-roots-heading">
        <div>
          <p className="symnor-story-label">The starting point</p>
          <h2 id="symnor-roots-heading" className={displayFont.className}>
            Tangier.<br /><em>Amsterdam.</em>
          </h2>
        </div>
        <div className="symnor-roots-copy">
          <p>
            Tangier is part of the founder’s personal roots. Amsterdam is where
            the project is being developed. Both belong to the story of SYMNOR.
          </p>
          <p>
            That connection gives the house its starting point. Its expression
            takes shape in clothing, through silhouette, texture and details
            discovered as a piece moves.
          </p>
          <p className="symnor-roots-signoff">A personal beginning. An evolving point of view.</p>
        </div>
      </section>

      <section className="symnor-story-collection" aria-labelledby="symnor-archive-heading">
        <div className="symnor-story-collection-head">
          <div>
            <p className="symnor-story-label">The debut collection</p>
            <h2 id="symnor-archive-heading" className={displayFont.className}>
              The First <em>Wing.</em>
            </h2>
          </div>
          <p>
            Two zip hoodies, two tees, two trousers, a chain and a cap.
            Eight pieces forming the first chapter.
          </p>
        </div>

        <div className="symnor-archive">
          <div className="symnor-archive-list" role="group" aria-label="Choose a collection study">
            {COLLECTION.map((piece) => (
              <button
                type="button"
                key={piece.slug}
                aria-pressed={activePiece.slug === piece.slug}
                aria-controls="symnor-active-study"
                className={activePiece.slug === piece.slug ? "is-active" : ""}
                onClick={() => setActivePiece(piece)}
              >
                <span>{piece.name}</span>
                <span className="symnor-archive-type">{piece.type}</span>
              </button>
            ))}
          </div>

          <article id="symnor-active-study" className="symnor-active-study" aria-labelledby="symnor-active-piece-name">
            <div className="symnor-archive-drawing">
              <GarmentDrawing piece={activePiece} />
            </div>
            <div className="symnor-archive-copy">
              <p className="symnor-story-label">Collection study · {activePiece.color}</p>
              <h3 id="symnor-active-piece-name" className={displayFont.className}>{activePiece.name}</h3>
              <p>{activePiece.story}</p>
              <Link href={`/shop/${activePiece.slug}`} className="symnor-story-link">
                Explore {activePiece.name}
              </Link>
            </div>
          </article>
        </div>
        <p className="symnor-archive-note">Design studies for the first collection, planned for 31 December 2027.</p>
      </section>

      <section className="symnor-principles" aria-labelledby="symnor-principles-heading">
        <p className="symnor-story-label">The approach</p>
        <h2 id="symnor-principles-heading" className={displayFont.className}>What guides <em>the work.</em></h2>
        <div className="symnor-principle-grid">
          <article>
            <h3 className={displayFont.className}>Restraint.</h3>
            <p>Silence is luxury. Give form, material and proportion the space to speak.</p>
          </article>
          <article>
            <h3 className={displayFont.className}>Identity.</h3>
            <p>For the unmatched. Make room for a personal direction and the conviction to follow it.</p>
          </article>
          <article>
            <h3 className={displayFont.className}>Movement.</h3>
            <p>Let a curved seam, a fold or a small signature reveal itself as the garment moves.</p>
          </article>
        </div>
      </section>

      <section className="symnor-story-ending" aria-labelledby="symnor-ending-heading">
        <p className="symnor-story-label">The First Wing · 31 December 2027</p>
        <h2 id="symnor-ending-heading" className={displayFont.className}>
          The story<br /><em>takes form.</em>
        </h2>
        <div className="symnor-ending-links">
          <Link href="/shop" className="symnor-story-button">Explore the collection</Link>
          <Link href="/contact" className="symnor-story-link">Contact the house</Link>
        </div>
      </section>

      <footer className="symnor-story-footer">
        <Link href="/" className="symnor-story-footer-logo" aria-label="SYMNOR home">
          <SymnorWordmark />
        </Link>
        <div className="symnor-story-footer-bottom">
          <span>Tangier / Amsterdam</span>
          <nav aria-label="Footer">
            <Link href="/shop">Collection</Link>
            <Link href="/about" aria-current="page">Story</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <span>© {new Date().getFullYear()} SYMNOR</span>
        </div>
      </footer>

      <style>{`
        .symnor-story-page {
          --story-ink: #141414;
          --story-ivory: #f4f1ea;
          --story-tide: #213b40;
          --story-gold: #e3c776;
          padding-top: 83px;
          background: var(--story-ivory);
          color: var(--story-ink);
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
        }
        .symnor-story-page * {
          box-sizing: border-box;
        }
        .symnor-story-page h1,
        .symnor-story-page h2,
        .symnor-story-page h3,
        .symnor-story-page p,
        .symnor-story-page figure,
        .symnor-story-page blockquote {
          margin: 0;
        }
        .symnor-story-page a {
          color: inherit;
          text-decoration: none;
        }
        .symnor-story-page button {
          font: inherit;
          cursor: pointer;
        }
        .symnor-story-page em {
          font-weight: 400;
        }
        .symnor-story-page a:focus-visible,
        .symnor-story-page button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 6px;
        }
        .symnor-story-page h2 {
          font-size: clamp(54px, 6.3vw, 96px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -.035em;
        }
        .symnor-story-label {
          font-size: 14px;
          line-height: 1.6;
          letter-spacing: .12em;
          text-transform: uppercase;
        }
        .symnor-story-link {
          display: inline-block;
          width: fit-content;
          padding: 7px 0;
          border: 0;
          border-bottom: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 14px;
          line-height: 1.6;
          transition: opacity .25s;
        }
        .symnor-story-link:hover {
          opacity: .7;
        }
        .symnor-story-hero {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          min-height: calc(90svh - 83px);
        }
        .symnor-story-hero-copy {
          align-self: center;
          padding: 88px 7vw;
        }
        .symnor-story-hero h1 {
          margin-top: 32px;
          font-size: clamp(76px, 8.5vw, 132px);
          font-weight: 400;
          line-height: .92;
          letter-spacing: -.045em;
        }
        .symnor-story-hero h1 em {
          color: var(--story-tide);
        }
        .symnor-story-lead {
          max-width: 430px;
          margin-top: 32px !important;
          font-size: 17px;
          line-height: 1.85;
          color: #59564f;
        }
        .symnor-story-hero-copy > .symnor-story-link {
          margin-top: 28px;
        }
        .symnor-origin-quote {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 64px;
          padding: 72px 40px;
          background: var(--story-tide);
          color: var(--story-ivory);
          text-align: center;
        }
        .symnor-origin-quote blockquote {
          max-width: 430px;
        }
        .symnor-origin-quote p {
          color: var(--story-gold);
          font-size: clamp(42px, 4.5vw, 72px);
          line-height: 1.2;
        }
        .symnor-origin-quote > span {
          font-size: 14px;
          letter-spacing: .08em;
          color: #dddcd4;
        }
        .symnor-name-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8vw;
          padding: 112px 7vw;
          scroll-margin-top: 106px;
        }
        .symnor-story-section-head h2 {
          margin-top: 28px;
        }
        .symnor-name-body {
          max-width: 540px;
          align-self: center;
        }
        .symnor-name-body > p {
          font-size: 17px;
          line-height: 1.9;
          color: #59564f;
        }
        .symnor-name-body > p + p {
          margin-top: 24px;
        }
        .symnor-name-parts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          margin: 36px 0 0;
          border-top: 1px solid #14141433;
        }
        .symnor-name-parts > div {
          padding: 20px 0 0;
        }
        .symnor-name-parts > div + div {
          padding-left: 28px;
          border-left: 1px solid #14141433;
        }
        .symnor-name-parts dt {
          font-size: 52px;
          line-height: 1.2;
        }
        .symnor-name-parts dd {
          margin: 8px 0 0;
          font-size: 14px;
          line-height: 1.7;
          color: #59564f;
        }
        .symnor-signature-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: var(--story-ink);
          color: var(--story-ivory);
        }
        .symnor-signature-study {
          position: relative;
          display: grid;
          place-items: center;
          min-width: 0;
          min-height: 620px;
          padding: 32px 32px 100px;
          background: radial-gradient(ellipse at 50% 42%, #284044, #172326 45%, #141819 80%);
        }
        .symnor-story-symbol {
          display: grid;
          place-items: center;
          width: 88%;
          max-width: 580px;
          aspect-ratio: 1;
          padding: 8%;
          border: 0;
          background: transparent;
          color: var(--story-ivory);
        }
        .symnor-story-symbol svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
          transition: transform 1.1s cubic-bezier(.22, 1, .36, 1), color .3s;
        }
        .symnor-story-symbol:hover {
          color: var(--story-gold);
        }
        .symnor-story-symbol.is-turned svg {
          transform: rotate(-90deg);
        }
        .symnor-signature-study figcaption {
          position: absolute;
          right: 32px;
          bottom: 30px;
          left: 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 14px;
          line-height: 1.7;
          color: #c8c3b9;
        }
        .symnor-signature-copy {
          align-self: center;
          padding: 88px 7vw;
        }
        .symnor-signature-copy h2 {
          margin-top: 24px;
          margin-bottom: 32px;
        }
        .symnor-signature-copy > p:not(.symnor-story-label) {
          font-size: 17px;
          line-height: 1.9;
          color: #c8c3b9;
        }
        .symnor-signature-copy > p + p {
          margin-top: 24px;
        }
        .symnor-roots-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8vw;
          padding: 112px 7vw;
        }
        .symnor-roots-section h2 {
          margin-top: 28px;
        }
        .symnor-roots-copy {
          align-self: center;
          max-width: 540px;
        }
        .symnor-roots-copy p {
          font-size: 17px;
          line-height: 1.9;
          color: #59564f;
        }
        .symnor-roots-copy p + p {
          margin-top: 24px;
        }
        .symnor-roots-signoff {
          padding-top: 24px;
          border-top: 1px solid #14141433;
          color: #213b40 !important;
        }
        .symnor-story-collection {
          padding: 96px 5vw;
          background: var(--story-ink);
          color: var(--story-ivory);
        }
        .symnor-story-collection-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 36px;
          margin-bottom: 44px;
        }
        .symnor-story-collection-head h2 {
          margin-top: 24px;
        }
        .symnor-story-collection-head > p {
          max-width: 360px;
          font-size: 16px;
          line-height: 1.9;
          color: #c8c3b9;
        }
        .symnor-archive {
          display: grid;
          grid-template-columns: minmax(230px, .7fr) minmax(0, 1.8fr);
          border: 1px solid #ffffff33;
        }
        .symnor-archive-list {
          display: flex;
          flex-direction: column;
          border-right: 1px solid #ffffff33;
        }
        .symnor-archive-list button {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          min-height: 66px;
          padding: 18px 24px;
          border: 0;
          border-bottom: 1px solid #ffffff26;
          background: transparent;
          color: #f4f1ea;
          text-align: left;
          line-height: 1.5;
          transition: background .25s, color .25s;
        }
        .symnor-archive-list button:last-child {
          border-bottom: 0;
        }
        .symnor-archive-list button:hover {
          background: #ffffff0d;
        }
        .symnor-archive-list button.is-active {
          background: #f4f1ea;
          color: #141414;
        }
        .symnor-archive-type {
          font-size: 14px;
          opacity: .75;
        }
        .symnor-archive-list button:focus-visible {
          outline-offset: -5px;
        }
        .symnor-active-study {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-width: 0;
          background: #f4f1ea;
          color: #141414;
        }
        .symnor-archive-drawing {
          min-width: 0;
          min-height: 430px;
          background: #d7d3ca;
        }
        .symnor-archive-drawing > svg {
          display: block;
          width: 100%;
          height: 100%;
        }
        .symnor-archive-drawing > svg > text {
          display: none;
        }
        .symnor-archive-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          min-width: 0;
          padding: 32px;
        }
        .symnor-archive-copy h3 {
          margin-top: 22px;
          margin-bottom: 22px;
          font-size: clamp(34px, 3.3vw, 48px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -.025em;
        }
        .symnor-archive-copy > p:not(.symnor-story-label) {
          font-size: 16px;
          line-height: 1.85;
          color: #59564f;
        }
        .symnor-archive-copy .symnor-story-label {
          font-size: 13px;
        }
        .symnor-archive-copy .symnor-story-link {
          margin-top: 28px;
        }
        .symnor-archive-note {
          margin-top: 24px !important;
          font-size: 14px;
          line-height: 1.7;
          color: #c8c3b9;
        }
        .symnor-principles {
          padding: 96px 7vw;
        }
        .symnor-principles h2 {
          margin-top: 24px;
          margin-bottom: 44px;
        }
        .symnor-principle-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-top: 1px solid #14141433;
        }
        .symnor-principle-grid article {
          padding: 36px 28px 0 0;
        }
        .symnor-principle-grid article + article {
          padding-left: 28px;
          border-left: 1px solid #14141433;
        }
        .symnor-principle-grid h3 {
          font-size: 38px;
          font-weight: 400;
          line-height: 1.2;
        }
        .symnor-principle-grid p {
          max-width: 340px;
          margin-top: 20px;
          font-size: 16px;
          line-height: 1.9;
          color: #59564f;
        }
        .symnor-story-ending {
          padding: 88px 24px;
          background: var(--story-tide);
          color: var(--story-ivory);
          text-align: center;
        }
        .symnor-story-ending h2 {
          margin-top: 28px;
          font-size: clamp(64px, 8vw, 120px);
          line-height: .95;
        }
        .symnor-ending-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 28px;
          margin-top: 40px;
        }
        .symnor-story-page .symnor-story-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          padding: 15px 24px;
          border: 1px solid #f4f1ea;
          background: #f4f1ea;
          color: #141414;
          font-size: 14px;
          line-height: 1.6;
          transition: background .25s, color .25s;
        }
        .symnor-story-page .symnor-story-button:hover {
          background: transparent;
          color: #f4f1ea;
        }
        .symnor-story-footer {
          padding: 72px 4vw 28px;
          background: var(--story-ink);
          color: var(--story-ivory);
        }
        .symnor-story-footer-logo {
          display: block;
          width: min(100%, 1200px);
          margin: 0 auto;
        }
        .symnor-story-footer-logo svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .symnor-story-footer-bottom {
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
        .symnor-story-footer nav {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }
        .symnor-story-footer nav a:hover {
          color: #f4f1ea;
          text-decoration: underline;
          text-underline-offset: 5px;
        }
        @media (max-width: 1150px) {
          .symnor-story-hero-copy {
            padding-right: 5vw;
            padding-left: 5vw;
          }
          .symnor-name-section, .symnor-roots-section {
            padding-right: 5vw;
            padding-left: 5vw;
            gap: 5vw;
          }
          .symnor-signature-copy {
            padding: 64px 5vw;
          }
          .symnor-archive {
            grid-template-columns: minmax(200px, .7fr) minmax(0, 1.5fr);
          }
          .symnor-archive-list button {
            padding: 18px;
          }
          .symnor-archive-type {
            display: none;
          }
          .symnor-archive-copy {
            padding: 24px;
          }
          .symnor-story-collection-head {
            align-items: flex-start;
          }
        }
        @media (max-width: 850px) {
          .symnor-story-hero {
            grid-template-columns: 1fr;
          }
          .symnor-story-hero-copy {
            padding: 64px 24px;
          }
          .symnor-story-hero h1 {
            font-size: clamp(72px, 12vw, 110px);
          }
          .symnor-origin-quote {
            padding: 56px 24px;
            gap: 32px;
          }
          .symnor-origin-quote p {
            font-size: 48px;
          }
          .symnor-name-section, .symnor-roots-section {
            grid-template-columns: 1fr;
            padding: 72px 24px;
            gap: 36px;
          }
          .symnor-name-body, .symnor-roots-copy {
            max-width: 100%;
          }
          .symnor-signature-section {
            grid-template-columns: 1fr;
          }
          .symnor-signature-copy {
            grid-row: 1;
            padding: 64px 24px 40px;
          }
          .symnor-signature-study {
            min-height: 450px;
            padding: 0 24px 88px;
          }
          .symnor-story-symbol {
            max-width: 420px;
          }
          .symnor-signature-study figcaption {
            right: 24px;
            left: 24px;
          }
          .symnor-story-collection {
            padding: 72px 24px;
          }
          .symnor-story-collection-head {
            flex-direction: column;
            gap: 24px;
          }
          .symnor-story-collection-head > p {
            max-width: 520px;
          }
          .symnor-archive {
            grid-template-columns: 1fr;
          }
          .symnor-archive-list {
            display: grid;
            grid-template-columns: 1fr 1fr;
            border-right: 0;
            border-bottom: 1px solid #ffffff33;
          }
          .symnor-archive-list button {
            font-size: 14px;
          }
          .symnor-archive-list button:nth-child(odd) {
            border-right: 1px solid #ffffff26;
          }
          .symnor-archive-list button:nth-last-child(-n+2) {
            border-bottom: 0;
          }
          .symnor-archive-drawing {
            min-height: 0;
            aspect-ratio: 10 / 13;
          }
          .symnor-principles {
            padding: 72px 24px;
          }
          .symnor-principle-grid {
            grid-template-columns: 1fr;
          }
          .symnor-principle-grid article {
            padding: 28px 0;
          }
          .symnor-principle-grid article + article {
            padding-left: 0;
            border-left: 0;
            border-top: 1px solid #14141433;
          }
          .symnor-principle-grid p {
            max-width: 100%;
          }
          .symnor-story-footer {
            padding: 56px 24px 28px;
          }
          .symnor-story-footer-bottom {
            margin-top: 40px;
          }
        }
        @media (max-width: 550px) {
          .symnor-story-page h2 {
            font-size: 54px;
          }
          .symnor-story-hero h1 {
            font-size: clamp(64px, 15vw, 78px);
          }
          .symnor-origin-quote p {
            font-size: 40px;
          }
          .symnor-active-study {
            grid-template-columns: 1fr;
          }
          .symnor-archive-drawing {
            max-height: 430px;
            aspect-ratio: auto;
          }
          .symnor-archive-drawing > svg {
            height: auto;
            max-height: 430px;
          }
          .symnor-archive-copy {
            padding: 28px 24px;
          }
          .symnor-story-ending h2 {
            font-size: 72px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .symnor-story-page *, .symnor-story-page *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}



