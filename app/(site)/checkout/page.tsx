"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { loadStripe, type Stripe, type StripeEmbeddedCheckout } from "@stripe/stripe-js";
import supabase from "@/lib/supabase";
import { useAuth } from "@/app/auth-provider";
import { COLLECTION, GarmentDrawing } from "../shop/first-wing";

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

type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  image_url: string;
  size: string | null;
  quantity: number;
};

class CartDataError extends Error {}
const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" });
const money = (cents: number) => euro.format(cents / 100);
const lineCents = (item: CartItem) => Math.round(item.price * 100) * item.quantity;

function parseCart(raw: string | null): CartItem[] {
  if (raw === null) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) throw new CartDataError();
    let subtotal = 0;
    let units = 0;
    return data.map((value: unknown) => {
      if (!value || typeof value !== "object" || Array.isArray(value)) throw new CartDataError();
      const row = value as Record<string, unknown>;
      const numeric = (input: unknown) => typeof input === "number" ? input
        : typeof input === "string" && input.trim() ? Number(input) : NaN;
      const id = numeric(row.id);
      const price = numeric(row.price);
      const quantity = numeric(row.quantity);
      const cents = Math.round(price * 100);
      if (!Number.isSafeInteger(id) || id <= 0 || typeof row.name !== "string" || !row.name.trim()
        || !Number.isFinite(price) || price < 0 || !Number.isSafeInteger(cents) || Math.abs(price * 100 - cents) > 1e-7
        || !Number.isSafeInteger(quantity) || quantity <= 0
        || (row.size != null && typeof row.size !== "string")) throw new CartDataError();
      const image = typeof row.image === "string" && row.image.trim() ? row.image
        : typeof row.image_url === "string" ? row.image_url : "";
      subtotal += cents * quantity;
      units += quantity;
      if (!Number.isSafeInteger(subtotal) || !Number.isSafeInteger(units)) throw new CartDataError();
      return { id, name: row.name.trim(), price: cents / 100, image, image_url: image, size: typeof row.size === "string" ? row.size.trim() || null : null, quantity };
    });
  } catch {
    throw new CartDataError("The saved bag could not be read.");
  }
}

function pieceFor(item: CartItem) {
  return COLLECTION.find((piece) => piece.name.toLowerCase() === item.name.toLowerCase());
}

