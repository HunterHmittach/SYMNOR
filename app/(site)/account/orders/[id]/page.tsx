"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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

type OrderItem = {
  id: number | string;
  product_id?: number | string | null;
  product_name?: string | null;
  product_image?: string | null;
  size?: string | null;
  quantity: number | string | null;
  price: number | string | null;
};

type DetailState = {
  routeId: string;
  status: "loading" | "ready" | "error" | "missing" | "redirecting";
  order: Order | null;
  items: OrderItem[];
  itemsError: boolean;
};

function emptyState(routeId: string, status: DetailState["status"] = "loading"): DetailState {
  return { routeId, status, order: null, items: [], itemsError: false };
}

function numericValue(value: number | string | null | undefined) {
  if (value === null || value === undefined || (typeof value === "string" && !value.trim())) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function itemQuantity(item: OrderItem) {
  const quantity = numericValue(item.quantity);
  return quantity !== null && Number.isSafeInteger(quantity) && quantity > 0 ? quantity : null;
}

function itemTotal(item: OrderItem) {
  const price = numericValue(item.price);
  const quantity = itemQuantity(item);
  if (price === null || price < 0 || quantity === null) return "Unavailable";
  return formatTotal(Math.round(price * 100) * quantity / 100);
}

function imageSource(value: string | null | undefined) {
  const source = value?.trim();
  if (!source) return null;
  if (source.startsWith("/") && !source.startsWith("//") && !source.includes("\\")) return source;
  try {
    const url = new URL(source);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

function OrderImage({ source, name }: { source: string | null; name: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="sd-image">
      {source && !failed ? (
        // Order snapshots may reference different image hosts.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={source} alt={name} width={100} height={125} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : <div className="sd-image-placeholder"><SymnorSymbol /><span>Image unavailable</span></div>}
    </div>
  );
}

export default function AccountOrderDetailPage() {
  const { id: routeId } = useParams<{ id: string }>();
  const router = useRouter();
  const [state, setState] = useState<DetailState>(() => emptyState(routeId));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const orderId = Number(routeId);
    if (!/^\d+$/.test(routeId) || !Number.isSafeInteger(orderId) || orderId <= 0) {
      setState(emptyState(routeId, "missing"));
      return;
    }

    let cancelled = false;
    let departed = false;
    let ownerId: string | null = null;
    const controller = new AbortController();

    function redirectToLogin() {
      if (cancelled || departed) return;
      departed = true;
      controller.abort();
      setState(emptyState(routeId, "redirecting"));
      router.replace("/login");
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || (ownerId && session?.user.id && session.user.id !== ownerId)) redirectToLogin();
    });

    async function loadOrder() {
      try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (cancelled || departed) return;
        if (authError) {
          if (authError.name === "AuthSessionMissingError" || authError.status === 401 || authError.status === 403) redirectToLogin();
          else setState(emptyState(routeId, "error"));
          return;
        }
        const user = authData.user;
        if (!user) { redirectToLogin(); return; }
        ownerId = user.id;
        const filters = [`user_id.eq.${filterValue(user.id)}`];
        if (user.email) filters.push(`email.eq.${filterValue(user.email)}`);

        // Use the signed-in browser session and retain legacy email-linked orders.
        // Database RLS must enforce access to orders and order_items independently.
        const { data, error } = await supabase.from("orders")
          .select("id, email, user_id, total, status, created_at, tracking_code, shipping_carrier")
          .eq("id", orderId)
          .or(filters.join(","))
          .abortSignal(controller.signal)
          .maybeSingle();

        if (cancelled || departed) return;
        if (error) { setState(emptyState(routeId, "error")); return; }
        const order = data as Order | null;
        const ownsOrder = order && (order.user_id === user.id || Boolean(user.email && order.email === user.email));
        if (!order || !ownsOrder) { setState(emptyState(routeId, "missing")); return; }

        // Fetch line items only after the parent order matches this account.
        try {
          const { data: items, error: itemsError } = await supabase.from("order_items")
            .select("id, product_id, product_name, product_image, size, quantity, price")
            .eq("order_id", order.id)
            .order("id", { ascending: true })
            .abortSignal(controller.signal);
          if (cancelled || departed) return;
          setState({ routeId, status: "ready", order, items: itemsError ? [] : (items || []) as OrderItem[], itemsError: Boolean(itemsError) });
        } catch {
          if (!cancelled && !departed) setState({ routeId, status: "ready", order, items: [], itemsError: true });
        }
      } catch {
        if (!cancelled && !departed) setState(emptyState(routeId, "error"));
      }
    }

    void loadOrder();
    return () => {
      cancelled = true;
      controller.abort();
      listener.subscription.unsubscribe();
    };
  }, [routeId, router, attempt]);

  function retry() {
    setState(emptyState(routeId));
    setAttempt((current) => current + 1);
  }

  // Do not display the previous order while navigating between detail URLs.
  const view = state.routeId === routeId ? state : emptyState(routeId);
  const order = view.order;
  const badge = orderStatus(order?.status || null);
  const validDate = Boolean(order && !Number.isNaN(new Date(order.created_at).getTime()));

  return (
    <div className={`sa-page ${bodyFont.className}`}>
      <main>
        <div className="sd-back"><Link href="/account/orders" className="sa-link">Back to orders</Link></div>

        {view.status === "ready" && order ? (
          <>
            <section className="sd-heading" aria-labelledby="order-title">
              <div><p className="sa-kicker">Your SYMNOR order</p><h1 id="order-title" className={`sd-title ${displayFont.className}`}>Order #{order.id}</h1><p className="sa-text">{validDate ? <>Placed on <time dateTime={order.created_at}>{formatDate(order.created_at)}</time></> : "Order date unavailable"}</p></div>
              <span className={`sd-badge sd-badge-${badge.tone}`}>{badge.label}</span>
            </section>

            <div className="sd-content">
              <div className="sd-grid">
                <section className="sd-items" aria-labelledby="items-title">
                  <div className="sd-section-heading"><h2 id="items-title" className={displayFont.className}>Your pieces</h2></div>
                  {view.itemsError ? (
                    <div className="sd-items-message"><p role="alert">We could not load the items in this order.</p><button type="button" className="sa-link sd-text-button" onClick={retry}>Try again</button></div>
                  ) : view.items.length === 0 ? <p className="sd-items-message">Item details are currently unavailable. Contact us if you need help with this order.</p> : (
                    <ul className="sd-item-list">
                      {view.items.map((item) => {
                        const name = item.product_name?.trim() || (item.product_id != null ? `Piece #${item.product_id}` : "SYMNOR piece");
                        const source = imageSource(item.product_image);
                        const quantity = itemQuantity(item);
                        return (
                          <li className="sd-item" key={item.id}>
                            <OrderImage key={source || "unavailable"} source={source} name={name} />
                            <div className="sd-item-info">
                              <h3 className={displayFont.className}>{name}</h3>
                              <dl className="sd-item-meta">
                                {item.size && <div><dt>Size</dt><dd>{item.size}</dd></div>}
                                <div><dt>Quantity</dt><dd>{quantity ?? "Unavailable"}</dd></div>
                                <div><dt>Unit price</dt><dd>{formatTotal(item.price)}</dd></div>
                              </dl>
                            </div>
                            <div className="sd-line-total"><span>Item total</span><p>{itemTotal(item)}</p></div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>

                <aside className="sd-summary" aria-labelledby="summary-title">
                  <h2 id="summary-title" className={displayFont.className}>Order summary</h2>
                  <dl className="sd-summary-data"><div><dt>Order number</dt><dd>#{order.id}</dd></div><div><dt>Status</dt><dd>{badge.label}</dd></div><div className="sd-grand-total"><dt>Order total</dt><dd>{formatTotal(order.total)}</dd></div></dl>
                  <div className="sd-shipping"><h3>Shipping & tracking</h3><p>{shippingSummary(order)}</p></div>
                  <div className="sd-summary-help"><p>A question about this order?</p><Link href="/contact" className="sa-link">Contact SYMNOR</Link></div>
                </aside>
              </div>
              <Link href="/shop" className="sa-link sd-explore">Explore Chapter 01</Link>
            </div>
          </>
        ) : (
          <section className="sd-state" aria-labelledby="detail-state-title" aria-busy={view.status === "loading"}>
            <p className="sa-kicker">SYMNOR account</p>
            <h1 id="detail-state-title" className={`sd-state-title ${displayFont.className}`}>{view.status === "missing" ? "Order unavailable." : view.status === "error" ? "A moment, please." : view.status === "redirecting" ? "Taking you to sign in." : "Opening your order."}</h1>
            {view.status === "error" ? <><p role="alert" className="sa-text">We could not load this order. Please try again.</p><button className="sa-button" type="button" onClick={retry}>Try again</button></>
              : view.status === "missing" ? <><p className="sa-text">This order could not be found in your account.</p><Link href="/account/orders" className="sa-button">View your orders</Link></>
              : <p role="status" className="sa-text">{view.status === "redirecting" ? "Please sign in to continue." : "Loading your order details…"}</p>}
          </section>
        )}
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



        .sd-back { padding: 36px clamp(24px, 6vw, 96px) 0; font-size: 14px; }
        .sd-heading { display: flex; justify-content: space-between; align-items: center; gap: 28px; padding: 44px clamp(24px, 6vw, 96px); border-bottom: 1px solid #170f0b26; }
        .sd-title { font-size: clamp(52px, 7vw, 100px); font-weight: 400; line-height: 1; letter-spacing: -.03em; margin: 24px 0 !important; overflow-wrap: anywhere; }
        .sd-badge { border: 1px solid #170f0b33; padding: 8px 16px; color: #60533a; font-size: 14px; flex-shrink: 0; }
        .sd-badge-positive { color: #213b40; background: #213b400c; border-color: #213b4033; }
        .sd-badge-muted { color: #6b675f; background: #170f0b05; }
        .sd-content { padding: 48px clamp(24px, 6vw, 96px) 64px; }
        .sd-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 340px); align-items: start; gap: 38px; }
        .sd-items { min-width: 0; border: 1px solid #170f0b26; }
        .sd-section-heading { border-bottom: 1px solid #170f0b26; padding: 24px 28px; }
        .sd-section-heading h2, .sd-summary h2 { font-size: 36px; font-weight: 400; line-height: 1.1; letter-spacing: -.02em; }
        .sd-item-list { padding: 0; margin: 0; list-style: none; }
        .sd-item { display: grid; grid-template-columns: 100px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 28px; }
        .sd-item + .sd-item { border-top: 1px solid #170f0b26; }
        .sd-image { width: 100px; height: 125px; background: #e7e2d8; }
        .sd-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .sd-image-placeholder { display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; padding: 10px; color: #6b675f; font-size: 10px; line-height: 1.4; }
        .sd-image-placeholder svg { width: 64px; height: auto; color: #213b40; }
        .sd-item h3 { font-size: 29px; font-weight: 400; letter-spacing: -.02em; line-height: 1.1; margin: 0 0 16px; overflow-wrap: anywhere; }
        .sd-item-meta { margin: 0; font-size: 13px; color: #6b675f; }
        .sd-item-meta div { display: flex; gap: 10px; flex-wrap: wrap; }
        .sd-item-meta dd { margin: 0; color: #170f0b; }
        .sd-line-total { text-align: right; font-variant-numeric: tabular-nums; }
        .sd-line-total span { font-size: 12px; color: #6b675f; }
        .sd-line-total p { font-size: 15px; margin-top: 6px !important; }
        .sd-summary { background: linear-gradient(90deg, #130e0aee, #170e09a8), url("/threshold.webp") center 65% / cover; color: #f3eee4; padding: 30px; min-width: 0; }
        .sd-summary-data { margin: 30px 0 0; font-size: 14px; }
        .sd-summary-data div { display: flex; justify-content: space-between; gap: 18px; margin-top: 14px; }
        .sd-summary-data dt { color: #f3eee4bf; }
        .sd-summary-data dd { margin: 0; text-align: right; overflow-wrap: anywhere; }
        .sd-grand-total { border-top: 1px solid #f3eee433; padding-top: 22px; margin-top: 24px !important; }
        .sd-grand-total dd { color: #e4bb83; font-variant-numeric: tabular-nums; font-size: 20px; }
        .sd-shipping { border-top: 1px solid #f3eee433; margin-top: 28px; padding-top: 24px; }
        .sd-shipping h3 { font-weight: 400; font-size: 13px; color: #f3eee4bf; margin: 0 0 12px; }
        .sd-shipping p { font-size: 14px; overflow-wrap: anywhere; }
        .sd-summary-help { border-top: 1px solid #f3eee433; padding-top: 24px; margin-top: 28px; font-size: 13px; }
        .sd-summary-help p { color: #f3eee4bf; margin-bottom: 10px !important; }
        .sd-items-message { padding: 30px; color: #6b675f; font-size: 14px; }
        .sd-items-message button { margin-top: 12px; color: #170f0b; }
        .sd-text-button { background: transparent; border: 0; border-bottom: 1px solid currentColor; border-radius: 0; }
        .sd-explore { margin-top: 32px; font-size: 14px; }
        .sd-state { min-height: 55vh; display: flex; align-items: flex-start; justify-content: center; flex-direction: column; gap: 24px; padding: 60px clamp(24px, 6vw, 96px); }
        .sd-state-title { font-size: clamp(44px, 6vw, 80px); font-weight: 400; line-height: 1; letter-spacing: -.03em; }
        @media (max-width: 1120px) { .sd-grid { grid-template-columns: 1fr; } .sd-summary { max-width: none; } }
        @media (max-width: 620px) { .sd-heading { align-items: flex-start; flex-direction: column; padding-top: 32px; } .sd-content { padding-top: 30px; } .sd-item { grid-template-columns: 80px minmax(0, 1fr); gap: 18px; padding: 22px; } .sd-image { width: 80px; height: 100px; } .sd-line-total { grid-column: 2; text-align: left; } .sd-item h3 { font-size: 27px; } .sd-summary { padding: 26px; } .sd-section-heading { padding: 22px; } }
      `}</style>
    </div>
  );
}
