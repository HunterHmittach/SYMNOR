"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SUPPORT_EMAIL } from "@/lib/symnor-email";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const bodyFont = DM_Sans({ subsets: ["latin"], display: "swap" });
const CONTACT_EMAIL = SUPPORT_EMAIL;
const TOPICS = [
  { value: "General", title: "General enquiries", description: "Questions about SYMNOR and The First Wing." },
  { value: "Orders", title: "Orders & care", description: "Help with an order, delivery, return or garment care." },
  { value: "Press & partnerships", title: "Press & partnerships", description: "Editorial requests and creative collaborations." },
] as const;
type ContactTopic = (typeof TOPICS)[number]["value"];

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


export default function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState<ContactTopic>("General");
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent">("idle");
  const [requestError, setRequestError] = useState("");
  const formSectionRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef(false);
  const requestRef = useRef<{ payload: string; key: string } | null>(null);

  function chooseTopic(topic: ContactTopic) {
    if (pendingRef.current) return;
    setSelectedTopic(topic);
    setSubmitState("idle");
    setRequestError("");
    window.requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      formSectionRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      messageRef.current?.focus({ preventScroll: true });
    });
  }

  function startAnotherMessage() {
    requestRef.current = null;
    setSubmitState("idle");
    setRequestError("");
    window.requestAnimationFrame(() => nameRef.current?.focus());
  }

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const message = String(values.get("message") || "").trim();
    if (!name || !email || !message) {
      setRequestError("Please complete your name, email address and message.");
      return;
    }

    const payload = JSON.stringify({ name, email, topic: selectedTopic, message });
    if (requestRef.current?.payload !== payload) {
      requestRef.current = { payload, key: `symnor-contact-${crypto.randomUUID()}` };
    }

    pendingRef.current = true;
    setSubmitState("sending");
    setRequestError("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": requestRef.current.key,
        },
        body: payload,
        signal: controller.signal,
      });
      const result: { success?: boolean; error?: string } | null = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setRequestError(typeof result?.error === "string"
          ? result.error
          : "We could not confirm your submission. Please try again.");
        setSubmitState("idle");
        return;
      }
      setSubmitState("sent");
      requestRef.current = null;
      window.requestAnimationFrame(() => successRef.current?.focus({ preventScroll: true }));
    } catch {
      setRequestError("We could not confirm your submission. Please try again.");
      setSubmitState("idle");
    } finally {
      window.clearTimeout(timeout);
      pendingRef.current = false;
    }
  }

  return (
    <div className={`symnor-contact-page ${bodyFont.className}`}>
      <section className="symnor-contact-layout" aria-labelledby="symnor-contact-title">
        <div className="symnor-contact-introduction">
          <p className="symnor-contact-label">Contact SYMNOR</p>
          <h1 id="symnor-contact-title" className={displayFont.className}>Let’s<br /><em>begin.</em></h1>
          <p className="symnor-contact-lead">For questions about the house, The First Wing or a collaboration, write to us below.</p>

          <div className="symnor-contact-topics" role="group" aria-label="Choose a topic">
            {TOPICS.map((topic) => (
              <button
                type="button"
                key={topic.value}
                aria-pressed={selectedTopic === topic.value}
                aria-controls="symnor-contact-form-section"
                disabled={submitState === "sending"}
                onClick={() => chooseTopic(topic.value)}
              >
                <span>{topic.title}</span>
                <span>{topic.description}</span>
              </button>
            ))}
          </div>
          <div className="symnor-contact-direct">
            <span>Direct correspondence</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>

        <div id="symnor-contact-form-section" ref={formSectionRef} className="symnor-contact-form-section">
          {submitState === "sent" ? (
            <div ref={successRef} tabIndex={-1} className="symnor-contact-success" role="status">
              <p className="symnor-contact-label">Thank you</p>
              <h2 className={displayFont.className}>Message<br /><em>submitted.</em></h2>
              <p>Your message has been submitted to SYMNOR. We’ll reply to the email address you provided.</p>
              <button type="button" className="symnor-contact-submit" onClick={startAnotherMessage}>Send another message</button>
              <Link href="/shop" className="symnor-contact-text-link">Explore The First Wing</Link>
            </div>
          ) : (
            <>
              <p className="symnor-contact-label">Write to the house</p>
              <h2 id="symnor-contact-form-title" className={displayFont.className}>Your <em>message.</em></h2>
              <form onSubmit={submitMessage} aria-labelledby="symnor-contact-form-title" aria-busy={submitState === "sending"}>
                <fieldset disabled={submitState === "sending"} className="symnor-contact-fields">
                  <div className="symnor-contact-field-row">
                    <label htmlFor="symnor-contact-name">
                      <span>Name</span>
                      <input ref={nameRef} id="symnor-contact-name" name="name" autoComplete="name" required maxLength={80} />
                    </label>
                    <label htmlFor="symnor-contact-email">
                      <span>Email address</span>
                      <input id="symnor-contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
                    </label>
                  </div>
                  <label htmlFor="symnor-contact-topic">
                    <span>Topic</span>
                    <select id="symnor-contact-topic" name="topic" value={selectedTopic} onChange={(event) => setSelectedTopic(event.target.value as ContactTopic)}>
                      {TOPICS.map((topic) => <option key={topic.value} value={topic.value}>{topic.title}</option>)}
                    </select>
                  </label>
                  <label htmlFor="symnor-contact-message">
                    <span>Message</span>
                    <textarea ref={messageRef} id="symnor-contact-message" name="message" required rows={6} maxLength={5000} aria-describedby="symnor-contact-message-limit" />
                  </label>
                  <p id="symnor-contact-message-limit" className="symnor-contact-field-help">Up to 5,000 characters.</p>
                  {requestError && <p className="symnor-contact-error" role="alert">{requestError}</p>}
                  <button type="submit" className="symnor-contact-submit">{submitState === "sending" ? "Sending…" : "Send message"}</button>
                </fieldset>
              </form>
              <p className="symnor-contact-form-note">You can also write directly to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
            </>
          )}
        </div>
      </section>

      <footer className="symnor-contact-footer">
        <Link href="/" className="symnor-contact-footer-logo" aria-label="SYMNOR home"><SymnorWordmark /></Link>
        <div className="symnor-contact-footer-row">
          <span>Tangier / Amsterdam</span>
          <nav aria-label="Footer">
            <Link href="/shop">Collection</Link>
            <Link href="/about">Story</Link>
            <Link href="/contact" aria-current="page">Contact</Link>
          </nav>
          <span>© {new Date().getFullYear()} SYMNOR</span>
        </div>
      </footer>

      <style>{`
        .symnor-contact-page {
          --contact-ink: #141414;
          --contact-ivory: #f4f1ea;
          --contact-tide: #213b40;
          padding-top: 83px;
          background: var(--contact-ivory);
          color: var(--contact-ink);
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
        }
        .symnor-contact-page * {
          box-sizing: border-box;
        }
        .symnor-contact-page h1,
        .symnor-contact-page h2,
        .symnor-contact-page p {
          margin: 0;
        }
        .symnor-contact-page a {
          color: inherit;
          text-decoration: none;
        }
        .symnor-contact-page button {
          font: inherit;
          cursor: pointer;
        }
        .symnor-contact-page em {
          font-weight: 400;
        }
        .symnor-contact-page a:focus-visible,
        .symnor-contact-page button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 5px;
        }
        .symnor-contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          min-height: calc(100svh - 83px);
        }
        .symnor-contact-label {
          font-size: 14px;
          line-height: 1.6;
          letter-spacing: .1em;
          text-transform: uppercase;
        }
        .symnor-contact-introduction {
          padding: 64px 5vw;
          background: var(--contact-tide);
          color: var(--contact-ivory);
        }
        .symnor-contact-introduction h1 {
          margin-top: 28px;
          font-size: clamp(76px, 8vw, 120px);
          font-weight: 400;
          line-height: .9;
          letter-spacing: -.04em;
        }
        .symnor-contact-introduction h1 em {
          color: #e3c776;
        }
        .symnor-contact-lead {
          max-width: 430px;
          margin-top: 30px !important;
          font-size: 17px;
          line-height: 1.85;
          color: #dddcd4;
        }
        .symnor-contact-topics {
          display: grid;
          margin-top: 36px;
          border-top: 1px solid #f4f1ea40;
        }
        .symnor-contact-topics button {
          display: grid;
          gap: 6px;
          padding: 18px 16px;
          border: 0;
          border-bottom: 1px solid #f4f1ea40;
          border-left: 2px solid transparent;
          background: transparent;
          color: #f4f1ea;
          text-align: left;
          transition: background .25s, border-color .25s;
        }
        .symnor-contact-topics button[aria-pressed="true"] {
          border-left-color: #e3c776;
          background: #f4f1ea0d;
        }
        .symnor-contact-topics button:hover {
          background: #f4f1ea14;
        }
        .symnor-contact-topics button > span:first-child {
          font-size: 16px;
          line-height: 1.5;
        }
        .symnor-contact-topics button > span + span {
          color: #dddcd4;
          font-size: 14px;
          line-height: 1.7;
        }
        .symnor-contact-topics button:disabled {
          cursor: wait;
          opacity: .6;
        }
        .symnor-contact-direct {
          display: grid;
          gap: 10px;
          margin-top: 32px;
          font-size: 14px;
          line-height: 1.7;
        }
        .symnor-contact-direct > span {
          color: #dddcd4;
        }
        .symnor-contact-direct a {
          width: fit-content;
          border-bottom: 1px solid #f4f1ea80;
          overflow-wrap: anywhere;
        }
        .symnor-contact-form-section {
          align-self: center;
          padding: 64px 5vw;
          scroll-margin-top: 108px;
        }
        .symnor-contact-form-section h2 {
          margin-top: 24px;
          margin-bottom: 36px;
          font-size: clamp(48px, 5vw, 72px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -.035em;
        }
        .symnor-contact-fields {
          display: grid;
          min-width: 0;
          margin: 0;
          padding: 0;
          border: 0;
          gap: 24px;
        }
        .symnor-contact-field-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .symnor-contact-fields label {
          display: grid;
          min-width: 0;
          gap: 10px;
        }
        .symnor-contact-fields label > span {
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-contact-fields input,
        .symnor-contact-fields select,
        .symnor-contact-fields textarea {
          width: 100%;
          min-width: 0;
          min-height: 48px;
          padding: 12px;
          border: 1px solid #14141455;
          border-radius: 0;
          background: transparent;
          color: #141414;
          font: inherit;
          font-size: 16px;
          line-height: 1.6;
        }
        .symnor-contact-fields textarea {
          min-height: 170px;
          resize: vertical;
        }
        .symnor-contact-fields select {
          appearance: none;
          cursor: pointer;
          padding-right: 42px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='m4 6 4 4 4-4' fill='none' stroke='%23141414' stroke-width='1.5'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
        }
        .symnor-contact-fields input:focus-visible,
        .symnor-contact-fields select:focus-visible,
        .symnor-contact-fields textarea:focus-visible {
          outline: 2px solid #213b40;
          outline-offset: 2px;
        }
        .symnor-contact-field-help {
          margin-top: -12px !important;
          font-size: 14px;
          line-height: 1.6;
          color: #59564f;
        }
        .symnor-contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 54px;
          padding: 15px 24px;
          border: 1px solid #141414;
          background: #141414;
          color: #f4f1ea;
          font-size: 16px;
          line-height: 1.5;
          transition: background .25s, border-color .25s;
        }
        .symnor-contact-submit:hover {
          background: #213b40;
          border-color: #213b40;
        }
        .symnor-contact-fields:disabled {
          opacity: .65;
        }
        .symnor-contact-fields:disabled .symnor-contact-submit {
          cursor: wait;
        }
        .symnor-contact-error {
          font-size: 14px;
          line-height: 1.8;
          color: #932d27;
        }
        .symnor-contact-form-note {
          margin-top: 20px !important;
          font-size: 14px;
          line-height: 1.8;
          color: #59564f;
        }
        .symnor-contact-form-note a {
          text-decoration: underline;
          text-underline-offset: 4px;
          overflow-wrap: anywhere;
        }
        .symnor-contact-success > p:not(.symnor-contact-label) {
          max-width: 480px;
          font-size: 17px;
          line-height: 1.85;
          color: #59564f;
        }
        .symnor-contact-success .symnor-contact-submit {
          margin-top: 32px;
        }
        .symnor-contact-text-link {
          display: block;
          width: fit-content;
          margin-top: 24px;
          padding-bottom: 6px;
          border-bottom: 1px solid currentColor;
          font-size: 14px;
          line-height: 1.6;
        }
        .symnor-contact-footer {
          padding: 72px 4vw 28px;
          background: #141414;
          color: #f4f1ea;
        }
        .symnor-contact-footer-logo {
          display: block;
          width: min(100%, 1200px);
          margin: 0 auto;
        }
        .symnor-contact-footer-logo svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .symnor-contact-footer-row {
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
        .symnor-contact-footer nav {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
        }
        .symnor-contact-footer nav a:hover {
          color: #f4f1ea;
          text-decoration: underline;
          text-underline-offset: 5px;
        }
        @media (max-width: 950px) {
          .symnor-contact-layout {
            grid-template-columns: 1fr;
          }
          .symnor-contact-introduction {
            padding: 56px 24px;
          }
          .symnor-contact-introduction h1 {
            font-size: 92px;
          }
          .symnor-contact-lead {
            max-width: 620px;
          }
          .symnor-contact-form-section {
            padding: 56px 24px;
          }
          .symnor-contact-form-section h2 {
            font-size: 64px;
          }
          .symnor-contact-footer {
            padding: 56px 24px 28px;
          }
          .symnor-contact-footer-row {
            margin-top: 40px;
          }
        }
        @media (max-width: 550px) {
          .symnor-contact-field-row {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .symnor-contact-form-section h2 {
            font-size: 56px;
          }
        }
        @media (max-width: 380px) {
          .symnor-contact-introduction, .symnor-contact-form-section, .symnor-contact-footer {
            padding-right: 18px;
            padding-left: 18px;
          }
          .symnor-contact-introduction h1 {
            font-size: 80px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .symnor-contact-page *, .symnor-contact-page *::after {
            transition: none !important;
            animation: none !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}




