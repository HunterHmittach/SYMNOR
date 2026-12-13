"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";
import { useAuth } from "@/app/auth-provider";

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
        <p>Amsterdam</p>
        <nav aria-label="Footer"><Link href="/shop">Collection</Link><Link href="/about">Story</Link><Link href="/contact">Contact</Link></nav>
      </div>
      <Link href="/" aria-label="SYMNOR home" className="sa-wordmark"><SymnorWordmark /></Link>
      <p className="sa-copyright">© {new Date().getFullYear()} SYMNOR</p>
    </footer>
  );
}

type Purchased = { id: number; size: string | null; quantity: number };
type Receipt = { order_id: number; total_cents: number; purchased: Purchased[]; email_status: "sent" | "pending" | "review" };
type Status = "checking" | "sign-in" | "pending" | "incomplete" | "review" | "error" | "confirmed";
type View = { owner: string | null; status: Status; receipt: Receipt | null; message: string; bagNotice: string };
const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" });

function purchaseSignature(value: unknown) {
  if (!Array.isArray(value)) throw new Error("Invalid bag.");
  const counts = new Map<string, number>();
  for (const entry of value) {
    if (!entry || typeof entry !== "object") throw new Error("Invalid bag.");
    const row = entry as Record<string, unknown>;
    const id = typeof row.id === "number" || typeof row.id === "string" ? Number(row.id) : NaN;
    const quantity = typeof row.quantity === "number" || typeof row.quantity === "string" ? Number(row.quantity) : NaN;
    if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(quantity) || quantity <= 0 || (row.size != null && typeof row.size !== "string")) throw new Error("Invalid bag.");
    const key = JSON.stringify([id, typeof row.size === "string" ? row.size.trim() || null : null]);
    const count = (counts.get(key) || 0) + quantity;
    if (!Number.isSafeInteger(count)) throw new Error("Invalid bag.");
    counts.set(key, count);
  }
  return JSON.stringify([...counts.entries()].sort(([a], [b]) => a.localeCompare(b, "en")));
}

function cleanPurchasedBag(receipt: Receipt, sessionId: string) {
  try {
    const marker = `symnor-confirmed-bag:${sessionId}`;
    if (window.sessionStorage.getItem(marker) === "done") return "";
    const saved = window.localStorage.getItem("cart");
    const matches = saved === null || purchaseSignature(JSON.parse(saved)) === purchaseSignature(receipt.purchased);
    // Record cleanup before changing the bag so refresh cannot clear a new bag.
    window.sessionStorage.setItem(marker, "done");
    if (!matches) return "Your bag was kept because it changed after checkout.";
    if (saved !== null) {
      window.localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cart-updated"));
    }
    return "";
  } catch {
    return "Your saved bag could not be updated. You can review it from the bag page.";
  }
}

function readReceipt(value: unknown, orderId: number): Receipt {
  if (!value || typeof value !== "object") throw new Error("Invalid receipt.");
  const row = value as Record<string, unknown>;
  if (row.confirmed !== true || row.success !== true || Number(row.order_id) !== orderId
    || typeof row.total_cents !== "number" || !Number.isSafeInteger(row.total_cents) || row.total_cents <= 0
    || !Array.isArray(row.purchased) || !row.purchased.length) throw new Error("Invalid receipt.");
  purchaseSignature(row.purchased);
  return { order_id: orderId, total_cents: row.total_cents, purchased: row.purchased as Purchased[], email_status: row.email_status === "sent" ? "sent" : row.email_status === "review" ? "review" : "pending" };
}