function imageSource(value: string) {
  const source = value.trim();
  if (!source) return null;
  if (source.startsWith("/") && !source.startsWith("//") && !source.includes("\\")) return source;
  try {
    const url = new URL(source);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

type PaymentSession = { clientSecret: string; sessionId: string; orderId: number; ownerId: string };
const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim() || "";
let stripePromise: Promise<Stripe | null> | null = null;
let initializationQueue: Promise<void> = Promise.resolve();

function getStripe() {
  if (!publishableKey) return Promise.reject(new Error("Payment is unavailable."));
  if (!stripePromise) stripePromise = loadStripe(publishableKey).then((stripe) => {
    if (!stripe) throw new Error("Payment is unavailable.");
    return stripe;
  }).catch((error: unknown) => { stripePromise = null; throw error; });
  return stripePromise;
}

function paymentSession(value: unknown, ownerId: string): PaymentSession {
  if (!value || typeof value !== "object") throw new Error("Invalid checkout response.");
  const result = value as Record<string, unknown>;
  const clientSecret = typeof result.clientSecret === "string" ? result.clientSecret : "";
  const order = result.order_id ?? result.orderId;
  const orderId = typeof order === "number" ? order : typeof order === "string" && /^\d+$/.test(order) ? Number(order) : NaN;
  // Prefer the explicit session ID from the server. Support the existing endpoint,
  // whose Checkout Session secret contains the ID before the _secret_ separator.
  const separator = clientSecret.indexOf("_secret_");
  const sessionId = typeof result.session_id === "string" ? result.session_id
    : typeof result.sessionId === "string" ? result.sessionId
    : separator > 0 ? clientSecret.slice(0, separator) : "";
  if (!Number.isSafeInteger(orderId) || orderId <= 0 || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)
    || !clientSecret.startsWith(`${sessionId}_secret_`) || clientSecret.length <= sessionId.length + 8) {
    throw new Error("Invalid checkout response.");
  }
  return { clientSecret, sessionId, orderId, ownerId };
}

function returnPath(session: PaymentSession) {
  const params = new URLSearchParams({ order: String(session.orderId), session_id: session.sessionId });
  return `/checkout/success?${params.toString()}`;
}

function PaymentForm({ session }: { session: PaymentSession }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    let checkout: StripeEmbeddedCheckout | null = null;
    // Serialize initialization so Strict Mode cleanup cannot leave two instances.
    const job = initializationQueue.then(async () => {
      if (!active) return;
      const stripe = await getStripe();
      if (!active || !stripe || !mountRef.current) return;
      checkout = await stripe.initEmbeddedCheckout({
        clientSecret: session.clientSecret,
        onComplete: () => {
          if (!active || completedRef.current) return;
          completedRef.current = true;
          window.location.assign(returnPath(session));
        },
      });
      if (!active) { checkout.destroy(); checkout = null; return; }
      if (!mountRef.current) { checkout.destroy(); checkout = null; return; }
      checkout.mount(mountRef.current);
      setStatus("ready");
    });
    initializationQueue = job.then(() => undefined, () => undefined);
    void job.catch(() => {
      if (checkout) { checkout.destroy(); checkout = null; }
      if (active) setStatus("error");
    });
    return () => {
      active = false;
      if (checkout) { checkout.destroy(); checkout = null; }
    };
  }, [session, attempt]);

  return <div className="sc-payment-form" aria-busy={status === "loading"}>
    {status === "loading" && <p role="status" className="sc-form-loading">Loading the Stripe payment form…</p>}
    {status === "error" && <div className="sc-form-error"><p role="alert">The payment form could not load. Check your connection and try again.</p><button type="button" className="sa-button" onClick={() => { setStatus("loading"); setAttempt((current) => current + 1); }}>Retry payment form</button></div>}
    <div ref={mountRef} />
  </div>;
}

function CheckoutImage({ item }: { item: CartItem }) {
  const [failed, setFailed] = useState(false);
  const source = imageSource(item.image);
  const piece = pieceFor(item);
  return <div className="sc-image">{source && !failed ? (
    // Product snapshots may use different image hosts.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={source} alt={item.name} width={80} height={104} loading="lazy" decoding="async" onError={() => setFailed(true)} />
  ) : piece ? <GarmentDrawing piece={piece} /> : <div className="sc-image-placeholder"><SymnorSymbol /><span>Image unavailable</span></div>}</div>;
}

