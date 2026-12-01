"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import supabase from "@/lib/supabase";
import FulfilmentControls from "./components/FulfilmentControls";

type Order = { id: string; email: string | null; total: number | null; status: string; created_at: string | null; tracking_code: string | null; shipping_carrier: string | null };
type Filters = { q: string; status: string; period: string; size: number };
type OrderList = { role: 'owner' | 'operations'; viewer_email: string; generated_at: string; page: number; pages: number; page_size: number; total: number; query: string; status: string; period: string; summary: {to_fulfil:number;shipped:number;pending:number}; orders: Order[] };
type OrderDetail = { can_manage?:boolean; shipment?:{version:number;notification_requested:boolean;mail_status:string;sent_at:string|null}|null; role: 'owner' | 'operations'; generated_at: string; order: Order; items: {id:string;name:string;product_id:string|null;size:string|null;quantity:number|null;unit_price:number|null;line_total:number|null}[] };
const defaults: Filters = { q: '', status: 'all', period: 'all', size: 25 };
const statusOptions = ['all','to_fulfil','pending','paid','processing','shipped','fulfilled','delivered','completed','cancelled','refunded','failed'];
const money = (value: number | string | null | undefined) => value === null || value === undefined ? 'Unavailable' : new Intl.NumberFormat('en-GB',{style:'currency',currency:'EUR'}).format(Number(value));
const number = (value: number) => new Intl.NumberFormat('en-GB').format(value);
const date = (value: string | null, time = false) => !value || !Number.isFinite(Date.parse(value)) ? 'Unavailable' : new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',day:'numeric',month:'short',year:'numeric',...(time?{hour:'2-digit',minute:'2-digit'}:{})}).format(new Date(value));
const label = (value: string | null) => value === 'all' ? 'All statuses' : value === 'to_fulfil' ? 'To fulfil' : (value || 'pending').replaceAll('_',' ');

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
function Status({ value }: { value: string | null }) {
  const state = (value || "pending").toLowerCase();
  const tone = ['paid','processing'].includes(state) ? 'green' : ['shipped','fulfilled','delivered','completed'].includes(state) ? 'blue' : ['cancelled','failed','refunded'].includes(state) ? 'grey' : 'amber';
  return <span className={`status ${tone}`}>{label(value)}</span>;
}
function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="empty"><p className="empty-title">{title}</p>{children && <p>{children}</p>}</div>;
}
function Metric({ title, value, note }: { title: string; value: string; note: string }) {
  return <article className="metric"><p>{title}</p><strong>{value}</strong><span>{note}</span></article>;
}

