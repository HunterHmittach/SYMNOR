"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import supabase from "@/lib/supabase";
import { COLLECTION, GarmentDrawing } from "../../shop/first-wing";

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

type WishlistItem = {
  id: number;
  product_id: number | null;
  product_name: string | null;
  product_image: string | null;
  price: number | string | null;
};

const euro = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" });

function savedPrice(value: WishlistItem["price"]) {
  if (value == null || (typeof value === "string" && !value.trim())) return "Price unavailable";
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? euro.format(price) : "Price unavailable";
}

function collectionPiece(item: WishlistItem) {
  const name = item.product_name?.trim().toLowerCase();
  return name ? COLLECTION.find((piece) => piece.name.toLowerCase() === name) : undefined;
}

function imageSource(value: string | null) {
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

function SavedImage({ item }: { item: WishlistItem }) {
  const [failed, setFailed] = useState(false);
  const source = imageSource(item.product_image);
  const piece = collectionPiece(item);
  return (
    <div className="sw-image">
      {source && !failed ? (
        // Saved product images may come from different hosts.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={source} alt={item.product_name || "Saved SYMNOR piece"} width={500} height={650} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : piece ? <><GarmentDrawing piece={piece} /><span className="sw-study">Design study</span></>
        : <div className="sw-image-placeholder"><SymnorSymbol /><span>Image unavailable</span></div>}
    </div>
  );
}

export default function WishlistPage() {
  const router = useRouter();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error" | "redirecting">("loading");
  const [email, setEmail] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [removingIds, setRemovingIds] = useState<number[]>([]);
  const [itemErrors, setItemErrors] = useState<Record<number, string>>({});
  const [notice, setNotice] = useState("");
  const ownerRef = useRef<string | null>(null);
  const generationRef = useRef(0);
  const pendingRef = useRef(new Set<number>());
  const deletionControllersRef = useRef(new Map<number, AbortController>());
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const generation = ++generationRef.current;
    ownerRef.current = null;
    const controller = new AbortController();
    const isCurrent = () => generationRef.current === generation;

    function cancelDeletes() {
      deletionControllersRef.current.forEach((request) => request.abort());
      deletionControllersRef.current.clear();
      pendingRef.current.clear();
    }

    function redirectToLogin() {
      if (!isCurrent()) return;
      generationRef.current += 1;
      ownerRef.current = null;
      controller.abort();
      cancelDeletes();
      setItems([]);
      setEmail("");
      setRemovingIds([]);
      setItemErrors({});
      setNotice("");
      setStatus("redirecting");
      router.replace("/login");
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || (ownerRef.current && session?.user.id && session.user.id !== ownerRef.current)) redirectToLogin();
    });

    async function loadWishlist() {
      try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (!isCurrent()) return;
        if (authError) {
          if (authError.name === "AuthSessionMissingError" || authError.status === 401 || authError.status === 403) redirectToLogin();
          else setStatus("error");
          return;
        }
        const user = authData.user;
        if (!user) { redirectToLogin(); return; }
        ownerRef.current = user.id;
        setEmail(user.email || "");

        const { data, error } = await supabase.from("wishlists")
          .select("id, product_id, product_name, product_image, price")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .abortSignal(controller.signal);

        if (!isCurrent()) return;
        if (error) { setItems([]); setStatus("error"); return; }
        setItems(Array.from(new Map(((data || []) as WishlistItem[]).map((item) => [item.id, item])).values()));
        setStatus("ready");
      } catch {
        if (isCurrent()) { setItems([]); setStatus("error"); }
      }
    }

    void loadWishlist();
    return () => {
      if (isCurrent()) {
        generationRef.current += 1;
        ownerRef.current = null;
      }
      controller.abort();
      cancelDeletes();
      listener.subscription.unsubscribe();
    };
  }, [router, attempt]);

  function reload() {
    if (pendingRef.current.size) return;
    setStatus("loading");
    setItemErrors({});
    setNotice("");
    setAttempt((current) => current + 1);
  }

  async function removeFromWishlist(item: WishlistItem, button: HTMLButtonElement) {
    const ownerId = ownerRef.current;
    if (!ownerId || status !== "ready" || pendingRef.current.has(item.id)) return;
    const generation = generationRef.current;
    const isCurrent = () => generationRef.current === generation && ownerRef.current === ownerId;
    const restoreFocus = document.activeElement === button;
    const controller = new AbortController();
    pendingRef.current.add(item.id);
    deletionControllersRef.current.set(item.id, controller);
    setRemovingIds((current) => [...current, item.id]);
    setItemErrors((current) => { const next = { ...current }; delete next[item.id]; return next; });
    setNotice("");

    try {
      // RLS must enforce ownership; both filters also scope this request.
      const { data, error } = await supabase.from("wishlists").delete()
        .eq("id", item.id).eq("user_id", ownerId).select("id")
        .abortSignal(controller.signal);
      if (!isCurrent()) return;
      if (error || !data?.some((row: { id: number }) => row.id === item.id)) {
        setItemErrors((current) => ({ ...current, [item.id]: "We could not confirm removal. Try again or refresh your saved pieces." }));
        return;
      }
      setItems((current) => current.filter((saved) => saved.id !== item.id));
      setNotice(`${item.product_name?.trim() || "The piece"} was removed from your wishlist.`);
      if (restoreFocus) window.requestAnimationFrame(() => {
        if (isCurrent()) headingRef.current?.focus({ preventScroll: true });
      });
    } catch {
      if (isCurrent()) setItemErrors((current) => ({ ...current, [item.id]: "We could not connect. Please try removing this piece again." }));
    } finally {
      if (isCurrent()) {
        pendingRef.current.delete(item.id);
        deletionControllersRef.current.delete(item.id);
        setRemovingIds((current) => current.filter((id) => id !== item.id));
      }
    }
  }

  return (
    <div className={`sa-page ${bodyFont.className}`}>
      <main>
        <section className="sw-heading" aria-labelledby="wishlist-title">
          <Link href="/account" className="sa-link sw-back">Back to account</Link>
          <div className="sw-heading-row"><div><p className="sa-kicker">Your SYMNOR account</p><h1 id="wishlist-title" ref={headingRef} tabIndex={-1} className={`sa-title ${displayFont.className}`}>Saved pieces.</h1><p className="sa-text">The pieces you want to return to.</p></div><Link href="/shop" className="sa-button">Explore Chapter 01</Link></div>
          {email && <p className="sw-email">Signed in as <span>{email}</span></p>}
        </section>

        <section className="sw-content" aria-label="Wishlist" aria-busy={status === "loading"}>
          <p role="status" className={notice ? "sw-notice" : "sw-sr-only"}>{notice}</p>
          {status === "loading" || status === "redirecting" ? <div className="sw-state"><p role="status">{status === "redirecting" ? "Taking you to sign in…" : "Loading your saved pieces…"}</p></div>
            : status === "error" ? <div className="sw-state"><h2 className={displayFont.className}>A moment, please.</h2><p role="alert" className="sa-text">We could not load your wishlist. Please try again.</p><button type="button" className="sa-button" onClick={reload}>Try again</button></div>
            : items.length === 0 ? <div className="sw-state sw-empty"><div className="sw-empty-symbol"><SymnorSymbol /></div><p className="sa-kicker">Your wishlist</p><h2 className={displayFont.className}>Keep what moves you.</h2><p className="sa-text">Your saved pieces will appear here.</p><Link href="/shop" className="sa-button">Discover The First Wing</Link></div>
            : <>
              <div className="sw-toolbar"><p>{items.length} saved {items.length === 1 ? "piece" : "pieces"}</p><button type="button" className="sa-link sw-text-button" disabled={removingIds.length > 0} onClick={reload}>Refresh saved pieces</button></div>
              <ul className="sw-grid">
                {items.map((item) => {
                  const piece = collectionPiece(item);
                  const name = item.product_name?.trim() || "Saved piece";
                  const href = piece ? `/shop/${piece.slug}` : "/shop";
                  const removing = removingIds.includes(item.id);
                  return (
                    <li key={item.id} className="sw-card">
                      <Link href={href} className="sw-image-link" aria-label={piece ? `View ${name}` : `Explore Chapter 01, saved item ${name}`}><SavedImage key={item.product_image || "unavailable"} item={item} /></Link>
                      <div className="sw-card-copy"><h2 className={displayFont.className}>{name}</h2><p className="sw-price">{savedPrice(item.price)}</p><div className="sw-actions"><Link className="sa-link" href={href}>{piece ? "View piece" : "Explore collection"}</Link><button type="button" disabled={removing} aria-label={removing ? `Removing ${name}` : `Remove ${name} from wishlist`} aria-describedby={itemErrors[item.id] ? `wishlist-error-${item.id}` : undefined} onClick={(event) => void removeFromWishlist(item, event.currentTarget)} className="sa-link sw-text-button">{removing ? "Removing…" : "Remove"}</button></div>
                        {itemErrors[item.id] && <p role="alert" id={`wishlist-error-${item.id}`} className="sw-item-error">{itemErrors[item.id]}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>}
          <div className="sw-help"><p>A question about your saved pieces?</p><Link href="/contact" className="sa-link">Contact SYMNOR</Link></div>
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


        .sw-heading { padding: 38px clamp(24px, 6vw, 96px) 44px; border-bottom: 1px solid #170f0b26; }
        .sw-back { font-size: 14px; margin-bottom: 44px; }
        .sw-heading-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 30px; }
        .sw-heading .sa-title { margin: 24px 0 !important; }
        .sw-heading .sa-button { flex-shrink: 0; }
        .sw-email { margin-top: 28px !important; color: #6b675f; font-size: 14px; overflow-wrap: anywhere; }
        .sw-email span { color: #170f0b; }
        .sw-content { min-height: 50vh; padding: 36px clamp(24px, 6vw, 96px) 64px; }
        .sw-toolbar { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 28px; font-size: 14px; color: #6b675f; }
        .sw-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 28px; list-style: none; padding: 0; margin: 0; }
        .sw-card { min-width: 0; }
        .sw-image-link { display: block; }
        .sw-image { position: relative; width: 100%; aspect-ratio: 10 / 13; overflow: hidden; background: #e7e2d8; }
        .sw-image img, .sw-image > svg { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .6s; }
        .sw-image-link:hover .sw-image img, .sw-image-link:hover .sw-image > svg { transform: scale(1.025); }
        .sw-image-placeholder { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 26px; height: 100%; color: #6b675f; font-size: 13px; }
        .sw-image-placeholder svg { width: 48%; height: auto; color: #213b40; }
        .sw-study { position: absolute; bottom: 16px; left: 16px; background: #f3eee4e6; padding: 4px 8px; font-size: 11px; color: #6b675f; }
        .sw-card-copy { padding-top: 22px; }
        .sw-card h2 { font-size: clamp(28px, 2.6vw, 38px); font-weight: 400; line-height: 1.1; letter-spacing: -.02em; overflow-wrap: anywhere; }
        .sw-price { margin-top: 14px !important; color: #6b675f; font-size: 15px; font-variant-numeric: tabular-nums; }
        .sw-actions { display: flex; justify-content: space-between; align-items: center; gap: 18px; margin-top: 18px; font-size: 13px; }
        .sw-text-button { border: 0; border-bottom: 1px solid currentColor; border-radius: 0; background: transparent; padding: 4px 0; color: inherit; }
        .sw-item-error { font-size: 13px; color: #842727; padding-top: 14px; }
        .sw-notice { border-left: 2px solid #213b40; background: #213b4009; padding: 14px 18px; margin-bottom: 24px !important; font-size: 14px; }
        .sw-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
        .sw-state { min-height: 300px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 22px; padding: 40px; border: 1px solid #170f0b26; }
        .sw-state h2 { font-size: clamp(42px, 5vw, 64px); font-weight: 400; line-height: 1; letter-spacing: -.03em; }
        .sw-empty { align-items: center; text-align: center; padding: 54px 24px; }
        .sw-empty-symbol { width: 100px; margin-bottom: 12px; color: #213b40; }
        .sw-empty-symbol svg { display: block; width: 100%; height: auto; }
        .sw-help { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; font-size: 14px; color: #6b675f; margin-top: 44px; }
        .sw-help a { color: #170f0b; }
        @media (max-width: 1000px) { .sw-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .sw-heading-row { flex-direction: column; align-items: flex-start; } }
        @media (max-width: 600px) { .sw-grid { grid-template-columns: 1fr; gap: 38px; } .sw-heading .sa-title { font-size: 64px; } .sw-card h2 { font-size: 36px; } .sw-toolbar { flex-wrap: wrap; } .sw-state { padding: 32px 24px; } .sw-back { margin-bottom: 30px; } }
      `}</style>
    </div>
  );
}