export default function CheckoutSuccessPage() {
  const { user, loading: authLoading } = useAuth();
  const [view, setView] = useState<View>({ owner: null, status: "checking", receipt: null, message: "", bagNotice: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (authLoading) return;
    const owner = user?.id || null;
    const setStatus = (status: Status, message = "") => setView({ owner, status, receipt: null, message, bagNotice: "" });
    if (!user) { setStatus("sign-in"); return; }
    const params = new URLSearchParams(window.location.search);
    const orderText = params.get("order") || "";
    const sessionId = params.get("session_id") || "";
    const orderId = /^\d+$/.test(orderText) ? Number(orderText) : NaN;
    if (!Number.isSafeInteger(orderId) || orderId <= 0 || !/^cs_[A-Za-z0-9_]{1,240}$/.test(sessionId) || sessionId.includes("_secret_")) {
      setStatus("error", "The payment reference is missing or invalid. You can check your orders from your account.");
      return;
    }
    let active = true;
    const controller = new AbortController();
    setStatus("checking");
    async function confirm() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!active) return;
        if (error || !data.session?.access_token || data.session.user.id !== user!.id) { setStatus("sign-in"); return; }
        const response = await fetch("/api/checkout/confirm", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify({ orderId, sessionId }), signal: controller.signal });
        if (!active) return;
        const result: unknown = await response.json();
        if (!active) return;
        const code = result && typeof result === "object" ? (result as Record<string, unknown>).code : null;
        if (response.status === 401) { setStatus("sign-in"); return; }
        if (code === "PAYMENT_PENDING") { setStatus("pending"); return; }
        if (code === "PAYMENT_NOT_COMPLETED") { setStatus("incomplete"); return; }
        if (code === "PAYMENT_REVIEW") { setStatus("review"); return; }
        if (!response.ok) { setStatus("error", "We could not confirm this order yet. Please check its status before starting another payment."); return; }
        const receipt = readReceipt(result, orderId);
        const bagNotice = cleanPurchasedBag(receipt, sessionId);
        if (active) setView({ owner, status: "confirmed", receipt, message: "", bagNotice });
      } catch {
        if (active) setStatus("error", "We could not confirm this order yet. Check your connection and try again, or view your orders.");
      }
    }
    void confirm();
    return () => { active = false; controller.abort(); };
  }, [authLoading, user?.id, attempt]);

  const current = !authLoading && view.owner === (user?.id || null) ? view : { owner: null, status: "checking" as const, receipt: null, message: "", bagNotice: "" };
  const receipt = current.receipt;
  const retry = () => setAttempt((value) => value + 1);
  const title = current.status === "confirmed" ? "Your order is confirmed."
    : current.status === "pending" ? "Payment processing."
    : current.status === "incomplete" ? "Checkout not completed."
    : current.status === "sign-in" ? "Sign in to view your order."
    : current.status === "review" ? "Your order needs review."
    : current.status === "error" ? "A moment, please." : "Checking your payment.";

  return <div className={`sa-page ${bodyFont.className}`}>
    <main className="ss-main" aria-busy={current.status === "checking"}>
      <section className="ss-panel" aria-labelledby="confirmation-title">
        <div className="ss-symbol"><SymnorSymbol /></div>
        <p className="sa-kicker">SYMNOR · The First Wing</p>
        <h1 id="confirmation-title" className={`ss-title ${displayFont.className}`}>{title}</h1>
        {current.status === "checking" && <p role="status" className="ss-copy">We are verifying your payment and order details.</p>}
        {current.status === "confirmed" && receipt && <>
          <p role="status" className="ss-copy">Thank you for your order. Your payment has been confirmed.</p>
          <dl className="ss-receipt"><div><dt>Order</dt><dd>#{receipt.order_id}</dd></div><div><dt>Paid</dt><dd>{euro.format(receipt.total_cents / 100)}</dd></div></dl>
          <p className="ss-email-note">{receipt.email_status === "sent" ? "Your confirmation email has been sent." : receipt.email_status === "review" ? "Your payment is confirmed. Contact SYMNOR if you need a copy of the confirmation email." : "Your payment is confirmed. The confirmation email is still pending."}</p>
          {current.bagNotice && <p role="status" className="ss-email-note">{current.bagNotice}</p>}
          <div className="ss-actions"><Link className="sa-button" href={`/account/orders/${receipt.order_id}`}>View your order</Link><Link className="sa-link" href="/shop">Continue exploring</Link></div>
          {receipt.email_status === "pending" && <button type="button" className="sa-link ss-text-button" onClick={retry}>Retry email confirmation</button>}
        </>}
        {current.status === "sign-in" && <><p className="ss-copy">Please sign in to the account used at checkout. After signing in, return to this page to verify your payment.</p><div className="ss-actions"><Link className="sa-button" href="/login">Sign in</Link><Link className="sa-link" href="/account/orders">View your orders</Link></div></>}
        {current.status === "pending" && <><p role="status" className="ss-copy">Your payment has not been confirmed yet. You can check its status again here.</p><div className="ss-actions"><button className="sa-button" type="button" onClick={retry}>Check payment status</button><Link className="sa-link" href="/account/orders">View your orders</Link></div></>}
        {current.status === "incomplete" && <><p role="status" className="ss-copy">This checkout session expired without a confirmed payment. Return to your bag to review your selection.</p><div className="ss-actions"><Link className="sa-button" href="/cart">Return to your bag</Link><Link className="sa-link" href="/account/orders">View your orders</Link></div></>}
        {current.status === "review" && <><p role="alert" className="ss-copy">We need to review the payment or order details. Please contact SYMNOR before starting another payment.</p><div className="ss-actions"><Link className="sa-button" href="/contact">Contact SYMNOR</Link><Link className="sa-link" href="/account/orders">View your orders</Link></div></>}
        {current.status === "error" && <><p role="alert" className="ss-copy">{current.message}</p><div className="ss-actions"><button className="sa-button" type="button" onClick={retry}>Try again</button><Link className="sa-link" href="/account/orders">View your orders</Link></div></>}
      </section>
      <p className="ss-help">A question about your order? <Link href="/contact" className="sa-link">Contact SYMNOR</Link></p>
    </main>
    <AccountFooter />
    <style>{`
        .sa-page { background: #f3eee4; color: #170f0b; min-height: 100vh; padding-top: 83px; font-size: 16px; line-height: 1.65; }
        .sa-page *, .sa-page *::before, .sa-page *::after { box-sizing: border-box; }
        .sa-page h1, .sa-page h2, .sa-page p { margin: 0; }
        .sa-page a { color: inherit; text-decoration: none; }
        .sa-page button, .sa-page input { font: inherit; }
        .sa-page button { cursor: pointer; }
        .sa-page button:disabled { cursor: wait; opacity: .55; }
        .sa-page :focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
        .sa-kicker { font-size: 12px; text-transform: uppercase; letter-spacing: .16em; }
        .sa-title { font-weight: 400; font-size: clamp(64px, 8vw, 116px); line-height: .96; letter-spacing: -.04em; }
        .sa-title em { color: #e4bb83; font-weight: 400; }
        .sa-text { color: #6b675f; max-width: 35em; }
        .sa-link { display: inline-block; border-bottom: 1px solid currentColor; padding: 4px 0; }
        .sa-link:hover { opacity: .65; }
        .sa-button { display: inline-flex; min-height: 54px; align-items: center; justify-content: center; border: 1px solid #170f0b; border-radius: 0; padding: 14px 24px; background: #170f0b; color: #f3eee4; font-size: 14px; }
        .sa-button:hover { background: linear-gradient(90deg, #130e0aee, #170e09a8), url("/threshold.webp") center 65% / cover; }
        .sa-page a.sa-button { color: #f3eee4; }
        .sa-alert { border-left: 2px solid #8a2727; background: #8a272708; padding: 14px 18px; color: #842727; font-size: 14px; }
        .sa-footer { padding: 44px clamp(20px, 5vw, 80px) 24px; background: #170f0b; color: #f3eee4; }
        .sa-footer-top { display: flex; justify-content: space-between; gap: 24px; font-size: 13px; }
        .sa-footer nav { display: flex; gap: 26px; flex-wrap: wrap; }
        .sa-footer a:hover { color: #e4bb83; }
        .sa-wordmark { display: block; margin: 58px 0 30px; }
        .sa-wordmark svg { display: block; width: 100%; height: auto; }
        .sa-copyright { border-top: 1px solid #f3eee426; padding-top: 18px; font-size: 12px; color: #f3eee499; }
        @media (max-width: 600px) { .sa-footer-top { flex-direction: column; } .sa-wordmark { margin-top: 38px; } }
        @media (prefers-reduced-motion: reduce) { .sa-page *, .sa-page *::before, .sa-page *::after { transition: none !important; animation: none !important; } }


      .ss-main { padding: 64px clamp(24px, 6vw, 96px); }
      .ss-panel { border: 1px solid #170f0b26; padding: clamp(32px, 5vw, 72px); max-width: 1000px; margin: 0 auto; text-align: center; display: flex; flex-direction: column; align-items: center; }
      .ss-symbol { width: 140px; max-width: 50%; color: #213b40; margin-bottom: 38px; }
      .ss-symbol svg { width: 100%; height: auto; display: block; }
      .ss-title { font-size: clamp(48px, 6.5vw, 88px); line-height: .98; font-weight: 400; letter-spacing: -.035em; max-width: 760px; margin: 28px 0 !important; }
      .ss-copy { color: #6b675f; max-width: 560px; }
      .ss-receipt { display: flex; justify-content: center; gap: 70px; margin: 34px 0; padding: 24px 0; width: 100%; border-block: 1px solid #170f0b26; }
      .ss-receipt dt { font-size: 13px; color: #6b675f; }
      .ss-receipt dd { margin: 8px 0 0; font-size: 24px; font-variant-numeric: tabular-nums; }
      .ss-email-note { font-size: 14px; color: #6b675f; max-width: 550px; margin-bottom: 14px !important; }
      .ss-actions { display: flex; gap: 28px; align-items: center; justify-content: center; flex-wrap: wrap; margin-top: 32px; font-size: 14px; }
      .ss-text-button { background: transparent; border: 0; border-bottom: 1px solid currentColor; border-radius: 0; padding: 4px 0; margin-top: 28px; color: #6b675f; font-size: 13px !important; }
      .ss-help { text-align: center; font-size: 14px; color: #6b675f; margin: 34px auto 0 !important; }
      .ss-help a { margin-left: 10px; color: #170f0b; }
      @media (max-width: 600px) { .ss-main { padding: 32px 20px 48px; } .ss-panel { padding: 32px 20px; } .ss-symbol { width: 100px; margin-bottom: 28px; } .ss-receipt { gap: 44px; } .ss-actions { flex-direction: column; gap: 18px; } }
    `}</style>
  </div>;
}