export default function AdminOrdersPage() {
  const [data, setData] = useState<OrderList | null>(null);
  const [filters, setFilters] = useState<Filters & {page:number}>({...defaults,page:1});
  const [draft, setDraft] = useState<Filters>({...defaults});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [access, setAccess] = useState<'unknown'|'allowed'|'signin'|'denied'>('unknown');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<OrderDetail | null>(null);
  const [detailError, setDetailError] = useState('');
  const [detailLoading, setDetailLoading] = useState(false);
  const [revision, setRevision] = useState(0);
  const [actionNotice,setActionNotice] = useState('');
  const initialOrderHandled = useRef(false);
  const listGeneration = useRef(0);
  const listController = useRef<AbortController | null>(null);
  const detailGeneration = useRef(0);
  const detailController = useRef<AbortController | null>(null);
  const sessionUser = useRef<string | null>(null);
  const detailHeading = useRef<HTMLHeadingElement | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  function closeDetails(restoreFocus = true) {
    ++detailGeneration.current; detailController.current?.abort();
    setActionNotice(''); setSelectedId(null); setDetail(null); setDetailError(''); setDetailLoading(false);
    if (restoreFocus && opener.current?.isConnected) opener.current.focus();
  }
  function deny(mode: 'signin'|'denied') {
    ++listGeneration.current; listController.current?.abort();
    closeDetails(false); setData(null); setError(''); setLoading(false); setAccess(mode);
  }
  const load = useCallback(async () => {
    const generation = ++listGeneration.current;
    listController.current?.abort();
    const abort = new AbortController(); listController.current = abort;
    setLoading(true); setError('');
    try {
      const {data:sessionData,error:sessionError} = await supabase.auth.getSession();
      if (abort.signal.aborted || generation !== listGeneration.current) return;
      if (sessionError) throw new Error('Your session could not be checked. Please retry.');
      if (!sessionData.session) { deny('signin'); return; }
      if (sessionUser.current && sessionUser.current !== sessionData.session.user.id) { deny('signin'); return; }
      sessionUser.current = sessionData.session.user.id;
      const query = new URLSearchParams({page:String(filters.page),size:String(filters.size),q:filters.q,status:filters.status,period:filters.period});
      const response = await fetch(`/api/admin/orders?${query}`,{headers:{Authorization:`Bearer ${sessionData.session.access_token}`},cache:'no-store',signal:abort.signal});
      const result = await response.json();
      if (abort.signal.aborted || generation !== listGeneration.current) return;
      if (response.status === 401 || response.status === 403) { deny(response.status === 401 ? 'signin' : 'denied'); return; }
      if (!response.ok) throw new Error(result.error || 'The orders could not be loaded.');
      if (!['owner','operations'].includes(result.role) || !Array.isArray(result.orders) || !Number.isSafeInteger(result.page) || !Number.isSafeInteger(result.pages) || result.page<1 || result.pages<result.page || typeof result.total!=='number' || !result.summary) throw new Error('The orders returned an unexpected response.');
      setData(result as OrderList); setAccess('allowed');
    } catch (caught) { if (!abort.signal.aborted && generation === listGeneration.current) setError(caught instanceof Error ? caught.message : 'The orders could not be loaded.'); }
    finally { if (!abort.signal.aborted && generation === listGeneration.current) setLoading(false); }
  // Filters are request inputs. Authentication changes invalidate both requests below.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, revision]);

  useEffect(() => {
    void load();
    const {data:listener} = supabase.auth.onAuthStateChange((event,session) => {
      if (event === 'SIGNED_OUT' || (sessionUser.current && session && session.user.id !== sessionUser.current)) deny('signin');
    });
    return () => { ++listGeneration.current; listController.current?.abort(); listener.subscription.unsubscribe(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);
  useEffect(() => () => { ++detailGeneration.current; detailController.current?.abort(); }, []);
  useEffect(() => { if (selectedId && !detailLoading && (detail || detailError)) detailHeading.current?.focus(); }, [selectedId,detailLoading,detail,detailError]);

  async function openDetails(id: string, button?: HTMLButtonElement) {
    if (id !== selectedId) setActionNotice('');
    if (button) opener.current = button;
    const generation = ++detailGeneration.current;
    detailController.current?.abort(); const abort = new AbortController(); detailController.current = abort;
    setSelectedId(id); setDetail(null); setDetailError(''); setDetailLoading(true);
    try {
      const {data:sessionData,error:sessionError} = await supabase.auth.getSession();
      if (abort.signal.aborted || generation !== detailGeneration.current) return;
      if (sessionError) throw new Error('Your session could not be checked. Please retry.');
      if (!sessionData.session || sessionData.session.user.id !== sessionUser.current) { deny('signin'); return; }
      const response = await fetch(`/api/admin/orders?order=${encodeURIComponent(id)}`,{headers:{Authorization:`Bearer ${sessionData.session.access_token}`},cache:'no-store',signal:abort.signal});
      const result = await response.json();
      if (abort.signal.aborted || generation !== detailGeneration.current) return;
      if (response.status === 401 || response.status === 403) { deny(response.status === 401 ? 'signin' : 'denied'); return; }
      if (!response.ok) throw new Error(result.error || 'This order could not be opened.');
      if (!['owner','operations'].includes(result.role) || result.order?.id !== id || !Array.isArray(result.items)) throw new Error('The order details returned an unexpected response.');
      setDetail(result as OrderDetail);
    } catch (caught) { if (!abort.signal.aborted && generation === detailGeneration.current) setDetailError(caught instanceof Error ? caught.message : 'This order could not be opened.'); }
    finally { if (!abort.signal.aborted && generation === detailGeneration.current) setDetailLoading(false); }
  }
  useEffect(() => {
    if (access !== 'allowed' || !data || initialOrderHandled.current) return;
    initialOrderHandled.current=true;
    const id=new URLSearchParams(window.location.search).get('order');
    if (id && /^[1-9]\d{0,18}$/.test(id)) void openDetails(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[access,data]);
  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); closeDetails(false); setFilters({...draft,q:draft.q.trim(),page:1});
  }
  function resetFilters() { closeDetails(false); setDraft({...defaults}); setFilters({...defaults,page:1}); }
  function goToPage(page: number) { closeDetails(false); setFilters(previous=>({...previous,page})); }
  const resultsStale = Boolean(data && (loading || error));
  const from = data && data.total > 0 ? (data.page - 1) * data.page_size + 1 : 0;
  const to = data ? Math.min(data.page * data.page_size,data.total) : 0;

  return <main className="symnor-orders">
    <div className="admin-shell">
      <aside className="sidebar" aria-label="Workspace navigation">
        <div className="workspace-brand"><span className="brand-mark" aria-hidden="true"><SymnorSymbol /></span><div><span className="wordmark"><SymnorWordmark /></span><span className="workspace-label">Brand workspace</span></div></div>
        <p className="nav-label">Workspace</p>
        <nav className="workspace-nav"><Link className="nav-item" href="/admin"><Icon name="overview" />Overview</Link><Link className="nav-item selected" href="/admin/orders" aria-current="page"><Icon name="orders" />Orders</Link></nav>
        <div className="sidebar-bottom"><div className="chapter"><span>The First Wing</span><strong>A symphony of light.</strong><p>Tangier / Amsterdam</p></div><Link href="/admin" className="nav-item"><Icon name="overview" />Back to workspace</Link><Link href="/shop" className="nav-item"><Icon name="shop" />View storefront</Link></div>
      </aside>
      <div className="workspace-content">
        <header className="workspace-header"><div className="breadcrumb">Workspace <span>/</span> Orders</div>{data && <div className="viewer"><span>{data.viewer_email}</span><b>{data.role === 'owner' ? 'Owner' : 'Operations'}</b></div>}</header>
        <div className="workspace-body">
          <div className="page-heading"><div><p className="eyebrow">SYMNOR / Order workspace</p><h1>Every order.</h1><p className="intro">Find the details, follow each payment state and keep fulfilment in view.</p></div><div className="heading-actions"><button className="button refresh" type="button" disabled={loading} onClick={()=>{ closeDetails(false); setRevision(value=>value+1); }}><Icon name="refresh" /><span>{loading ? 'Loading…' : 'Refresh orders'}</span></button></div></div>
          {error && <div className="notice error" role="alert"><div>{data && <strong>Showing the previous results. </strong>}{error}</div><button className="text-button" type="button" disabled={loading} onClick={()=>setRevision(value=>value+1)}>Retry</button></div>}
          {loading && !data && <div className="loading-state" role="status"><span className="loading-ring" />Loading your orders…</div>}
          {access === 'signin' && <section className="panel access-state"><Icon name="lock" size={30} /><h2>Sign in to your workspace.</h2><p>Use your own SYMNOR account to view orders.</p><Link className="button primary" href="/login">Sign in</Link></section>}
          {access === 'denied' && <section className="panel access-state"><Icon name="lock" size={30} /><h2>Order access required.</h2><p>Only Owner and Operations accounts can view individual orders. Analysts have access to aggregated reports.</p><Link className="button" href="/admin">Back to workspace</Link></section>}
          {data && access === 'allowed' && <>
            <div className="update-line"><span>{loading ? 'Updating results…' : `Updated ${date(data.generated_at,true)}`}</span><span>Amsterdam time · EUR</span></div>
            <div className="metrics"><Metric title="Matching orders" value={number(data.total)} note="Across all results, not just this page" /><Metric title="To fulfil" value={number(data.summary.to_fulfil)} note="Paid or processing matches" /><Metric title="Shipped & fulfilled" value={number(data.summary.shipped)} note="Shipped, fulfilled or completed matches" /><Metric title="Pending payments" value={number(data.summary.pending)} note="Matching orders awaiting payment" /></div>
            {selectedId && <section className="panel order-detail" aria-labelledby="symnor-order-detail-heading" aria-busy={detailLoading}>
              <div className="panel-heading"><div><p className="eyebrow">Order details</p><h2 id="symnor-order-detail-heading" ref={detailHeading} tabIndex={-1}>Order #{selectedId}</h2></div><button className="button" type="button" onClick={()=>closeDetails()}>Close details</button></div>
              {actionNotice && <p className="notice action-notice" role="status">{actionNotice}</p>}
              {detailLoading && <div className="loading-state compact" role="status"><span className="loading-ring" />Loading order details…</div>}
              {detailError && <div className="detail-message notice error" role="alert"><p>{detailError}</p><button className="text-button" type="button" onClick={()=>void openDetails(selectedId)}>Retry</button></div>}
              {detail && <>
                <div className="detail-facts"><div><span>Customer</span><strong>{detail.order.email || 'Email unavailable'}</strong></div><div><span>Placed</span><strong>{date(detail.order.created_at,true)}</strong></div><div><span>Recorded status</span><Status value={detail.order.status} /></div><div><span>Recorded total</span><strong>{money(detail.order.total)}</strong></div></div>
                <div className="shipping-facts"><div><span>Shipping carrier</span><p>{detail.order.shipping_carrier || 'Not recorded'}</p></div><div><span>Tracking code</span><p>{detail.order.tracking_code || 'Not recorded'}</p></div></div>
                {detail.items.length ? <div className="table-scroll"><table><caption className="sr-only">Items recorded for order {detail.order.id}</caption><thead><tr><th>Piece</th><th>Size</th><th className="numeric">Quantity</th><th className="numeric">Unit price</th><th className="numeric">Line total</th></tr></thead><tbody>{detail.items.map(item=><tr key={item.id}><td><strong className="piece-name">{item.name}</strong>{item.product_id && <small>Product #{item.product_id}</small>}</td><td>{item.size || 'Not recorded'}</td><td className="numeric">{item.quantity ?? 'Unavailable'}</td><td className="numeric">{money(item.unit_price)}</td><td className="numeric">{money(item.line_total)}</td></tr>)}</tbody></table></div> : <Empty title="No items recorded for this order.">The stored order total is shown above.</Empty>}
                <FulfilmentControls detail={detail} onAccessLost={deny} onUpdated={message=>{setActionNotice(message);void openDetails(detail.order.id);setRevision(value=>value+1);}} />
              </>}
            </section>}
            <section className="panel order-register" aria-busy={loading}>
              <div className="panel-heading"><div><h2>Order register</h2><p>Search your full order history · newest first</p></div><span className="subtle">{number(data.total)} {data.total === 1 ? 'order' : 'orders'}</span></div>
              <form className="filters order-filters" onSubmit={applyFilters}>
                <label className="search"><Icon name="search" size={18} /><span className="sr-only">Search all orders by number, customer email, carrier or tracking code</span><input name="search" maxLength={120} value={draft.q} onChange={event=>setDraft(previous=>({...previous,q:event.target.value}))} placeholder="Order, customer or tracking…" disabled={loading} /></label>
                <label className="period-control"><span className="sr-only">Order status</span><select value={draft.status} onChange={event=>setDraft(previous=>({...previous,status:event.target.value}))} disabled={loading}>{statusOptions.map(value=><option key={value} value={value}>{label(value)}</option>)}</select><Icon name="chevron" size={16} /></label>
                <label className="period-control"><span className="sr-only">Order placement period</span><select value={draft.period} onChange={event=>setDraft(previous=>({...previous,period:event.target.value}))} disabled={loading}><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select><Icon name="chevron" size={16} /></label>
                <label className="period-control"><span className="sr-only">Orders per page</span><select value={draft.size} onChange={event=>setDraft(previous=>({...previous,size:Number(event.target.value)}))} disabled={loading}><option value={25}>25 per page</option><option value={50}>50 per page</option></select><Icon name="chevron" size={16} /></label>
                <button className="button primary" type="submit" disabled={loading}>Apply filters</button><button className="text-button reset" type="button" disabled={loading} onClick={resetFilters}>Reset</button>
              </form>
              <div className="applied-filters" aria-live="polite"><span>{data.period === 'all' ? 'All time' : `Last ${data.period} days`}</span><span>{label(data.status)}</span>{data.query && <span className="search-chip">Search: {data.query}</span>}{resultsStale && <span className="stale-chip">Previous results</span>}</div>
              {data.orders.length ? <div className="table-scroll"><table><caption className="sr-only">Orders matching the applied filters, page {data.page} of {data.pages}</caption><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Placed</th><th>Tracking</th><th className="numeric">Total</th><th><span className="sr-only">Details</span></th></tr></thead><tbody>{data.orders.map(order=><tr key={order.id} className={selectedId === order.id ? 'selected-order' : undefined}><td className="order-id">#{order.id}</td><td><span className="email">{order.email || 'Email unavailable'}</span></td><td><Status value={order.status} /></td><td className="nowrap">{date(order.created_at)}</td><td className="tracking-cell">{order.tracking_code ? <><span>{order.tracking_code}</span><small>{order.shipping_carrier || 'Carrier not recorded'}</small></> : <span className="subtle">Not recorded</span>}</td><td className="numeric">{money(order.total)}</td><td className="numeric"><button className="text-button" type="button" aria-label={`View order ${order.id}`} disabled={loading} onClick={event=>void openDetails(order.id,event.currentTarget)}>View order</button></td></tr>)}</tbody></table></div> : <Empty title={data.period === 'all' && data.status === 'all' && !data.query ? 'No orders yet.' : 'No orders match these filters.'}>{data.period === 'all' && data.status === 'all' && !data.query ? 'New and historical orders will appear here as they are recorded.' : 'Try a different search, status or date range.'}</Empty>}
              <div className="pagination"><p aria-live="polite">{number(from)}–{number(to)} of {number(data.total)} orders</p><div><button className="button" type="button" disabled={loading || data.page<=1} onClick={()=>goToPage(data.page-1)}>Previous</button><span>Page {number(data.page)} of {number(data.pages)}</span><button className="button" type="button" disabled={loading || data.page>=data.pages} onClick={()=>goToPage(data.page+1)}>Next</button></div></div>
            </section>
            <footer className="workspace-footer"><span>SYMNOR — A symphony of light.</span><span>Order workspace · {data.role === 'owner' ? 'Owner' : 'Operations'}</span></footer>
          </>}
        </div>
      </div>
    </div>
    <style>{`
      .symnor-orders{--ink:#17231f;--muted:#667169;--line:#dedfd6;--paper:#f3f2eb;--green:#254741;--gold:#e3c776;padding-top:83px;min-height:100vh;background:var(--paper);color:var(--ink);font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color-scheme:light}
      .symnor-orders *{box-sizing:border-box}.symnor-orders button,.symnor-orders input,.symnor-orders select{font:inherit}.symnor-orders a{color:inherit;text-decoration:none}.symnor-orders button{cursor:pointer}.symnor-orders button:disabled,.symnor-orders select:disabled{cursor:wait;opacity:.5}.symnor-orders :is(a,button,input,select):focus-visible{outline:2px solid #9c762b;outline-offset:4px}.symnor-orders h1,.symnor-orders h2,.symnor-orders p{margin:0}.symnor-orders .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
      .symnor-orders .admin-shell{display:grid;grid-template-columns:244px minmax(0,1fr);max-width:2100px;margin:auto;min-height:calc(100vh - 83px)}
      .symnor-orders .sidebar{background:#15231f;color:#e8e9df;padding:34px 20px 24px;display:flex;flex-direction:column;position:sticky;top:83px;height:calc(100vh - 83px);border-right:1px solid #31413b;overflow-y:auto}
      .symnor-orders .workspace-brand{display:flex;align-items:center;gap:12px;padding:0 10px 38px}.symnor-orders .brand-mark{display:grid;place-items:center;width:32px;height:38px;flex-shrink:0;color:var(--gold)}.symnor-orders .brand-mark svg{display:block;width:100%;height:auto}.symnor-orders .wordmark{display:block;width:100px}.symnor-orders .wordmark svg{display:block;width:100%;height:auto}.symnor-orders .workspace-label{display:block;font-size:12px;color:#b1beb5;margin-top:3px}.symnor-orders .nav-label{font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:#a9b5ad;padding:0 12px;margin-bottom:12px}.symnor-orders .workspace-nav{display:grid;gap:5px}.symnor-orders .nav-item{width:100%;display:flex;align-items:center;gap:12px;padding:13px 12px;border:0;background:transparent;color:#c2cdc4;text-align:left;font-size:14px;border-radius:4px}.symnor-orders .nav-item:hover{background:#263a31;color:white}.symnor-orders .nav-item.selected{background:#314b40;color:#fff}.symnor-orders .nav-item.selected svg{color:var(--gold)}.symnor-orders .nav-count{margin-left:auto;background:#182d22;padding:1px 7px;border-radius:3px;font-size:12px}.symnor-orders .sidebar-bottom{margin-top:auto;padding-top:32px}.symnor-orders .chapter{padding:24px 12px;border-top:1px solid #3e4c44;margin-bottom:16px}.symnor-orders .chapter>span{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}.symnor-orders .chapter strong{display:block;font:italic 23px/1.25 Georgia,serif;margin:12px 0}.symnor-orders .chapter p{font-size:12px;color:#b4beb7}
      .symnor-orders .workspace-content{min-width:0}.symnor-orders .workspace-header{min-height:78px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 38px;background:#faf9f4}.symnor-orders .breadcrumb{font-size:14px;color:var(--muted)}.symnor-orders .breadcrumb span{margin:0 12px;color:#9da79f}.symnor-orders .viewer{display:flex;align-items:center;gap:12px;font-size:12px;color:var(--muted)}.symnor-orders .viewer b{color:var(--green);font-weight:500;border:1px solid #cfd7cc;background:#edf0e7;padding:4px 10px;border-radius:4px}.symnor-orders .workspace-body{padding:36px 38px 24px;max-width:1600px;margin:auto}.symnor-orders .page-heading{display:flex;justify-content:space-between;align-items:center;gap:24px;margin-bottom:22px}.symnor-orders .eyebrow{font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:10px}.symnor-orders h1{font:normal clamp(36px,3.8vw,58px)/1.07 Georgia,'Times New Roman',serif;letter-spacing:-.04em}.symnor-orders .intro{color:var(--muted);font-size:14px;margin-top:12px;max-width:600px}.symnor-orders .heading-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}.symnor-orders .button{border:1px solid #cdd2c8;background:#faf9f3;color:var(--ink);display:inline-flex;gap:9px;justify-content:center;align-items:center;min-height:43px;padding:10px 16px;font-size:14px;border-radius:4px;font-weight:500;white-space:nowrap}.symnor-orders .button:hover{border-color:var(--green);background:#e8ece2}.symnor-orders .button.primary{color:#fff;background:var(--green);border-color:var(--green)}.symnor-orders .button.primary:hover{background:#17372e}.symnor-orders .button.destructive{background:#8c3831;color:white;border-color:#8c3831}.symnor-orders .period-control{position:relative;display:flex;align-items:center}.symnor-orders .period-control select{appearance:none;background:#faf9f3;border:1px solid #cdd2c8;border-radius:4px;min-height:43px;padding:9px 36px 9px 14px;color:var(--ink);font-size:14px}.symnor-orders .period-control svg{position:absolute;right:11px;pointer-events:none}.symnor-orders .update-line{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:var(--muted);margin-bottom:18px}
      .symnor-orders .metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:22px}.symnor-orders .metric{background:#fbfaf5;border:1px solid var(--line);padding:23px 22px 20px;border-radius:5px;min-width:0}.symnor-orders .metric>p{font-size:14px;color:#4f5c53}.symnor-orders .metric>strong{display:block;font-weight:400;font-size:clamp(25px,2.4vw,36px);line-height:1.2;letter-spacing:-.045em;margin:15px 0 12px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.symnor-orders .metric>span{display:block;font-size:12px;color:var(--muted)}
      .symnor-orders .overview-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(280px,1fr);gap:22px;margin-bottom:22px}.symnor-orders .panel{border:1px solid var(--line);background:#fbfaf5;border-radius:5px;min-width:0;overflow:hidden}.symnor-orders .panel-heading{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:23px 24px 20px}.symnor-orders h2{font-size:18px;font-weight:500;letter-spacing:-.02em}.symnor-orders .panel-heading p{font-size:12px;color:var(--muted);margin-top:5px}.symnor-orders .subtle{font-size:13px;color:var(--muted)}.symnor-orders .chart{padding:0 22px}.symnor-orders .chart svg{display:block;width:100%;height:auto}.symnor-orders .chart-toggle{margin:0 24px 14px}.symnor-orders .chart-note{font-size:12px;color:var(--muted);padding:0 24px 20px;line-height:1.7}.symnor-orders .text-button{display:inline-flex;align-items:center;background:transparent;border:0;padding:3px 0;font-size:14px;font-weight:500;color:var(--green);text-decoration:underline;text-underline-offset:4px;white-space:nowrap}.symnor-orders .text-button:hover{color:#8f6724}.symnor-orders .bestsellers ol{list-style:none;padding:0 24px 12px;margin:0}.symnor-orders .bestsellers li{display:flex;gap:12px;align-items:center;padding:17px 0;border-top:1px solid var(--line)}.symnor-orders .rank{font-size:12px;color:#7a8479;width:18px}.symnor-orders .bestsellers li>div{flex:1;min-width:0}.symnor-orders .bestsellers li strong{font-size:14px;font-weight:500;display:block}.symnor-orders .bestsellers small{display:block;font-size:12px;color:var(--muted);margin-top:3px}.symnor-orders .bestsellers li>b{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
      .symnor-orders .empty{padding:46px 24px;text-align:center;min-height:150px;display:flex;flex-direction:column;justify-content:center;color:var(--muted);font-size:14px}.symnor-orders .empty .empty-title{font:normal 23px/1.3 Georgia,serif;color:#34473c;margin-bottom:8px}.symnor-orders .empty>p:last-child{max-width:430px;margin-left:auto;margin-right:auto}.symnor-orders .work-queues{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:0 0 22px}.symnor-orders .work-queues>button{padding:20px 24px;border:1px solid var(--line);border-radius:5px;background:#e8ecdf;text-align:left;color:var(--ink)}.symnor-orders .work-queues>button:hover{border-color:#82947e}.symnor-orders .work-queues>button>div{display:flex;align-items:center;justify-content:space-between;gap:12px}.symnor-orders .work-queues span{font-size:14px;font-weight:500}.symnor-orders .work-queues strong{font-size:28px;font-weight:400}.symnor-orders .work-queues p{margin-top:8px;color:#5d6b5b;font-size:12px;max-width:430px}
      .symnor-orders .table-scroll{overflow:auto;max-width:100%}.symnor-orders table{border-collapse:collapse;width:100%;text-align:left;font-size:14px}.symnor-orders th{font-weight:400;font-size:12px;color:var(--muted);background:#f3f4ed;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 24px;white-space:nowrap}.symnor-orders td{padding:17px 24px;border-bottom:1px solid #e8e9e1;vertical-align:middle}.symnor-orders tr:last-child td{border-bottom:0}.symnor-orders tbody tr:hover{background:#f4f4ed}.symnor-orders td small{display:block;font-size:12px;color:var(--muted);margin-top:3px;max-width:270px;overflow-wrap:anywhere}.symnor-orders .numeric{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.symnor-orders .nowrap{white-space:nowrap}.symnor-orders .order-id{font-weight:500;white-space:nowrap}.symnor-orders .email{display:block;max-width:270px;overflow-wrap:anywhere}.symnor-orders .status{font-size:12px;padding:4px 9px;border-radius:3px;display:inline-block;text-transform:capitalize;white-space:nowrap;border:1px solid transparent}.symnor-orders .status.green{background:#e8efdf;color:#3d5d30;border-color:#d6e2ca}.symnor-orders .status.amber{background:#f4edd7;color:#796128;border-color:#e9dfbd}.symnor-orders .status.blue{background:#e4edf0;color:#315b68;border-color:#cfdee3}.symnor-orders .status.grey{background:#edebe7;color:#66625c;border-color:#dedbd5}.symnor-orders .filters{display:flex;gap:16px;padding:0 24px 22px}.symnor-orders .search{min-width:0;display:flex;align-items:center;gap:10px;border:1px solid #cdd2c8;border-radius:4px;background:#fffef9;padding:0 12px;flex:1;color:var(--muted)}.symnor-orders .search input{padding:11px 0;width:100%;min-width:0;border:0;background:transparent;outline:0;font-size:14px;color:var(--ink)}.symnor-orders .search:focus-within{outline:2px solid #9c762b;outline-offset:2px}.symnor-orders .search input:focus-visible{outline:0}.symnor-orders .section-note{font-size:13px;color:var(--muted);padding:18px 24px;border-top:1px solid var(--line)}.symnor-orders .product-cell{display:flex;gap:14px;align-items:center;min-width:180px}.symnor-orders .product-cell strong{font-size:14px;font-weight:500}.symnor-orders .product-placeholder{background:#e9e9df;color:#738071;display:grid;place-items:center;width:43px;height:53px;flex-shrink:0;border-radius:3px}.symnor-orders .daily-values{max-height:300px}
      .symnor-orders .notice{display:flex;gap:12px;align-items:flex-start;background:#e9ede3;border:1px solid #cdd6c4;border-radius:4px;padding:16px 18px;font-size:14px;color:#40523e;margin-bottom:22px}.symnor-orders .notice svg{flex-shrink:0;margin-top:2px}.symnor-orders .notice.error{background:#fbede7;border-color:#e5c7bb;color:#823e2b}.symnor-orders .notice.error .text-button{margin-left:auto;color:inherit}.symnor-orders .notice.success{background:#e4eddd;color:#38542e}.symnor-orders .team-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(300px,1fr);gap:22px;margin-bottom:22px}.symnor-orders .member-list{padding:0 24px 12px}.symnor-orders .member{display:flex;gap:12px;align-items:center;border-top:1px solid var(--line);padding:20px 0}.symnor-orders .avatar{width:38px;height:38px;background:#e4e9dc;display:grid;place-items:center;border-radius:50%;font:22px Georgia,serif;flex-shrink:0}.symnor-orders .member-detail{min-width:0;flex:1}.symnor-orders .member-detail strong{font-size:14px;font-weight:500;display:block;overflow-wrap:anywhere}.symnor-orders .member-detail>span{display:block;font-size:12px;color:var(--muted);overflow-wrap:anywhere}.symnor-orders .member-detail small{font-size:12px;display:block;color:var(--green);margin-top:4px}.symnor-orders .protected{font-size:12px;color:var(--muted);display:flex;gap:5px;align-items:center}.symnor-orders .danger{color:#8c3831}.symnor-orders .form-body{padding:0 24px 24px}.symnor-orders .form-help{font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:18px}.symnor-orders .form-help a{text-decoration:underline;text-underline-offset:3px}.symnor-orders form{display:grid;gap:17px}.symnor-orders form label{display:grid;gap:7px;font-size:14px;color:#465647}.symnor-orders form :is(input,select){width:100%;min-height:44px;background:#fffef9;border:1px solid #cdd2c8;border-radius:4px;padding:10px 12px;color:var(--ink);font-size:14px}.symnor-orders form .form-help{margin:0}.symnor-orders .revoke-confirm{align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fbede7;color:#823e2b;border-color:#e5c7bb}.symnor-orders .revoke-confirm p{font-size:13px;margin-top:6px}.symnor-orders .confirm-actions{display:flex;gap:10px}.symnor-orders .activity ul{list-style:none;padding:0 24px 12px;margin:0}.symnor-orders .activity li{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid var(--line);padding:16px 0}.symnor-orders .activity strong{font-size:14px;font-weight:500}.symnor-orders .activity span{font-size:12px;color:var(--muted);display:block;margin-top:3px;overflow-wrap:anywhere}.symnor-orders .activity time{font-size:12px;color:var(--muted);white-space:nowrap}.symnor-orders .workspace-footer{display:flex;justify-content:space-between;gap:16px;padding:32px 0 0;margin-top:16px;color:var(--muted);font-size:12px;border-top:1px solid var(--line)}.symnor-orders .loading-state{display:flex;align-items:center;gap:12px;justify-content:center;padding:100px 20px;color:var(--muted);font-size:14px}.symnor-orders .loading-ring{width:20px;height:20px;border:2px solid #cbd4c5;border-top-color:var(--green);border-radius:50%;animation:symnor-admin-spin 1s linear infinite}.symnor-orders .access-state{padding:55px 25px;text-align:center;display:flex;align-items:center;flex-direction:column;gap:18px}.symnor-orders .access-state h2{font:32px Georgia,serif}.symnor-orders .access-state p{color:var(--muted);max-width:460px;font-size:14px}@keyframes symnor-admin-spin{to{transform:rotate(360deg)}}
      @media(min-width:1700px){.symnor-orders .workspace-body{padding-top:46px}.symnor-orders .chart svg{max-height:310px}.symnor-orders .metric{padding:28px}}
      @media(max-width:1250px){.symnor-orders .admin-shell{grid-template-columns:210px minmax(0,1fr)}.symnor-orders .workspace-body{padding:30px 24px}.symnor-orders .workspace-header{padding:18px 24px}.symnor-orders .overview-grid{grid-template-columns:minmax(0,1fr)}.symnor-orders .bestsellers ol{display:grid;grid-template-columns:1fr 1fr;column-gap:30px}.symnor-orders .metric{padding:20px 16px}.symnor-orders .heading-actions .refresh span{display:none}.symnor-orders .team-grid{grid-template-columns:1fr}.symnor-orders .member-detail>span{font-size:13px}}
      @media(max-width:950px){.symnor-orders .admin-shell{display:block}.symnor-orders .sidebar{position:static;height:auto;padding:16px 20px;display:block;overflow:visible}.symnor-orders .workspace-brand,.symnor-orders .nav-label,.symnor-orders .chapter{display:none}.symnor-orders .workspace-nav{display:flex;gap:5px;overflow-x:auto}.symnor-orders .nav-item{width:auto;white-space:nowrap;padding:11px 14px;flex-shrink:0}.symnor-orders .sidebar-bottom{padding:0;margin:0;display:flex;justify-content:space-between;border-top:1px solid #3e4c44;margin-top:10px;padding-top:6px}.symnor-orders .sidebar-bottom .nav-item{font-size:12px}.symnor-orders .sidebar-bottom svg{width:15px;height:15px}.symnor-orders .workspace-header{min-height:62px}.symnor-orders .metrics{gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.symnor-orders .metric>strong{font-size:34px}.symnor-orders .viewer>span{max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
      @media(max-width:600px){.symnor-orders .workspace-header{padding:14px 18px}.symnor-orders .breadcrumb{font-size:12px}.symnor-orders .viewer>span{display:none}.symnor-orders .workspace-body{padding:27px 16px 20px}.symnor-orders .page-heading{display:block}.symnor-orders h1{font-size:40px}.symnor-orders .heading-actions{margin-top:22px}.symnor-orders .heading-actions .refresh span{display:inline}.symnor-orders .heading-actions>*:first-child{flex:1}.symnor-orders .heading-actions select{width:100%}.symnor-orders .workspace-nav .nav-item{font-size:13px;padding:10px}.symnor-orders .workspace-nav .nav-item svg{width:17px}.symnor-orders .nav-count{display:none}.symnor-orders .sidebar{padding:12px 10px}.symnor-orders .panel-heading{padding:20px 18px;align-items:flex-start}.symnor-orders .panel-heading .button{padding:8px 10px;font-size:12px;min-height:38px}.symnor-orders .panel-heading h2{font-size:17px}.symnor-orders .metrics{gap:10px}.symnor-orders .metric{padding:18px 14px}.symnor-orders .metric>p{font-size:13px}.symnor-orders .metric>strong{font-size:28px;margin:13px 0 10px}.symnor-orders .metric>span{font-size:12px}.symnor-orders .work-queues{grid-template-columns:1fr;gap:12px}.symnor-orders .bestsellers ol{display:block;padding:0 18px 12px}.symnor-orders .chart{padding:0 8px}.symnor-orders .chart-toggle{margin-left:18px}.symnor-orders .chart-note{padding:0 18px 18px}.symnor-orders .filters{padding:0 18px 18px;flex-direction:column;gap:10px}.symnor-orders .filters .period-control select{width:100%}.symnor-orders td,.symnor-orders th{padding:14px 18px}.symnor-orders .member-list{padding:0 18px 10px}.symnor-orders .protected{font-size:0}.symnor-orders .form-body{padding:0 18px 22px}.symnor-orders .activity li{align-items:flex-start}.symnor-orders .activity ul{padding:0 18px 10px}.symnor-orders .activity time{font-size:11px}.symnor-orders .workspace-footer{display:block;font-size:12px}.symnor-orders .workspace-footer>span{display:block;margin-top:5px}.symnor-orders .update-line{font-size:11px}.symnor-orders .confirm-actions{flex-wrap:wrap}.symnor-orders .notice{font-size:13px}}
      @media(prefers-reduced-motion:reduce){.symnor-orders *{animation:none!important;scroll-behavior:auto!important}}
    
 .symnor-orders .order-detail{margin-bottom:24px;border-color:#96ab93}.symnor-orders .order-detail h2{font:30px Georgia,serif}.symnor-orders .order-detail .eyebrow{margin-bottom:8px}.symnor-orders .detail-facts{display:grid;grid-template-columns:1.4fr 1.1fr 1fr 1fr;gap:20px;padding:0 24px 24px}.symnor-orders .detail-facts>div>span:first-child,.symnor-orders .shipping-facts>div>span{display:block;color:var(--muted);font-size:12px;margin-bottom:8px}.symnor-orders .detail-facts strong{font-weight:500;display:block;font-size:14px;overflow-wrap:anywhere}.symnor-orders .shipping-facts{display:grid;grid-template-columns:1fr 2fr;gap:24px;padding:20px 24px;background:#f0f2e9;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.symnor-orders .shipping-facts p{overflow-wrap:anywhere;font-size:14px}.symnor-orders .piece-name{font-weight:500;font-size:14px}.symnor-orders .detail-message{margin:0 24px 24px}.symnor-orders .loading-state.compact{padding:40px 20px}.symnor-orders form.order-filters{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:0 24px 18px}.symnor-orders .order-filters .search{flex:1 1 270px}.symnor-orders .order-filters label{display:flex}.symnor-orders .order-filters select{padding-right:36px;width:auto}.symnor-orders .order-filters .search input{padding:11px 0;border:0;background:transparent;min-height:43px}.symnor-orders .order-filters .search input:focus-visible{outline:0}.symnor-orders .applied-filters{display:flex;flex-wrap:wrap;gap:8px;padding:0 24px 20px;font-size:12px}.symnor-orders .applied-filters>span{padding:4px 9px;border-radius:3px;background:#ecede4;border:1px solid #dfe3d6;text-transform:capitalize;overflow-wrap:anywhere;max-width:100%}.symnor-orders .applied-filters .search-chip{text-transform:none}.symnor-orders .applied-filters .stale-chip{background:#f4edd7;color:#796128;border-color:#e9dfbd}.symnor-orders .tracking-cell{max-width:240px;font-size:13px;overflow-wrap:anywhere}.symnor-orders .selected-order{background:#edf1e4}.symnor-orders .pagination{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:20px 24px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}.symnor-orders .pagination>div{display:flex;align-items:center;gap:16px}.symnor-orders .pagination .button{min-height:38px;padding:8px 13px}.symnor-orders .order-register .table-scroll{min-height:0}.symnor-orders .reset{min-height:43px}
 @media(max-width:1250px){.symnor-orders .detail-facts{grid-template-columns:1fr 1fr}}
 @media(max-width:600px){.symnor-orders .detail-facts{grid-template-columns:1fr;padding:0 18px 22px;gap:16px}.symnor-orders .shipping-facts{grid-template-columns:1fr;padding:18px}.symnor-orders .pagination{flex-direction:column;padding:18px;align-items:flex-start}.symnor-orders .pagination>div{width:100%;justify-content:space-between;gap:8px}.symnor-orders .pagination .button{font-size:12px}.symnor-orders form.order-filters{padding:0 18px 18px;display:grid;grid-template-columns:1fr 1fr}.symnor-orders .order-filters .search{grid-column:1/-1}.symnor-orders .order-filters .period-control select{width:100%}.symnor-orders .order-filters .primary{grid-column:1/-1}.symnor-orders .applied-filters{padding:0 18px 18px}.symnor-orders .detail-message{margin:0 18px 18px}.symnor-orders .order-filters .reset{justify-self:start}}
`}</style>
  </main>;
}
