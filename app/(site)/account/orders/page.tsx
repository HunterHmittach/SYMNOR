"use client";

import { useEffect, useState } from "react";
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
        <p>Amsterdam</p>
        <nav aria-label="Footer"><Link href="/shop">Collection</Link><Link href="/about">Story</Link><Link href="/contact">Contact</Link></nav>
      </div>
      <Link href="/" aria-label="SYMNOR home" className="sa-wordmark"><SymnorWordmark /></Link>
      <p className="sa-copyright">© {new Date().getFullYear()} SYMNOR</p>
    </footer>
  );
}

type Order = {
  id: number;
  email: string;
  user_id?: string | null;
  total: number | string | null;
  status: string | null;
  created_at: string;
  tracking_code?: string | null;
  shipping_carrier?: string | null;
};

const PAGE_SIZE = 12;
const ORDER_COLUMNS = "id, email, user_id, total, status, created_at, tracking_code, shipping_carrier";
const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" });
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Amsterdam" });

function filterValue(value: string) {
  // PostgREST OR filters use raw syntax. Quote and escape each value.
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function formatTotal(total: Order["total"]) {
  if (total === null || total === "" || (typeof total === "string" && !total.trim())) return "Unavailable";
  const amount = Number(total);
  return Number.isFinite(amount) ? euro.format(amount) : "Unavailable";
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : dateFormat.format(date);
}

function orderStatus(value: Order["status"]) {
  const status = value?.trim().toLowerCase() || "pending";
  const labels: Record<string, string> = {
    pending: "Pending payment", paid: "Paid", processing: "Processing",
    shipped: "Shipped", fulfilled: "Fulfilled", delivered: "Delivered",
    cancelled: "Cancelled", canceled: "Cancelled", refunded: "Refunded", failed: "Payment failed",
  };
  const tone = ["paid", "shipped", "fulfilled", "delivered"].includes(status) ? "positive"
    : ["cancelled", "canceled", "refunded", "failed"].includes(status) ? "muted" : "pending";
  return { label: labels[status] || "Status unavailable", tone };
}

function shippingSummary(order: Order) {
  const code = order.tracking_code?.trim();
  const carrier = order.shipping_carrier?.trim();
  if (code) return [carrier, code].filter(Boolean).join(" · ");
  if (carrier) return `${carrier} · Tracking unavailable`;
  const status = order.status?.trim().toLowerCase();
  if (["shipped", "fulfilled", "delivered"].includes(status || "")) return "Tracking unavailable";
  return "No tracking details yet";
}

export default function AccountOrdersPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error" | "redirecting">("loading");
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let departed = false;
    let ownerId: string | null = null;
    const controller = new AbortController();

    function redirectToLogin() {
      if (cancelled || departed) return;
      departed = true;
      controller.abort();
      setEmail("");
      setOrders([]);
      setTotalCount(null);
      setStatus("redirecting");
      router.replace("/login");
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || (ownerId && session?.user.id && session.user.id !== ownerId)) {
        redirectToLogin();
      }
    });

    async function loadOrders() {
      try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (cancelled || departed) return;
        if (authError) {
          if (authError.name === "AuthSessionMissingError" || authError.status === 401 || authError.status === 403) {
            redirectToLogin();
          } else {
            setStatus("error");
          }
          return;
        }
        const user = authData.user;
        if (!user) { redirectToLogin(); return; }
        ownerId = user.id;
        const userEmail = user.email || "";
        setEmail(userEmail);

        // Keep legacy email-linked orders visible. Database RLS must enforce ownership.
        const filters = [`user_id.eq.${filterValue(user.id)}`];
        if (userEmail) filters.push(`email.eq.${filterValue(userEmail)}`);
        const { data, error, count } = await supabase
          .from("orders")
          .select(ORDER_COLUMNS, { count: "exact" })
          .or(filters.join(","))
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1)
          .abortSignal(controller.signal);

        if (cancelled || departed) return;
        if (error) {
          setOrders([]);
          setTotalCount(null);
          setStatus("error");
          return;
        }
        // If orders were removed while paging, return to the first page.
        if (page > 0 && !data?.length) {
          setPage(0);
          return;
        }
        const uniqueOrders = Array.from(new Map(((data || []) as Order[]).map((order) => [order.id, order])).values());
        setOrders(uniqueOrders);
        setTotalCount(count);
        setStatus("ready");
      } catch {
        if (!cancelled && !departed) {
          setOrders([]);
          setTotalCount(null);
          setStatus("error");
        }
      }
    }

    void loadOrders();
    return () => {
      cancelled = true;
      controller.abort();
      listener.subscription.unsubscribe();
    };
  }, [router, page, attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((current) => current + 1);
  }

  function changePage(next: number) {
    if (status !== "ready" || next < 0 || next === page) return;
    setStatus("loading");
    setPage(next);
  }

  const hasNext = totalCount === null ? orders.length === PAGE_SIZE : (page + 1) * PAGE_SIZE < totalCount;

  return (
    <div className={`sa-page ${bodyFont.className}`}>
      <main>
        <section className="so-heading" aria-labelledby="orders-title">
          <Link className="sa-link so-back" href="/account">Back to account</Link>
          <div className="so-heading-row">
            <div><p className="sa-kicker">Your SYMNOR account</p><h1 id="orders-title" className={`sa-title ${displayFont.className}`}>Your orders.</h1><p className="sa-text">Order history, details and shipping information.</p></div>
            <Link href="/shop" className="sa-button">Explore Chapter 01</Link>
          </div>
          {email && <p className="so-email">Signed in as <span>{email}</span></p>}
        </section>

        <section className="so-content" aria-label="Order history" aria-busy={status === "loading"}>
          {status === "loading" || status === "redirecting" ? (
            <div className="so-state"><p role="status">{status === "redirecting" ? "Taking you to sign in…" : "Loading your orders…"}</p></div>
          ) : status === "error" ? (
            <div className="so-state">
              <h2 className={displayFont.className}>A moment, please.</h2>
              <p role="alert" className="sa-text">We could not load your orders. Please try again.</p>
              <button className="sa-button" type="button" onClick={retry}>Try again</button>
            </div>
          ) : orders.length === 0 ? (
            <div className="so-state so-empty">
              <div className="so-symbol"><SymnorSymbol /></div>
              <p className="sa-kicker">Your order history</p>
              <h2 className={displayFont.className}>Your first piece awaits.</h2>
              <p className="sa-text">You have no orders to view yet. When you place an order, its details will appear here.</p>
              <Link href="/shop" className="sa-button">Discover The First Wing</Link>
            </div>
          ) : (
            <>
              <p className="so-results" role="status">{page * PAGE_SIZE + 1}–{page * PAGE_SIZE + orders.length}{totalCount !== null ? ` of ${totalCount}` : ""} {totalCount === 1 ? "order" : "orders"}</p>
              <ul className="so-orders">
                {orders.map((order) => {
                  const badge = orderStatus(order.status);
                  const validDate = !Number.isNaN(new Date(order.created_at).getTime());
                  return (
                    <li key={order.id}>
                      <Link href={`/account/orders/${order.id}`} className="so-order" aria-label={`View order ${order.id}`}>
                        <div className="so-order-top"><h2 className={displayFont.className}>Order #{order.id}</h2><span className={`so-badge so-badge-${badge.tone}`}>{badge.label}</span></div>
                        <dl className="so-details">
                          <div><dt>Placed on</dt><dd>{validDate ? <time dateTime={order.created_at}>{formatDate(order.created_at)}</time> : "Date unavailable"}</dd></div>
                          <div className="so-tracking"><dt>Shipping & tracking</dt><dd>{shippingSummary(order)}</dd></div>
                          <div className="so-total"><dt>Total</dt><dd>{formatTotal(order.total)}</dd></div>
                        </dl>
                        <span className="so-view">View order details</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {(page > 0 || hasNext) && <nav className="so-pagination" aria-label="Order pages"><button type="button" disabled={page === 0} onClick={() => changePage(page - 1)}>Previous</button><span>Page {page + 1}</span><button type="button" disabled={!hasNext} onClick={() => changePage(page + 1)}>Next</button></nav>}
            </>
          )}
          <div className="so-help"><p>A question about an order?</p><Link href="/contact" className="sa-link">Contact SYMNOR</Link></div>
        </section>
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


        .so-heading { padding: 38px clamp(24px, 6vw, 96px) 42px; border-bottom: 1px solid #170f0b26; }
        .so-back { font-size: 14px; margin-bottom: 46px; }
        .so-heading-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; }
        .so-heading .sa-title { margin: 24px 0 !important; }
        .so-heading .sa-button { flex-shrink: 0; }
        .so-email { font-size: 14px; color: #6b675f; margin-top: 30px !important; overflow-wrap: anywhere; }
        .so-email span { color: #170f0b; }
        .so-content { min-height: 50vh; padding: 40px clamp(24px, 6vw, 96px) 70px; }
        .so-results { color: #6b675f; font-size: 14px; margin-bottom: 20px !important; }
        .so-orders { list-style: none; padding: 0; margin: 0; border: 1px solid #170f0b26; }
        .so-orders li + li { border-top: 1px solid #170f0b26; }
        .so-order { display: block; padding: 32px 36px; transition: background .2s; }
        .so-order:hover { background: #213b4009; }
        .so-order-top { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
        .so-order h2 { font-size: 36px; font-weight: 400; line-height: 1.15; letter-spacing: -.02em; }
        .so-badge { display: inline-block; border: 1px solid #170f0b33; padding: 5px 12px; font-size: 13px; color: #60533a; }
        .so-badge-positive { background: #213b400c; border-color: #213b4033; color: #213b40; }
        .so-badge-muted { background: #170f0b05; color: #6b675f; }
        .so-details { display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 24px; margin: 28px 0 20px; }
        .so-details div { min-width: 0; }
        .so-details dt { color: #6b675f; font-size: 13px; margin-bottom: 7px; }
        .so-details dd { margin: 0; overflow-wrap: anywhere; font-size: 15px; }
        .so-total { text-align: right; font-variant-numeric: tabular-nums; }
        .so-view { display: inline-block; border-bottom: 1px solid #170f0b66; padding: 4px 0; font-size: 13px; }
        .so-state { display: flex; min-height: 280px; align-items: flex-start; justify-content: center; flex-direction: column; gap: 22px; padding: 40px; border: 1px solid #170f0b26; }
        .so-state h2 { font-size: clamp(40px, 5vw, 64px); font-weight: 400; letter-spacing: -.03em; line-height: 1; }
        .so-state .sa-text { max-width: 36em; }
        .so-empty { align-items: center; text-align: center; padding: 56px 24px; }
        .so-symbol { width: 100px; color: #213b40; margin-bottom: 10px; }
        .so-symbol svg { display: block; width: 100%; height: auto; }
        .so-pagination { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 24px; font-size: 14px; }
        .so-pagination button { border: 1px solid #170f0b66; background: transparent; color: #170f0b; padding: 12px 20px; min-height: 48px; }
        .so-pagination button:hover:enabled { background: #213b400c; }
        .so-pagination button:disabled { opacity: .35; cursor: default; }
        .so-help { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; margin-top: 38px; color: #6b675f; font-size: 14px; }
        .so-help a { color: #170f0b; }
        @media (max-width: 800px) { .so-heading-row { flex-direction: column; align-items: flex-start; } .so-details { grid-template-columns: 1fr 1fr; } .so-tracking { grid-column: 1 / -1; grid-row: 2; } .so-order { padding: 28px 24px; } .so-back { margin-bottom: 32px; } }
        @media (max-width: 480px) { .so-heading .sa-title { font-size: 60px; } .so-order-top { align-items: flex-start; flex-direction: column; gap: 14px; } .so-order h2 { font-size: 32px; } .so-state { padding: 30px 24px; } .so-pagination button { padding-inline: 14px; } }
      `}</style>
    </div>
  );
}