export default function CheckoutPage() {
  const { user, loading: authLoading, error: authError } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [cartError, setCartError] = useState("");
  const [requestError, setRequestError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<PaymentSession | null>(null);
  const [cartChanged, setCartChanged] = useState(false);
  const mountedRef = useRef(false);
  const generationRef = useRef(0);
  const pendingRef = useRef(false);
  const lockedRef = useRef(false);
  const cartRef = useRef<CartItem[]>([]);
  const requestRef = useRef<AbortController | null>(null);
  const identityRef = useRef<{ payload: string; key: string } | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      generationRef.current += 1;
      requestRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    generationRef.current += 1;
    requestRef.current?.abort();
    pendingRef.current = false;
    lockedRef.current = false;
    identityRef.current = null;
    setLoading(false);
    setSession(null);
    setRequestError("");
    setCartChanged(false);
  }, [user?.id]);

  useEffect(() => {
    function readCart(announce = false) {
      try {
        const saved = parseCart(window.localStorage.getItem("cart"));
        if (lockedRef.current) {
          if (JSON.stringify(saved) !== JSON.stringify(cartRef.current)) setCartChanged(true);
          return;
        }
        cartRef.current = saved;
        setCart(saved);
        setCartError("");
        setCartLoaded(true);
        if (announce) setNotice("Your bag has been updated. Review it before starting payment.");
      } catch {
        if (lockedRef.current) setCartChanged(true);
        else { setCartError("We could not read your saved bag. Return to your bag to reload it."); setCartLoaded(true); }
      }
    }
    function onStorage(event: StorageEvent) { if (event.key === "cart" || event.key === null) readCart(true); }
    const onCartUpdate = () => readCart(true);
    readCart();
    window.addEventListener("storage", onStorage);
    window.addEventListener("cart-updated", onCartUpdate);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cart-updated", onCartUpdate);
    };
  }, [user?.id]);

  async function startPayment() {
    if (pendingRef.current || lockedRef.current || session || authLoading) return;
    if (!user?.email) { setRequestError("Please sign in before starting payment."); return; }
    if (!publishableKey) { setRequestError("Payment is currently unavailable. Please contact SYMNOR."); return; }
    let snapshot: CartItem[];
    try { snapshot = parseCart(window.localStorage.getItem("cart")); }
    catch { setCartError("We could not read your saved bag. Return to your bag to reload it."); return; }
    if (JSON.stringify(snapshot) !== JSON.stringify(cartRef.current)) {
      cartRef.current = snapshot;
      setCart(snapshot);
      setNotice("Your bag changed elsewhere. Review the updated items and start payment again.");
      return;
    }
    if (!snapshot.length) { setRequestError("Your bag is empty."); return; }
    const generation = ++generationRef.current;
    const isCurrent = () => mountedRef.current && generationRef.current === generation;
    const controller = new AbortController();
    requestRef.current = controller;
    pendingRef.current = true;
    lockedRef.current = true;
    setLoading(true);
    setRequestError("");
    setNotice("");
    setCartChanged(false);
    let opened = false;

    try {
      const { data: verified, error: userError } = await supabase.auth.getUser();
      if (!isCurrent()) return;
      if (userError || !verified.user || verified.user.id !== user.id || !verified.user.email) {
        setRequestError("We could not verify your session. Please sign in again."); return;
      }
      const { data: authData, error: sessionError } = await supabase.auth.getSession();
      if (!isCurrent()) return;
      if (sessionError || !authData.session?.access_token || authData.session.user.id !== verified.user.id) {
        setRequestError("We could not verify your session. Please sign in again."); return;
      }
      try { await getStripe(); }
      catch { if (isCurrent()) setRequestError("Stripe could not load. Check your connection and try again."); return; }
      if (!isCurrent()) return;

      const body = { cart: snapshot, customerEmail: verified.user.email, userId: verified.user.id };
      const payload = JSON.stringify(body);
      if (identityRef.current?.payload !== payload) identityRef.current = { payload, key: crypto.randomUUID() };
      const response = await fetch("/api/checkout/create", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${authData.session.access_token}`, "Idempotency-Key": identityRef.current.key },
        body: payload,
        signal: controller.signal,
      });
      if (!isCurrent()) return;
      let result: unknown;
      try { result = await response.json(); }
      catch { if (isCurrent()) setRequestError("We could not read the checkout response. Please try again."); return; }
      if (!isCurrent()) return;
      if (!response.ok) {
        const failure = result && typeof result === "object" ? result as Record<string, unknown> : {};
        if (failure.code === "PRICES_CHANGED" && Array.isArray(failure.cart)) {
          try {
            const latest = parseCart(window.localStorage.getItem("cart"));
            if (JSON.stringify(latest) !== JSON.stringify(snapshot)) {
              cartRef.current = latest;
              setCart(latest);
              setNotice("Your bag changed elsewhere. Review your current bag before continuing.");
              return;
            }
            const updated = parseCart(JSON.stringify(failure.cart));
            window.localStorage.setItem("cart", JSON.stringify(updated));
            cartRef.current = updated;
            setCart(updated);
            identityRef.current = null;
            window.dispatchEvent(new Event("cart-updated"));
            setNotice("Prices have changed. Review the updated selection and choose Continue to payment again.");
          } catch {
            setRequestError("Prices have changed, but we could not update your saved bag. Return to your bag and try again.");
          }
          return;
        }
        if (["RESTART_REQUIRED", "KEY_CONFLICT", "INVALID_REQUEST_KEY"].includes(String(failure.code))) {
          identityRef.current = null;
          setRequestError("This checkout attempt ended. Choose Continue to payment to start a new attempt.");
        } else if (failure.code === "CHECKOUT_COMPLETE") {
          setRequestError("This checkout has already completed. View your orders before starting another payment.");
        } else if (failure.code === "RATE_LIMIT") {
          setRequestError("Too many checkout attempts. Please try again later.");
        } else if (failure.code === "PRODUCT_UNAVAILABLE") {
          setRequestError("A piece is no longer available. Return to your bag to review your selection.");
        } else if (failure.code === "CHECKOUT_BUSY") {
          setRequestError("Your checkout is still being prepared. Please try again shortly.");
        } else setRequestError(response.status === 401 || response.status === 403 ? "Please sign in again before starting payment."
          : "We could not prepare your payment. Please try again or contact SYMNOR.");
        return;
      }
      let created: PaymentSession;
      try { created = paymentSession(result, verified.user.id); }
      catch { setRequestError("We could not open this checkout session. Please try again or contact SYMNOR."); return; }
      opened = true;
      setCart(snapshot);
      cartRef.current = snapshot;
      setSession(created);
    } catch {
      if (isCurrent()) setRequestError("We could not connect. Please check your connection and try again.");
    } finally {
      if (isCurrent()) {
        pendingRef.current = false;
        lockedRef.current = opened;
        requestRef.current = null;
        setLoading(false);
      }
    }
  }

  const activeSession = session?.ownerId === user?.id ? session : null;
  const subtotal = cart.reduce((sum, item) => sum + lineCents(item), 0);
  const units = cart.reduce((sum, item) => sum + item.quantity, 0);

  return <div className={`sa-page ${bodyFont.className}`}>
    <main>
      <section className="sc-heading" aria-labelledby="checkout-title"><Link href="/cart" className="sa-link sc-back">Back to your bag</Link><div className="sc-heading-row"><div><p className="sa-kicker">SYMNOR</p><h1 id="checkout-title" className={`sa-title ${displayFont.className}`}>Checkout.</h1><p className="sa-text">Review your selection and continue to payment.</p></div><p className="sc-stripe-label">Payments handled by Stripe</p></div>{user?.email && <p className="sc-email">Signed in as <span>{user.email}</span></p>}</section>
      <section className="sc-content" aria-label="Checkout" aria-busy={!cartLoaded}>
        {!cartLoaded ? <div className="sc-state"><p role="status">Loading your checkout…</p></div>
          : cartError ? <div className="sc-state"><h2 className={displayFont.className}>A moment, please.</h2><p role="alert" className="sa-text">{cartError}</p><Link className="sa-button" href="/cart">Return to your bag</Link></div>
          : cart.length === 0 ? <div className="sc-state sc-empty"><div className="sc-empty-symbol"><SymnorSymbol /></div><h2 className={displayFont.className}>Your next chapter awaits.</h2><p className="sa-text">Your bag is currently empty.</p><Link className="sa-button" href="/shop">Explore Chapter 01</Link></div>
          : <>
            {notice && <p role="status" className="sc-notice">{notice}</p>}
            {cartChanged && <p role="status" className="sc-notice">Your bag has changed elsewhere. This payment covers the selection shown on this page. <Link href="/cart" className="sa-link">Review your bag</Link></p>}
            <div className="sc-grid">
              <section className="sc-order" aria-labelledby="checkout-order-title"><div className="sc-section-heading"><p className="sa-kicker">Your selection</p><h2 id="checkout-order-title" className={displayFont.className}>The pieces.</h2></div><ul className="sc-items">{cart.map((item, index) => <li className="sc-item" key={`${item.id}-${item.size || ""}-${index}`}><CheckoutImage key={item.image} item={item} /><div><h3 className={displayFont.className}>{item.name}</h3>{item.size && <p>Size {item.size}</p>}<p>Quantity {item.quantity}</p><p>Unit price {money(Math.round(item.price * 100))}</p></div><p className="sc-line-total">{money(lineCents(item))}</p></li>)}</ul><dl className="sc-summary"><div><dt>Items</dt><dd>{units}</dd></div><div className="sc-subtotal"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div></dl><p className="sc-amount-note">Review the final amount in the Stripe payment form before paying.</p>{!activeSession && <Link className="sa-link sc-edit" href="/cart">Edit your bag</Link>}</section>
              <section className="sc-payment" aria-labelledby="checkout-payment-title"><p className="sa-kicker">Payment</p><h2 id="checkout-payment-title" className={displayFont.className}>The final step.</h2>
                {activeSession ? <PaymentForm key={activeSession.sessionId} session={activeSession} />
                  : <div className="sc-payment-intro"><div className="sc-payment-symbol"><SymnorSymbol /></div><p className="sa-text">Open the Stripe payment form to choose your payment method and review your order.</p>
                    {authLoading ? <p role="status" className="sc-auth-note">Checking your session…</p>
                      : !user ? <div className="sc-sign-in"><p>{authError ? "We could not restore your session. Please sign in again." : "Sign in to continue with your order."}</p><Link className="sa-button" href="/login">Sign in</Link></div>
                      : <><button type="button" className="sa-button sc-start" disabled={loading} onClick={() => void startPayment()}>{loading ? "Preparing payment…" : "Continue to payment"}</button>{loading && <p role="status" className="sc-auth-note">Preparing your checkout session…</p>}</>}
                    {requestError && <div className="sc-request-error"><p role="alert" className="sa-alert">{requestError}</p><Link className="sa-link" href="/login">Sign in again</Link><Link className="sa-link" href="/account/orders">View your orders</Link></div>}
                  </div>}
              </section>
            </div>
          </>}
        <div className="sc-help"><p>A question before you order?</p><Link href="/contact" className="sa-link">Contact SYMNOR</Link></div>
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



      .sc-heading { padding: 36px clamp(24px, 6vw, 96px) 42px; border-bottom: 1px solid #170f0b26; }
      .sc-back { font-size: 14px; margin-bottom: 40px; }
      .sc-heading-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 30px; }
      .sc-heading .sa-title { margin: 22px 0 24px !important; }
      .sc-stripe-label { font-size: 13px; color: #6b675f; }
      .sc-email { color: #6b675f; font-size: 14px; margin-top: 26px !important; overflow-wrap: anywhere; }
      .sc-email span { color: #170f0b; }
      .sc-content { padding: 40px clamp(24px, 6vw, 96px) 64px; min-height: 50vh; }
      .sc-grid { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 36px; align-items: start; }
      .sc-order { border: 1px solid #170f0b26; }
      .sc-section-heading { padding: 28px; }
      .sc-section-heading .sa-kicker { color: #6b675f; }
      .sc-section-heading h2, .sc-payment > h2 { font-size: clamp(42px, 4vw, 56px); font-weight: 400; line-height: 1; letter-spacing: -.03em; margin-top: 18px !important; }
      .sc-items { list-style: none; padding: 0; margin: 0; }
      .sc-item { display: grid; grid-template-columns: 80px minmax(0, 1fr) auto; align-items: start; gap: 20px; padding: 26px 28px; border-top: 1px solid #170f0b26; }
      .sc-item h3 { font-size: 28px; line-height: 1.1; letter-spacing: -.02em; font-weight: 400; margin: 0 0 12px; overflow-wrap: anywhere; }
      .sc-item div > p { font-size: 13px; color: #6b675f; }
      .sc-image { width: 80px; height: 104px; overflow: hidden; background: #e7e2d8; }
      .sc-image img, .sc-image > svg { display: block; width: 100%; height: 100%; object-fit: cover; }
      .sc-image-placeholder { display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%; gap: 12px; font-size: 9px; text-align: center; color: #6b675f; padding: 8px; }
      .sc-image-placeholder svg { width: 64px; max-width: 100%; height: auto; color: #213b40; }
      .sc-line-total { font-size: 14px; font-variant-numeric: tabular-nums; text-align: right; }
      .sc-summary { border-top: 1px solid #170f0b26; margin: 0; padding: 28px; background: linear-gradient(90deg, #130e0aee, #170e09a8), url("/threshold.webp") center 65% / cover; color: #f3eee4; }
      .sc-summary div { display: flex; align-items: baseline; justify-content: space-between; gap: 20px; font-size: 14px; }
      .sc-summary dt { color: #f3eee4bf; }
      .sc-summary dd { margin: 0; }
      .sc-summary .sc-subtotal { border-top: 1px solid #f3eee433; padding-top: 20px; margin-top: 20px; }
      .sc-subtotal dd { font-size: 26px; color: #e4bb83; font-variant-numeric: tabular-nums; }
      .sc-amount-note { font-size: 13px; color: #6b675f; padding: 20px 28px; }
      .sc-edit { margin: 0 28px 24px; font-size: 13px; }
      .sc-payment { border: 1px solid #170f0b26; background: #fff; padding: 30px; min-width: 0; }
      .sc-payment > .sa-kicker { color: #6b675f; }
      .sc-payment-intro { display: flex; flex-direction: column; align-items: flex-start; gap: 26px; padding: 32px 0 10px; }
      .sc-payment-symbol { color: #213b40; width: 160px; align-self: center; margin: 28px 0; }
      .sc-payment-symbol svg { width: 100%; height: auto; display: block; }
      .sc-start { width: 100%; }
      .sc-sign-in { display: grid; gap: 20px; width: 100%; font-size: 14px; }
      .sc-auth-note { font-size: 13px; color: #6b675f; }
      .sc-request-error { display: grid; gap: 18px; width: 100%; font-size: 13px; justify-items: start; }
      .sc-payment-form { margin-top: 30px; min-height: 300px; }
      .sc-form-loading { font-size: 14px; padding: 28px 0; color: #6b675f; }
      .sc-form-error { display: grid; gap: 24px; padding: 28px 0; font-size: 14px; }
      .sc-state { min-height: 300px; padding: 40px; border: 1px solid #170f0b26; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 24px; }
      .sc-state h2 { font-size: clamp(42px, 5vw, 64px); line-height: 1; font-weight: 400; letter-spacing: -.03em; }
      .sc-empty { align-items: center; text-align: center; padding: 54px 24px; }
      .sc-empty-symbol { width: 100px; color: #213b40; }
      .sc-empty-symbol svg { display: block; width: 100%; height: auto; }
      .sc-notice { font-size: 14px; background: #213b4009; border-left: 2px solid #213b40; padding: 14px 18px; margin-bottom: 24px !important; }
      .sc-help { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; margin-top: 44px; font-size: 14px; color: #6b675f; }
      .sc-help a { color: #170f0b; }
      @media (max-width: 1100px) { .sc-grid { grid-template-columns: 1fr; } .sc-payment { padding: 28px; } }
      @media (max-width: 620px) { .sc-heading-row { flex-direction: column; align-items: flex-start; } .sc-heading .sa-title { font-size: 64px; } .sc-item { grid-template-columns: 64px minmax(0, 1fr); gap: 18px; padding: 24px; } .sc-image { width: 64px; height: 83px; } .sc-line-total { grid-column: 2; text-align: left; } .sc-payment { padding: 24px 16px; } .sc-state { padding: 30px 24px; } }
    `}</style>
  </div>;
}
