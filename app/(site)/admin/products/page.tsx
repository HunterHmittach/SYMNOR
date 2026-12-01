"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import supabase from "@/lib/supabase";

type Product = { id: string; name: string; description: string | null; image_url: string | null; price: number | null; category: string | null };
type Filters = { q: string; category: string; check: string; sort: string; size: number; page: number };
type Catalogue = {
  role: "owner" | "operations"; viewer_email: string; generated_at: string;
  page: number; pages: number; page_size: number; total: number;
  query: string; category: string; check: string; sort: string;
  summary: { total: number; missing_image: number; review_price: number; categories: number };
  categories: string[]; products: Product[];
};
const defaults: Filters = { q: "", category: "", check: "all", sort: "newest", size: 25, page: 1 };
const checkLabels: Record<string, string> = { all: "All information", missing_image: "Missing main image", missing_description: "Missing description", missing_category: "Missing category", review_price: "Price needs review" };
const sortLabels: Record<string, string> = { newest: "Newest ID first", name: "Name A–Z", price_low: "Price: low to high", price_high: "Price: high to low" };
const money = (value: number | null) => value === null || !Number.isFinite(Number(value)) ? "Unavailable" : new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" }).format(Number(value));
const count = (value: number) => new Intl.NumberFormat("en-GB").format(value);
const date = (value: string) => !Number.isFinite(Date.parse(value)) ? "Unavailable" : new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
function safeImage(value: string | null) {
  if (!value || value.includes("\\")) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : null; } catch { return null; }
}
function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  const url = safeImage(product.image_url);
  return <div className="product-image">{url && !failed ? <img src={url} alt={product.name} loading="lazy" width="64" height="80" referrerPolicy="no-referrer" onError={() => setFailed(true)} /> : <span aria-label={product.image_url ? "Image unavailable" : "No main image"}><Icon name="products" size={24} /></span>}</div>;
}
function validCatalogue(value: Catalogue): boolean {
  return !!value && ["owner", "operations"].includes(value.role) && Array.isArray(value.products) && value.products.length <= 50
    && value.products.every(p => p && typeof p.id === "string" && /^[1-9]\d{0,18}$/.test(p.id) && typeof p.name === "string" && (p.price === null || typeof p.price === "number") && [p.image_url, p.description, p.category].every(x => x === null || typeof x === "string"))
    && Number.isSafeInteger(value.page) && value.page >= 1 && Number.isSafeInteger(value.pages) && value.pages >= value.page
    && [25, 50].includes(value.page_size) && Number.isSafeInteger(value.total) && value.total >= 0
    && !!value.summary && [value.summary.total, value.summary.missing_image, value.summary.review_price, value.summary.categories].every(n => Number.isSafeInteger(n) && n >= 0)
    && Array.isArray(value.categories) && value.categories.every(c => typeof c === "string")
    && typeof value.viewer_email === "string" && typeof value.generated_at === "string" && typeof value.query === "string" && typeof value.category === "string"
    && Object.hasOwn(checkLabels, value.check) && Object.hasOwn(sortLabels, value.sort);
}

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

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    overview: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    orders: <><path d="M7 3h10v4H7zM5 5H3v16h18V5h-2M7 12h10M7 16h6" /></>,
    products: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9M7 5l10 6" /></>,
    team: <><circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5" /></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M6 6a8 8 0 0 1 13 3M5 15a8 8 0 0 0 13 3" /></>,
    shop: <><path d="M3 10h18l-2-6H5l-2 6ZM4 10v11h16V10M9 21v-7h6v7" /></>,
    search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
    logout: <><path d="M10 3H4v18h6M10 12h11m-4-4 4 4-4 4" /></>,
    chevron: <path d="m8 10 4 4 4-4" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.overview}</svg>;
}

