"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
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

function BagImage({ item }: { item: CartItem }) {
  const [failed, setFailed] = useState(false);
  const source = imageSource(item.image);
  const piece = pieceFor(item);
  return <div className="sb-image">{source && !failed ? (
    // Saved product images may reference different hosts.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={source} alt={item.name} width={120} height={156} loading="lazy" decoding="async" onError={() => setFailed(true)} />
  ) : piece ? <><GarmentDrawing piece={piece} /><span className="sb-study">Design study</span></>
    : <div className="sb-image-placeholder"><SymnorSymbol /><span>Image unavailable</span></div>}</div>;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [problem, setProblem] = useState<"invalid" | "unavailable" | null>(null);
  const [saveError, setSaveError] = useState("");
  const [notice, setNotice] = useState("");
  const [attempt, setAttempt] = useState(0);
  const cartRef = useRef<CartItem[]>([]);

  useEffect(() => {
    function load(announce = false) {
      try {
        const saved = parseCart(window.localStorage.getItem("cart"));
        cartRef.current = saved;
        setCart(saved);
        setProblem(null);
        setSaveError("");
        setStatus("ready");
        if (announce) setNotice("Your bag has been updated.");
      } catch (error) {
        setProblem(error instanceof CartDataError ? "invalid" : "unavailable");
        setStatus("error");
        setNotice("");
      }
    }
    function onStorage(event: StorageEvent) {
      if (event.key === "cart" || event.key === null) load(true);
    }
    const onCartUpdate = () => load(true);
    load();
    window.addEventListener("storage", onStorage);
    window.addEventListener("cart-updated", onCartUpdate);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cart-updated", onCartUpdate);
    };
  }, [attempt]);

  function reload() {
    setStatus("loading");
    setNotice("");
    setAttempt((current) => current + 1);
  }

  function saveCart(transform: (current: CartItem[]) => CartItem[], message: string): boolean {
    let latest: CartItem[];
    try {
      latest = parseCart(window.localStorage.getItem("cart"));
    } catch (error) {
      setProblem(error instanceof CartDataError ? "invalid" : "unavailable");
      setStatus("error");
      return false;
    }
    if (JSON.stringify(latest) !== JSON.stringify(cartRef.current)) {
      cartRef.current = latest;
      setCart(latest);
      setSaveError("");
      setNotice("Your bag changed elsewhere. Review the updated items and try again.");
      return false;
    }
    let next: CartItem[];
    try {
      next = parseCart(JSON.stringify(transform(latest)));
    } catch {
      setSaveError("This change could not be applied. Reload your bag and try again.");
      return false;
    }
    try {
      window.localStorage.setItem("cart", JSON.stringify(next));
    } catch {
      setSaveError("Your changes were not saved. Please try again or reload your bag.");
      return false;
    }
    cartRef.current = next;
    setCart(next);
    setSaveError("");
    window.dispatchEvent(new Event("cart-updated"));
    setNotice(message);
    return true;
  }

  function editItem(index: number, expected: CartItem, delta: number | "remove") {
    if (status !== "ready") return;
    saveCart((current) => {
      const item = current[index];
      if (!item || item.id !== expected.id || item.size !== expected.size || item.price !== expected.price || item.name !== expected.name) throw new CartDataError();
      if (delta === "remove") return current.filter((_, position) => position !== index);
      return current.map((row, position) => position === index ? { ...row, quantity: row.quantity + delta } : row);
    }, delta === "remove" ? `${expected.name} was removed from your bag.` : `Quantity updated for ${expected.name}.`);
  }

  function clearSavedBag() {
    try {
      window.localStorage.removeItem("cart");
    } catch {
      setSaveError("We could not clear the saved bag. Please check your browser storage settings.");
      return;
    }
    cartRef.current = [];
    setCart([]);
    setProblem(null);
    setSaveError("");
    setStatus("ready");
    window.dispatchEvent(new Event("cart-updated"));
    setNotice("Your saved bag has been cleared.");
  }

  const totalCents = cart.reduce((sum, item) => sum + lineCents(item), 0);
  const units = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`sa-page ${bodyFont.className}`}>
      <main>
        <section className="sb-heading" aria-labelledby="bag-title"><Link href="/shop" className="sa-link sb-back">Back to collection</Link><p className="sa-kicker">SYMNOR</p><h1 id="bag-title" className={`sa-title ${displayFont.className}`}>Your bag.</h1><p className="sa-text">Review your pieces before continuing.</p></section>
        <section className="sb-content" aria-label="Shopping bag" aria-busy={status === "loading"}>
          <p role="status" className={notice ? "sb-notice" : "sb-sr-only"}>{notice}</p>
          {saveError && <p role="alert" className="sa-alert sb-save-error">{saveError}</p>}
          {status === "loading" ? <div className="sb-state"><p role="status">Loading your bag…</p></div>
            : status === "error" ? <div className="sb-state"><h2 className={displayFont.className}>A moment, please.</h2><p role="alert" className="sa-text">{problem === "invalid" ? "We could not read your saved bag. Try reloading it or clear the saved bag to start again." : "Your browser storage is unavailable. Please check your browser settings and try again."}</p><div className="sb-state-actions"><button type="button" className="sa-button" onClick={reload}>Try again</button>{problem === "invalid" && <button type="button" className="sa-link sb-text-button" onClick={clearSavedBag}>Clear saved bag</button>}</div></div>
            : cart.length === 0 ? <div className="sb-state sb-empty"><div className="sb-empty-symbol"><SymnorSymbol /></div><p className="sa-kicker">Your shopping bag</p><h2 className={displayFont.className}>Room for a first piece.</h2><p className="sa-text">Your bag is currently empty.</p><Link href="/shop" className="sa-button">Discover The First Wing</Link></div>
            : <div className="sb-grid">
              <div><p className="sb-count">{units} {units === 1 ? "piece" : "pieces"} in your bag</p><ul className="sb-items">
                {cart.map((item, index) => {
                  const piece = pieceFor(item);
                  const href = piece ? `/shop/${piece.slug}` : "/shop";
                  return <li className="sb-item" key={`${item.id}-${item.size || ""}-${index}`}>
                    <Link href={href} aria-label={piece ? `View ${item.name}` : `Explore Chapter 01, bag item ${item.name}`}><BagImage key={item.image} item={item} /></Link>
                    <div className="sb-item-info"><h2 className={displayFont.className}>{item.name}</h2>{item.size && <p className="sb-size">Size {item.size}</p>}<p className="sb-unit">Unit price {money(Math.round(item.price * 100))}</p><div className="sb-item-actions"><div className="sb-quantity" role="group" aria-label={`Quantity for ${item.name}${item.size ? `, size ${item.size}` : ""}`}><button type="button" disabled={item.quantity <= 1} aria-label={`Decrease quantity of ${item.name}`} onClick={() => editItem(index, item, -1)}>−</button><output aria-label={`Quantity of ${item.name}`}>{item.quantity}</output><button type="button" disabled={item.quantity >= Number.MAX_SAFE_INTEGER} aria-label={`Increase quantity of ${item.name}`} onClick={() => editItem(index, item, 1)}>+</button></div><button type="button" className="sa-link sb-text-button" aria-label={`Remove ${item.name}${item.size ? `, size ${item.size}` : ""} from bag`} onClick={() => editItem(index, item, "remove")}>Remove</button></div></div>
                    <div className="sb-line-total"><span>Item total</span><p>{money(lineCents(item))}</p></div>
                  </li>;
                })}
              </ul><button type="button" className="sa-link sb-text-button sb-reload" onClick={reload}>Reload bag</button></div>
              <aside className="sb-summary" aria-labelledby="bag-summary-title"><p className="sa-kicker">Your selection</p><h2 id="bag-summary-title" className={displayFont.className}>Order summary</h2><dl><div><dt>Items</dt><dd>{units}</dd></div><div className="sb-subtotal"><dt>Subtotal</dt><dd>{money(totalCents)}</dd></div></dl><p className="sb-checkout-note">Review your order at checkout.</p>{saveError ? <button type="button" className="sb-checkout" disabled>Proceed to checkout</button> : <Link href="/checkout" className="sb-checkout" onClick={(event) => { if (!saveCart((current) => current, "Your bag is ready for checkout.")) event.preventDefault(); }}>Proceed to checkout</Link>}<Link href="/shop" className="sa-link sb-continue">Continue exploring</Link></aside>
            </div>}
          <div className="sb-help"><p>A question about your selection?</p><Link href="/contact" className="sa-link">Contact SYMNOR</Link></div>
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


        .sb-heading { padding: 36px clamp(24px, 6vw, 96px) 44px; border-bottom: 1px solid #170f0b26; }
        .sb-back { margin-bottom: 40px; font-size: 14px; }
        .sb-heading .sa-title { margin: 22px 0 24px !important; }
        .sb-content { min-height: 50vh; padding: 38px clamp(24px, 6vw, 96px) 64px; }
        .sb-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 340px); gap: 42px; align-items: start; }
        .sb-count { font-size: 14px; color: #6b675f; margin-bottom: 22px !important; }
        .sb-items { list-style: none; padding: 0; margin: 0; border-top: 1px solid #170f0b26; }
        .sb-item { display: grid; grid-template-columns: 120px minmax(0, 1fr) auto; align-items: start; gap: 26px; padding: 28px 0; border-bottom: 1px solid #170f0b26; }
        .sb-image { position: relative; width: 120px; aspect-ratio: 10 / 13; overflow: hidden; background: #e7e2d8; }
        .sb-image img, .sb-image > svg { display: block; width: 100%; height: 100%; object-fit: cover; }
        .sb-image-placeholder { height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 16px; text-align: center; color: #6b675f; font-size: 10px; padding: 12px; }
        .sb-image-placeholder svg { width: 70%; height: auto; color: #213b40; }
        .sb-study { position: absolute; bottom: 7px; left: 7px; padding: 2px 4px; font-size: 9px; background: #f3eee4e6; color: #6b675f; }
        .sb-item-info { min-width: 0; }
        .sb-item h2 { font-size: clamp(27px, 2.7vw, 38px); font-weight: 400; line-height: 1.1; letter-spacing: -.02em; overflow-wrap: anywhere; }
        .sb-size { margin-top: 12px !important; font-size: 14px; }
        .sb-unit { color: #6b675f; font-size: 13px; margin-top: 8px !important; }
        .sb-item-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 16px; margin-top: 22px; font-size: 13px; }
        .sb-quantity { display: flex; align-items: center; border: 1px solid #170f0b44; }
        .sb-quantity button { display: grid; place-items: center; width: 44px; min-height: 44px; border: 0; background: transparent; color: #170f0b; }
        .sb-quantity button:hover:enabled { background: #213b400c; }
        .sb-quantity button:disabled { opacity: .3; cursor: default; }
        .sb-quantity output { min-width: 26px; text-align: center; font-size: 14px; font-variant-numeric: tabular-nums; padding-inline: 5px; }
        .sb-line-total { text-align: right; font-variant-numeric: tabular-nums; }
        .sb-line-total span { color: #6b675f; font-size: 12px; }
        .sb-line-total p { font-size: 16px; margin-top: 4px !important; }
        .sb-text-button { padding: 4px 0; border: 0; border-bottom: 1px solid currentColor; border-radius: 0; background: transparent; color: inherit; }
        .sb-reload { font-size: 13px; margin-top: 24px; }
        .sb-summary { background: linear-gradient(90deg, #130e0aee, #170e09a8), url("/threshold.webp") center 65% / cover; color: #f3eee4; padding: 30px; }
        .sb-summary .sa-kicker { font-size: 11px; color: #f3eee4bf; }
        .sb-summary h2 { font-size: 40px; line-height: 1; font-weight: 400; letter-spacing: -.02em; margin: 20px 0 30px !important; }
        .sb-summary dl { font-size: 14px; margin: 0; }
        .sb-summary dl div { display: flex; justify-content: space-between; align-items: baseline; gap: 18px; }
        .sb-summary dt { color: #f3eee4bf; }
        .sb-summary dd { margin: 0; }
        .sb-subtotal { margin-top: 24px; padding-top: 24px; border-top: 1px solid #f3eee433; }
        .sb-subtotal dd { font-size: 26px; color: #e4bb83; font-variant-numeric: tabular-nums; }
        .sb-checkout-note { color: #f3eee4bf; font-size: 13px; margin-top: 20px !important; }
        .sb-page .sb-checkout { color: #170f0b; }
        .sb-checkout { display: flex; justify-content: center; align-items: center; min-height: 54px; width: 100%; margin-top: 28px; border: 1px solid #f3eee4; padding: 15px; background: #f3eee4; color: #170f0b !important; font-size: 14px; text-align: center; }
        .sb-checkout:hover { background: #e4bb83; }
        .sb-checkout:disabled { cursor: default; }
        .sb-continue { margin-top: 20px; font-size: 13px; }
        .sb-notice { border-left: 2px solid #213b40; background: #213b4009; padding: 14px 18px; margin-bottom: 24px !important; font-size: 14px; }
        .sb-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
        .sb-save-error { margin-bottom: 24px !important; }
        .sb-state { min-height: 300px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 24px; padding: 40px; border: 1px solid #170f0b26; }
        .sb-state h2 { font-size: clamp(42px, 5vw, 64px); font-weight: 400; line-height: 1; letter-spacing: -.03em; }
        .sb-state-actions { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
        .sb-empty { text-align: center; align-items: center; padding: 54px 24px; }
        .sb-empty-symbol { width: 100px; color: #213b40; margin-bottom: 12px; }
        .sb-empty-symbol svg { display: block; width: 100%; height: auto; }
        .sb-help { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; font-size: 14px; color: #6b675f; margin-top: 44px; }
        .sb-help a { color: #170f0b; }
        @media (max-width: 1120px) { .sb-grid { grid-template-columns: 1fr; } }
        @media (max-width: 620px) { .sb-item { grid-template-columns: 84px minmax(0, 1fr); gap: 20px; } .sb-image { width: 84px; } .sb-line-total { grid-column: 2; text-align: left; } .sb-summary { padding: 26px; } .sb-state { padding: 30px 24px; } .sb-heading .sa-title { font-size: 72px; } .sb-item h2 { font-size: 30px; } .sb-item-actions { gap: 12px; } .sb-quantity button { width: 40px; } }
      `}</style>
    </div>
  );
}