export default function AdminProductsPage() {
  const [data, setData] = useState<Catalogue | null>(null);
  const [filters, setFilters] = useState<Filters>({ ...defaults });
  const [draft, setDraft] = useState<Filters>({ ...defaults });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [access, setAccess] = useState<"unknown" | "allowed" | "signin" | "denied">("unknown");
  const [view, setView] = useState<"table" | "grid">("table");
  const [revision, setRevision] = useState(0);
  const generation = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const sessionUser = useRef<string | null>(null);

  const clearPrivateData = useCallback((mode: "signin" | "denied") => {
    ++generation.current; controller.current?.abort();
    setData(null); setDraft({ ...defaults });
    setFilters(previous => Object.keys(defaults).every(key => previous[key as keyof Filters] === defaults[key as keyof Filters]) ? previous : { ...defaults });
    setError(""); setLoading(false); setAccess(mode);
  }, []);

  const load = useCallback(async () => {
    const request = ++generation.current;
    controller.current?.abort();
    const abort = new AbortController(); controller.current = abort;
    setLoading(true); setError("");
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (abort.signal.aborted || request !== generation.current) return;
      if (sessionError) throw new Error("Your session could not be checked. Please retry.");
      if (!sessionData.session) { clearPrivateData("signin"); return; }
      if (sessionUser.current && sessionUser.current !== sessionData.session.user.id) { clearPrivateData("signin"); return; }
      sessionUser.current = sessionData.session.user.id;
      const query = new URLSearchParams({ page: String(filters.page), size: String(filters.size), q: filters.q, category: filters.category, check: filters.check, sort: filters.sort });
      const response = await fetch(`/api/admin/products?${query}`, { headers: { Authorization: `Bearer ${sessionData.session.access_token}` }, cache: "no-store", signal: abort.signal });
      const result = await response.json();
      if (abort.signal.aborted || request !== generation.current) return;
      if (response.status === 401 || response.status === 403) { clearPrivateData(response.status === 401 ? "signin" : "denied"); return; }
      if (!response.ok) throw new Error(result.error || "The products could not be loaded.");
      if (!validCatalogue(result)) throw new Error("The catalogue returned an unexpected response. Please retry.");
      setData(result); setAccess("allowed");
    } catch (caught) {
      if (!abort.signal.aborted && request === generation.current) setError(caught instanceof Error ? caught.message : "The products could not be loaded.");
    } finally {
      if (!abort.signal.aborted && request === generation.current) setLoading(false);
    }
  }, [filters, clearPrivateData]);

  useEffect(() => { void load(); return () => { ++generation.current; controller.current?.abort(); }; }, [load, revision]);
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session || event === "SIGNED_OUT") { sessionUser.current = null; clearPrivateData("signin"); }
      else if (sessionUser.current && session.user.id !== sessionUser.current) { clearPrivateData("signin"); sessionUser.current = session.user.id; setRevision(v => v + 1); }
      else if (event === "SIGNED_IN") { sessionUser.current = session.user.id; setRevision(v => v + 1); }
    });
    return () => listener.subscription.unsubscribe();
  }, [clearPrivateData]);

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilters({ ...draft, q: draft.q.trim(), page: 1 });
  }
  function reset() { setDraft({ ...defaults }); setFilters({ ...defaults }); }
  async function logout() {
    ++generation.current; controller.current?.abort(); setData(null); setLoading(true);
    try {
      const { error: logoutError } = await supabase.auth.signOut();
      if (logoutError) throw logoutError;
      clearPrivateData("signin");
    } catch { setError("Sign out could not be completed. Please retry."); setLoading(false); }
  }
  const ownerActions = data?.role === "owner" && !loading && !error && access === "allowed";
  const stale = !!data && (loading || !!error);
  const activeFilters = !!data && !!(data.query || data.category || data.check !== "all");

  function actions(product: Product) {
    return ownerActions ? <Link className="text-button" href={`/admin/products/${product.id}/edit`} aria-label={`Edit ${product.name}`}>Edit product <span aria-hidden="true">↗</span></Link> : <span className="muted">Read only</span>;
  }
  function checksFor(product: Product) {
    const notes = [!product.image_url && "Image missing", !product.description && "Description missing", !product.category && "Category missing", (product.price === null || product.price <= 0) && "Review price"].filter(Boolean);
    return <div className="checks">{notes.length ? notes.map(note => <span className="badge amber" key={String(note)}>{note}</span>) : <span className="badge green">Core details present</span>}</div>;
  }

  return <main className="symnor-products">
    <div className="admin-shell">
      <aside className="sidebar">
        <div className="workspace-brand"><span className="brand-mark"><SymnorSymbol /></span><div><span className="wordmark"><SymnorWordmark /></span><span className="workspace-label">Brand workspace</span></div></div>
        <p className="nav-label">Workspace</p>
        <nav className="workspace-nav" aria-label="Workspace">
          <Link className="nav-item" href="/admin"><Icon name="overview" />Overview</Link>
          <Link className="nav-item" href="/admin/orders"><Icon name="orders" />Orders</Link>
          <Link className="nav-item selected" href="/admin/products" aria-current="page"><Icon name="products" />Products</Link>
        </nav>
        <div className="sidebar-bottom">
          <div className="chapter"><span>The First Wing</span><strong>A symphony of light.</strong><p>Tangier / Amsterdam</p></div>
          <Link className="nav-item" href="/shop"><Icon name="shop" />View storefront</Link>
          <button type="button" className="nav-item" onClick={logout}><Icon name="logout" />Sign out</button>
        </div>
      </aside>
      <div className="workspace-main">
        <header className="workspace-header"><span className="breadcrumb">Workspace <span>/</span> Products</span>{data && <div className="viewer"><span>{data.viewer_email}</span><b>{data.role === "owner" ? "Owner" : "Operations"}</b></div>}</header>
        <div className="workspace-body">
          <div className="page-heading"><div><p className="eyebrow">SYMNOR / Product workspace</p><h1>Every piece.</h1><p className="intro">Keep your catalogue clear, complete and easy to manage.</p></div><div className="heading-actions"><button type="button" className="button" disabled={loading} onClick={() => setRevision(v => v + 1)}><Icon name="refresh" size={17} />{loading ? "Refreshing…" : "Refresh"}</button>{ownerActions && <Link className="button primary" href="/admin/products/new">+ New product</Link>}</div></div>
          <div className="update-line"><span>{data ? `Updated ${date(data.generated_at)}` : "Product catalogue"}</span><span>Amsterdam time · EUR</span></div>
          {error && <div role="alert" className="notice error"><span>{error}{data && " Showing the previous results."}</span><button type="button" className="text-button" onClick={() => setRevision(v => v + 1)}>Retry</button></div>}
          {access === "signin" ? <section className="panel access-state"><Icon name="lock" size={28} /><h2>Sign in to your workspace.</h2><p>Use an account with product access.</p><Link className="button primary" href="/admin/login">Sign in</Link></section>
          : access === "denied" ? <section className="panel access-state"><Icon name="lock" size={28} /><h2>Product access required.</h2><p>Your account does not have permission to view this catalogue. Contact the workspace owner.</p><Link className="button" href="/admin">Back to workspace</Link></section>
          : !data ? <section className="panel empty" aria-live="polite">{loading ? "Loading your catalogue…" : "The catalogue is unavailable. Use Retry to load it again."}</section>
          : <>
            <section className="metrics" aria-label="Entire catalogue">
              {[{ title: "Catalogue records", value: data.summary.total, note: "Across the entire catalogue" }, { title: "Missing main image", value: data.summary.missing_image, note: "No main image saved" }, { title: "Price needs review", value: data.summary.review_price, note: "Missing, invalid or zero price" }, { title: "Categories", value: data.summary.categories, note: "Distinct category names" }].map(metric => <article className="metric" key={metric.title}><p>{metric.title}</p><strong>{count(metric.value)}</strong><span>{metric.note}</span></article>)}
            </section>
            <section className="panel catalogue" aria-busy={loading}>
              <div className="panel-heading"><div><h2>Product register</h2><p>Search your catalogue · review the details behind each piece</p></div><div className="view-toggle" role="group" aria-label="Catalogue view"><button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>List</button><button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</button></div></div>
              <form className="product-filters" onSubmit={apply}>
                <label className="search"><Icon name="search" size={18} /><input aria-label="Search products" value={draft.q} maxLength={120} placeholder="Product name, category or ID…" onChange={event => setDraft({ ...draft, q: event.target.value })} /></label>
                <select aria-label="Category" value={draft.category} onChange={event => setDraft({ ...draft, category: event.target.value })}><option value="">All categories</option>{data.categories.map(category => <option value={category} key={category}>{category}</option>)}</select>
                <select aria-label="Information check" value={draft.check} onChange={event => setDraft({ ...draft, check: event.target.value })}>{Object.entries(checkLabels).map(([value, name]) => <option value={value} key={value}>{name}</option>)}</select>
                <select aria-label="Sort products" value={draft.sort} onChange={event => setDraft({ ...draft, sort: event.target.value })}>{Object.entries(sortLabels).map(([value, name]) => <option value={value} key={value}>{name}</option>)}</select>
                <select aria-label="Products per page" value={draft.size} onChange={event => setDraft({ ...draft, size: Number(event.target.value) })}><option value={25}>25 per page</option><option value={50}>50 per page</option></select>
                <button className="button primary" type="submit" disabled={loading}>Apply filters</button><button className="text-button" type="button" onClick={reset} disabled={loading}>Reset</button>
              </form>
              <div className="applied-filters" aria-live="polite"><span>{count(data.total)} matching {data.total === 1 ? "product" : "products"}</span>{data.query && <span>Search: {data.query}</span>}{data.category && <span>Category: {data.category}</span>}{data.check !== "all" && <span>{checkLabels[data.check]}</span>}<span>{sortLabels[data.sort]}</span>{stale && <span className="stale-chip">{loading ? "Refreshing results…" : "Previous results"}</span>}</div>
              {!data.products.length ? <div className="empty"><h2>{activeFilters ? "No products match these filters." : "Your catalogue starts here."}</h2><p>{activeFilters ? "Try a different search or reset the filters." : "Add your first product to organise its details."}</p>{activeFilters && <button className="button" type="button" onClick={reset}>Reset filters</button>}</div>
              : view === "table" ? <div className="table-scroll"><table><caption className="sr-only">Products matching the applied filters, page {data.page} of {data.pages}</caption><thead><tr><th scope="col">Piece</th><th scope="col">Category</th><th scope="col">Price</th><th scope="col">Information checks</th><th scope="col">Manage</th></tr></thead><tbody>{data.products.map(product => <tr key={product.id}><td><div className="product-cell"><ProductImage key={`${product.id}-${product.image_url}`} product={product} /><div><strong>{product.name}</strong><span>Product #{product.id}</span></div></div></td><td>{product.category || <span className="muted">Uncategorised</span>}</td><td className="price">{money(product.price)}</td><td>{checksFor(product)}</td><td>{actions(product)}</td></tr>)}</tbody></table></div>
              : <div className="product-grid">{data.products.map(product => <article className="product-card" key={product.id}><ProductImage key={`${product.id}-${product.image_url}`} product={product} /><div className="card-body"><p className="card-category">{product.category || "Uncategorised"} · #{product.id}</p><div className="card-title"><h3>{product.name}</h3><span>{money(product.price)}</span></div><p className="description">{product.description || "No description saved."}</p>{checksFor(product)}<div className="card-actions">{actions(product)}</div></div></article>)}</div>}
              <div className="pagination"><span>{data.total ? `${count((data.page - 1) * data.page_size + 1)}–${count(Math.min(data.page * data.page_size, data.total))} of ${count(data.total)}` : "0 products"}</span><div><button className="button" type="button" disabled={loading || !!error || data.page <= 1} onClick={() => setFilters({ ...filters, page: data.page - 1 })}>Previous</button><span>Page {count(data.page)} of {count(data.pages)}</span><button className="button" type="button" disabled={loading || !!error || data.page >= data.pages} onClick={() => setFilters({ ...filters, page: data.page + 1 })}>Next</button></div></div>
              <p className="section-note">Information checks cover saved product details. They do not confirm image availability, stock levels or storefront publication.</p>
            </section>
          </>}
          <footer className="workspace-footer"><span>SYMNOR / Brand workspace</span><span>Tangier / Amsterdam</span></footer>
        </div>
      </div>
    </div>
    <style>{`
.symnor-products{--ink:#17261f;--muted:#667468;--green:#24463d;--line:#dce0d4;--gold:#dcc16a;background:#f3f2ea;color:var(--ink);font:14px/1.6 Arial,Helvetica,sans-serif;min-height:100vh;padding-top:83px}.symnor-products *{box-sizing:border-box}.symnor-products :is(p,h1,h2,h3){margin:0}.symnor-products a{color:inherit;text-decoration:none}.symnor-products button,.symnor-products select,.symnor-products input{font:inherit}.symnor-products button{cursor:pointer}.symnor-products button:disabled{cursor:default;opacity:.5}.symnor-products :is(a,button,input,select):focus-visible{outline:2px solid #9c762b;outline-offset:3px}.symnor-products .admin-shell{display:grid;grid-template-columns:244px minmax(0,1fr);min-height:calc(100vh - 83px)}.symnor-products .sidebar{background:#14231d;color:#eef0e5;padding:32px 20px 20px;position:sticky;top:83px;height:calc(100vh - 83px);display:flex;flex-direction:column;overflow:auto}.symnor-products .workspace-brand{display:flex;align-items:center;gap:12px;padding:0 10px 38px}.symnor-products .brand-mark{display:grid;place-items:center;width:32px;color:var(--gold)}.symnor-products .brand-mark svg,.symnor-products .wordmark svg{display:block;width:100%;height:auto}.symnor-products .wordmark{display:block;width:100px}.symnor-products .workspace-label{display:block;font-size:12px;color:#b1beb5;margin-top:3px}.symnor-products .nav-label{font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:#a9b5ad;padding:0 12px;margin-bottom:12px}.symnor-products .workspace-nav{display:grid;gap:5px}.symnor-products .nav-item{width:100%;display:flex;align-items:center;gap:12px;padding:13px 12px;border:0;background:transparent;color:#c2cdc4;text-align:left;font-size:14px;border-radius:4px}.symnor-products .nav-item:hover{background:#263a31;color:white}.symnor-products .nav-item.selected{background:#314b40;color:#fff}.symnor-products .nav-item.selected svg{color:var(--gold)}.symnor-products .sidebar-bottom{margin-top:auto;padding-top:32px}.symnor-products .chapter{padding:24px 12px;border-top:1px solid #3e4c44;margin-bottom:16px}.symnor-products .chapter>span{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}.symnor-products .chapter strong{display:block;font:italic 23px/1.25 Georgia,serif;margin:12px 0}.symnor-products .chapter p{font-size:12px;color:#b4beb7}.symnor-products .workspace-main{min-width:0}.symnor-products .workspace-header{min-height:78px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:20px;padding:18px 38px;background:#faf9f3}.symnor-products .breadcrumb{color:var(--muted)}.symnor-products .breadcrumb>span{margin:0 16px;color:#9aa495}.symnor-products .viewer{display:flex;gap:12px;align-items:center;font-size:12px;color:var(--muted)}.symnor-products .viewer b{font-weight:400;border:1px solid #cdd7c5;border-radius:4px;background:#eef0e7;padding:4px 11px;color:var(--green)}.symnor-products .workspace-body{padding:36px 38px 24px;max-width:1800px;margin:auto}.symnor-products .page-heading{display:flex;justify-content:space-between;align-items:center;gap:24px}.symnor-products .eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:.15em;color:var(--muted);margin-bottom:10px}.symnor-products h1{font:64px/1.1 Georgia,serif;letter-spacing:-.045em}.symnor-products .intro{color:var(--muted);margin-top:16px}.symnor-products .heading-actions{display:flex;gap:10px;flex-shrink:0}.symnor-products .button{display:inline-flex;justify-content:center;align-items:center;gap:10px;border:1px solid #cdd2c8;border-radius:4px;background:#faf9f3;padding:11px 16px;min-height:44px;color:var(--ink);font-size:14px;white-space:nowrap}.symnor-products .button:hover{background:#ebeee4}.symnor-products .button.primary{background:var(--green);border-color:var(--green);color:white}.symnor-products .button.primary:hover{background:#18392f}.symnor-products .text-button{background:none;border:0;padding:0;color:var(--green);text-decoration:underline;text-underline-offset:4px;white-space:nowrap;font-size:13px;min-height:36px;display:inline-flex;align-items:center;gap:7px}.symnor-products .update-line{display:flex;justify-content:space-between;gap:18px;color:var(--muted);font-size:12px;margin:26px 0 20px}.symnor-products .metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:22px}.symnor-products .metric{padding:22px;border:1px solid var(--line);border-radius:5px;background:#fbfaf4}.symnor-products .metric>p{font-size:14px;color:#495c4b}.symnor-products .metric>strong{display:block;font-weight:400;font-size:36px;line-height:1.2;margin:20px 0 16px;letter-spacing:-.045em}.symnor-products .metric>span{font-size:12px;color:var(--muted)}.symnor-products .panel{border:1px solid var(--line);border-radius:5px;background:#fbfaf4;overflow:hidden}.symnor-products .panel-heading{padding:24px;display:flex;justify-content:space-between;align-items:center;gap:18px}.symnor-products .panel-heading h2{font-size:19px;font-weight:400;letter-spacing:-.03em}.symnor-products .panel-heading p{color:var(--muted);font-size:12px;margin-top:6px}.symnor-products .view-toggle{display:flex;border:1px solid #cdd2c8;border-radius:4px;overflow:hidden}.symnor-products .view-toggle button{padding:7px 12px;min-height:38px;border:0;background:transparent;color:var(--muted)}.symnor-products .view-toggle button[aria-pressed=true]{background:#e5ebdf;color:var(--ink)}.symnor-products .product-filters{display:flex;flex-wrap:wrap;gap:10px;padding:0 24px 18px}.symnor-products .search{display:flex;align-items:center;gap:10px;border:1px solid #cdd2c8;border-radius:4px;background:#fffef9;padding:0 12px;flex:1 1 270px;color:var(--muted)}.symnor-products .search input{padding:11px 0;width:100%;min-width:0;border:0;background:transparent;color:var(--ink);outline:0}.symnor-products .search:focus-within{outline:2px solid #9c762b;outline-offset:2px}.symnor-products .product-filters select{padding:9px 30px 9px 12px;border:1px solid #cdd2c8;border-radius:4px;background:#fffef9;max-width:230px;color:var(--ink)}.symnor-products .applied-filters{display:flex;gap:8px;flex-wrap:wrap;padding:0 24px 20px;font-size:12px}.symnor-products .applied-filters>span{background:#ecede4;border:1px solid #dfe3d6;border-radius:3px;padding:4px 9px;overflow-wrap:anywhere;max-width:100%}.symnor-products .applied-filters .stale-chip{background:#f4edd7;color:#796128;border-color:#e9dfbd}.symnor-products .table-scroll{overflow:auto}.symnor-products table{border-collapse:collapse;width:100%;min-width:850px;text-align:left}.symnor-products :is(td,th){border-top:1px solid var(--line);padding:18px 24px;vertical-align:middle}.symnor-products th{font-weight:400;font-size:12px;color:var(--muted);background:#f3f4eb}.symnor-products tbody tr:hover{background:#f3f5eb}.symnor-products .product-cell{display:flex;align-items:center;gap:14px;min-width:220px}.symnor-products .product-cell strong{display:block;font-size:14px;font-weight:500;overflow-wrap:anywhere}.symnor-products .product-cell>div>span{display:block;font-size:12px;color:var(--muted);margin-top:4px}.symnor-products .product-image{height:80px;width:64px;background:#e8e9df;border-radius:3px;flex-shrink:0;overflow:hidden;display:grid;place-items:center;color:#788472}.symnor-products .product-image img{display:block;width:100%;height:100%;object-fit:cover}.symnor-products .muted{color:var(--muted);font-size:12px}.symnor-products .price{white-space:nowrap}.symnor-products .checks{display:flex;flex-wrap:wrap;gap:6px;max-width:280px}.symnor-products .badge{font-size:11px;padding:3px 7px;border:1px solid;border-radius:3px;white-space:nowrap}.symnor-products .badge.amber{background:#f4edd7;color:#7a5d19;border-color:#e9dfbd}.symnor-products .badge.green{background:#e7eddf;color:#486333;border-color:#d5dfc7}.symnor-products .product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;padding:0 24px 24px}.symnor-products .product-card{border:1px solid var(--line);border-radius:4px;overflow:hidden;min-width:0}.symnor-products .product-card>.product-image{width:100%;height:auto;aspect-ratio:4/4.5;border-radius:0}.symnor-products .product-card>.product-image>span svg{width:42px;height:42px}.symnor-products .card-body{padding:20px}.symnor-products .card-category{color:var(--muted);font-size:11px;overflow-wrap:anywhere}.symnor-products .card-title{display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-top:8px}.symnor-products .card-title h3{font:23px/1.25 Georgia,serif;overflow-wrap:anywhere}.symnor-products .card-title>span{font-size:13px;white-space:nowrap}.symnor-products .description{font-size:13px;color:var(--muted);margin:14px 0;overflow-wrap:anywhere}.symnor-products .card-actions{margin-top:15px}.symnor-products .pagination{display:flex;justify-content:space-between;align-items:center;gap:18px;padding:20px 24px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}.symnor-products .pagination>div{display:flex;align-items:center;gap:16px}.symnor-products .pagination .button{min-height:38px;padding:8px 13px}.symnor-products .section-note{font-size:12px;color:var(--muted);padding:18px 24px;border-top:1px solid var(--line)}.symnor-products .empty{padding:60px 24px;text-align:center;color:var(--muted)}.symnor-products .empty h2{font:30px Georgia,serif;color:var(--ink);margin-bottom:14px}.symnor-products .empty .button{margin-top:20px}.symnor-products .notice{display:flex;justify-content:space-between;gap:16px;border:1px solid #e5c7bb;background:#fbede7;color:#823e2b;padding:16px 18px;border-radius:4px;margin-bottom:22px}.symnor-products .notice .text-button{color:inherit}.symnor-products .access-state{padding:55px 25px;display:flex;align-items:center;flex-direction:column;gap:18px;text-align:center}.symnor-products .access-state h2{font:32px Georgia,serif}.symnor-products .access-state p{color:var(--muted);max-width:460px}.symnor-products .workspace-footer{display:flex;justify-content:space-between;gap:18px;margin-top:32px;border-top:1px solid var(--line);padding-top:24px;color:var(--muted);font-size:12px}.symnor-products .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media(max-width:1250px){.symnor-products .admin-shell{grid-template-columns:210px minmax(0,1fr)}.symnor-products .workspace-body{padding:30px 24px}.symnor-products .workspace-header{padding:18px 24px}.symnor-products .metric{padding:20px 16px}.symnor-products .product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:950px){.symnor-products .admin-shell{display:block}.symnor-products .sidebar{position:static;height:auto;padding:14px 16px;display:block;overflow:visible}.symnor-products .workspace-brand,.symnor-products .nav-label,.symnor-products .chapter{display:none}.symnor-products .workspace-nav{display:flex;overflow:auto;gap:5px}.symnor-products .nav-item{width:auto;white-space:nowrap;padding:11px 13px;flex-shrink:0}.symnor-products .sidebar-bottom{margin:10px 0 0;padding:6px 0 0;border-top:1px solid #3e4c44;display:flex;justify-content:space-between}.symnor-products .sidebar-bottom .nav-item{font-size:12px}.symnor-products .metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.symnor-products .viewer>span{max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.symnor-products .page-heading{align-items:flex-start}.symnor-products h1{font-size:52px}}
@media(max-width:600px){.symnor-products .workspace-header{padding:14px 18px;min-height:62px}.symnor-products .viewer>span{display:none}.symnor-products .workspace-body{padding:27px 16px 20px}.symnor-products .page-heading{display:block}.symnor-products h1{font-size:42px}.symnor-products .heading-actions{margin-top:22px}.symnor-products .metrics{gap:10px}.symnor-products .metric{padding:18px 14px}.symnor-products .metric>strong{font-size:30px;margin:14px 0 10px}.symnor-products .metric>span{font-size:11px}.symnor-products .panel-heading{padding:20px 18px}.symnor-products .product-filters{padding:0 18px 18px;display:grid;grid-template-columns:1fr 1fr}.symnor-products .product-filters .search{grid-column:1/-1}.symnor-products .product-filters select{max-width:100%;min-width:0;width:100%}.symnor-products .product-filters .primary{grid-column:1/-1}.symnor-products .applied-filters{padding:0 18px 18px}.symnor-products .product-grid{grid-template-columns:1fr;padding:0 18px 20px}.symnor-products .product-card>.product-image{aspect-ratio:4/3;max-height:350px}.symnor-products .pagination{flex-direction:column;align-items:flex-start;padding:18px}.symnor-products .pagination>div{width:100%;justify-content:space-between;gap:8px}.symnor-products .pagination .button{font-size:12px}.symnor-products .section-note{padding:18px}.symnor-products .workspace-footer{flex-wrap:wrap}.symnor-products .notice{font-size:13px}}
@media(prefers-reduced-motion:reduce){.symnor-products *{scroll-behavior:auto!important;transition:none!important}}
`}</style>
  </main>;
}
