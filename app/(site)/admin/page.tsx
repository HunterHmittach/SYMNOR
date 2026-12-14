"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import supabase from "@/lib/supabase";
import ProductVisual from "@/app/(site)/components/ProductVisual";

type Role = "owner" | "analyst" | "operations";
type Tab = "overview" | "orders" | "products" | "team";
type Order = { id: number; email: string | null; total: number; status: string | null; created_at: string; tracking_code: string | null; shipping_carrier: string | null };
type Product = { id: number; name: string | null; price: number | null; image_url: string | null };
type Member = { user_id: string; email: string; name: string; role: Role; active: boolean; created_at: string };
type Snapshot = {
  role: Role; viewer_email: string; days: number; generated_at: string; from: string; to: string;
  metrics: null | { paid_value: number; previous_value: number; paid_orders: number; orders: number; customers: number; average_order: number };
  trend: { date: string; value: number; orders: number }[];
  top_pieces: { product_id: number | null; name: string; units: number; value: number }[];
  orders: Order[]; products: Product[]; order_count: number; product_count: number;
  to_fulfil: number | null; pending_payments: number | null; team: Member[];
  activity: { id: number; action: string; target_email: string; role: string | null; created_at: string }[];
};
const money = (value: number | string | null | undefined) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" }).format(Number(value || 0));
const number = (value: number) => new Intl.NumberFormat("en-GB").format(value);
const date = (value: string, time = false) => new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", day: "numeric", month: "short", ...(time ? { hour: "2-digit", minute: "2-digit" } : {}) }).format(new Date(value));
const roleNames: Record<Role, string> = { owner: "Owner", analyst: "Analyst", operations: "Operations" };
const label = (value: string | null) => (value || "pending").replaceAll("_", " ");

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
function RevenueChart({ rows }: { rows: Snapshot['trend'] }) {
  const [tableOpen, setTableOpen] = useState(false);
  const max = Math.max(0, ...rows.map(row => Number(row.value)));
  const plotWidth = 760, plotHeight = 190;
  const slot = plotWidth / Math.max(1, rows.length);
  return <>
    {max > 0 ? <div className="chart"><svg viewBox="0 0 850 250" role="img" aria-labelledby="symnor-chart-title symnor-chart-desc">
      <title id="symnor-chart-title">Daily paid order value</title>
      <desc id="symnor-chart-desc">Paid order totals in euros by order placement date. The daily values are available in the table below.</desc>
      {[0, 0.5, 1].map(fraction => <g key={fraction}><line x1="75" x2="835" y1={20 + plotHeight * fraction} y2={20 + plotHeight * fraction} stroke="#deded5" /><text x="64" y={24 + plotHeight * fraction} textAnchor="end" fontSize="12" fill="#656b65">{Math.round(max * (1 - fraction)).toLocaleString('en-GB')}</text></g>)}
      {rows.map((row, i) => <rect key={row.date} x={75 + i * slot + slot * .12} y={20 + plotHeight - Number(row.value) / max * plotHeight} width={slot * .76} height={Number(row.value) / max * plotHeight} rx={rows.length < 31 ? 2 : 0} fill="#254741"><title>{`${row.date}: ${money(row.value)}, ${row.orders} paid orders`}</title></rect>)}
      {rows.filter((_, i) => i === 0 || i === Math.floor((rows.length - 1) / 2) || i === rows.length - 1).map(row => { const i = rows.indexOf(row); return <text key={row.date} x={75 + (i + .5) * slot} y="240" textAnchor="middle" fontSize="12" fill="#656b65">{date(`${row.date}T12:00:00Z`)}</text>; })}
    </svg></div> : <Empty title="No paid orders in this period">Your daily order value will appear here after a payment is recorded.</Empty>}
    <button className="text-button chart-toggle" type="button" aria-expanded={tableOpen} onClick={() => setTableOpen(v => !v)}>{tableOpen ? "Hide daily figures" : "View daily figures"}</button>
    {tableOpen && <div className="daily-values table-scroll"><table><caption className="sr-only">Daily paid order totals, Amsterdam time</caption><thead><tr><th>Date</th><th>Paid orders</th><th className="numeric">Order value</th></tr></thead><tbody>{rows.map(row => <tr key={row.date}><td>{date(`${row.date}T12:00:00Z`)}</td><td>{row.orders}</td><td className="numeric">{money(row.value)}</td></tr>)}</tbody></table></div>}
  </>;
}

function OwnerList(){
  const [page,setPage]=useState(0);
  const [refresh,reload]=useState(0);
  const [result,setResult]=useState<{entries:{name:string;email:string}[];total:number}|null>(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const abort=new AbortController();
    setResult(null);setFailed(false);
    async function read(){
      const {data}=await supabase.auth.getSession();
      if(!data.session)throw new Error();
      const response=await fetch("/api/admin/dashboard?view=waitlist&page="+page,{headers:{Authorization:"Bearer "+data.session.access_token},cache:"no-store",signal:abort.signal});
      if(!response.ok)throw new Error();
      const payload=await response.json();
      if(!abort.signal.aborted)setResult(payload);
    }
    read().catch(()=>{if(!abort.signal.aborted)setFailed(true)});
    return ()=>abort.abort();
  },[page,refresh]);
  return <section className="panel" style={{marginBottom:24}}>
    <div className="panel-heading"><div><h2>Join the list {result && " · "+result.total}</h2><p>Owner only · All signups, including earlier requests</p></div>
    <button className="button" onClick={()=>reload(v=>v+1)}>Refresh</button></div>
    {failed?<p role="alert">Could not load the list. Refresh to retry.</p>:!result?<p>Loading…</p>:
    <details style={{padding:"14px 22px"}}><summary style={{cursor:"pointer"}}>View names and email addresses</summary>
    {result.total===0?<p>No signups yet.</p>:<div className="table-scroll"><table><thead><tr><th>Name</th><th>Email</th></tr></thead><tbody>
    {result.entries.map((entry,i)=><tr key={i}><td>{entry.name}</td><td>{entry.email}</td></tr>)}</tbody></table></div>}
    </details>}
    {result && (page>0||result.total>50) && <div className="panel-heading"><button className="button" disabled={!page} onClick={()=>setPage(page-1)}>Previous</button>Page {page+1}<button className="button" disabled={(page+1)*50>=result.total} onClick={()=>setPage(page+1)}>Next</button></div>}
  </section>
}

export default function AdminPage() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [days, setDays] = useState(30);
  const [tab, setTab] = useState<Tab>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [denied, setDenied] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [teamMessage, setTeamMessage] = useState('');
  const [teamError, setTeamError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [revokeMember, setRevokeMember] = useState<Member | null>(null);
  const [logoutBusy, setLogoutBusy] = useState(false);
  const request = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const teamLock = useRef(false);
  const alive = useRef(true);
  const sessionUser = useRef<string | null>(null);

  const load = useCallback(async () => {
    const generation = ++request.current;
    controller.current?.abort();
    const abort = new AbortController(); controller.current = abort;
    setLoading(true); setError(''); setDenied(false); setSignIn(false);
    try {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (abort.signal.aborted || generation !== request.current) return;
      if (sessionError) throw new Error('Your session could not be checked. Please retry.');
      if (!sessionData.session) { setSnapshot(null); setSignIn(true); return; }
      sessionUser.current = sessionData.session.user.id;
      const response = await fetch(`/api/admin/dashboard?days=${days}`, { headers: { Authorization: `Bearer ${sessionData.session.access_token}` }, cache: 'no-store', signal: abort.signal });
      const result = await response.json();
      if (abort.signal.aborted || generation !== request.current) return;
      if (response.status === 401) { setSnapshot(null); setSignIn(true); return; }
      if (response.status === 403) { setSnapshot(null); setDenied(true); return; }
      if (!response.ok) throw new Error(result.error || 'The workspace could not be loaded.');
      if (!['owner','analyst','operations'].includes(result.role) || !Array.isArray(result.orders) || !Array.isArray(result.trend)) throw new Error('The workspace returned an unexpected response.');
      setSnapshot(result as Snapshot);
    } catch (caught) {
      if (!abort.signal.aborted && generation === request.current) setError(caught instanceof Error ? caught.message : 'The workspace could not be loaded.');
    } finally { if (!abort.signal.aborted && generation === request.current) setLoading(false); }
  }, [days]);

  useEffect(() => {
    alive.current = true;
    void load();
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || (sessionUser.current && session && session.user.id !== sessionUser.current)) {
        ++request.current; controller.current?.abort(); setSnapshot(null); setError(''); setLoading(false); setSignIn(true); setRevokeMember(null);
      }
    });
    return () => { alive.current = false; ++request.current; controller.current?.abort(); listener.subscription.unsubscribe(); };
  }, [load]);

  const owner = snapshot?.role === 'owner';
  const operations = snapshot?.role === 'operations';
  const canReadOrders = owner || operations;
  const allowedTabs: Tab[] = owner ? ['overview','orders','products','team'] : operations ? ['overview','orders','products'] : ['overview'];
  const activeTab = allowedTabs.includes(tab) ? tab : 'overview';
  const metrics = snapshot?.metrics;
  const query = search.trim().toLowerCase();
  const filteredOrders = (snapshot?.orders || []).filter(order => (!query || `${order.id} ${order.email || ''} ${order.tracking_code || ''}`.toLowerCase().includes(query)) && (statusFilter === 'all' || (statusFilter === 'to_fulfil' ? ['paid','processing'].includes((order.status || '').toLowerCase()) : (order.status || 'pending').toLowerCase() === statusFilter)));
  const filteredProducts = (snapshot?.products || []).filter(product => !query || `${product.id} ${product.name || ''}`.toLowerCase().includes(query));
  const filteredTeam = (snapshot?.team || []).filter(member => !query || `${member.email} ${member.name} ${member.role}`.toLowerCase().includes(query));
  const growth = metrics && Number(metrics.previous_value) > 0 ? ((Number(metrics.paid_value) - Number(metrics.previous_value)) / Number(metrics.previous_value) * 100) : null;

  async function changeTeam(payload: { action: 'grant' | 'revoke'; email: string; role: string; name: string }) {
    if (teamLock.current) return false;
    teamLock.current = true; setBusy(true); setTeamError(''); setTeamMessage('');
    try {
      const { data, error: authError } = await supabase.auth.getSession();
      if (authError || !data.session) throw new Error('Please sign in again before changing team access.');
      const response = await fetch('/api/admin/dashboard', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!alive.current) return false;
      if (response.status === 401 || response.status === 403) { setSnapshot(null); setSignIn(response.status === 401); setDenied(response.status === 403); throw new Error(result.error || 'Access is no longer available.'); }
      if (!response.ok) throw new Error(result.error || 'The team change could not be saved.');
      setTeamMessage(payload.action === 'grant' ? 'Workspace access saved.' : 'Workspace access revoked.');
      setRevokeMember(null); await load(); return true;
    } catch (caught) { if (alive.current) setTeamError(caught instanceof Error ? caught.message : 'Please try again.'); return false; }
    finally { teamLock.current = false; if (alive.current) setBusy(false); }
  }
  async function submitTeam(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; const values = new FormData(form);
    if (await changeTeam({ action: 'grant', email: String(values.get('email') || ''), name: String(values.get('name') || ''), role: String(values.get('role') || 'analyst') })) form.reset();
  }
  async function logout() {
    if (logoutBusy) return;
    setLogoutBusy(true);
    try { const { error: logoutError } = await supabase.auth.signOut(); if (logoutError) throw logoutError; window.location.assign('/login'); }
    catch { setError('We could not sign you out. Please try again.'); setLogoutBusy(false); }
  }
  function selectTab(value: Tab) { setTab(value); setSearch(''); setStatusFilter('all'); setTeamError(''); setTeamMessage(''); setRevokeMember(null); }

  function ordersTable(orders: Order[]) {
    return <div className="table-scroll"><table><caption className="sr-only">Orders placed during the selected period, newest first</caption><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Date</th><th className="numeric">Total</th>{owner && <th><span className="sr-only">Details</span></th>}</tr></thead><tbody>{orders.map(order => <tr key={order.id}><td className="order-id">#{order.id}</td><td><span className="email">{order.email || 'Email unavailable'}</span>{order.tracking_code && <small>{[order.shipping_carrier, order.tracking_code].filter(Boolean).join(' · ')}</small>}</td><td><Status value={order.status} /></td><td className="nowrap">{date(order.created_at)}</td><td className="numeric">{money(order.total)}</td>{owner && <td className="numeric"><Link className="text-button" href={`/admin/orders/${order.id}`}>Open</Link></td>}</tr>)}</tbody></table></div>;
  }

  return <main className="symnor-admin">
    <div className="admin-shell">
      <aside className="sidebar" aria-label="Workspace navigation">
        <div className="workspace-brand"><span className="brand-mark" aria-hidden="true"><SymnorSymbol /></span><div><span className="wordmark"><SymnorWordmark /></span><span className="workspace-label">Brand workspace</span></div></div>
        <p className="nav-label">Workspace</p>
        <nav className="workspace-nav">{allowedTabs.map(value => value === 'orders' && snapshot ? <Link key={value} href="/admin/orders" className="nav-item"><Icon name="orders" /><span>Orders</span></Link> : <button key={value} type="button" onClick={() => selectTab(value)} aria-current={activeTab === value ? 'page' : undefined} disabled={!snapshot} className={activeTab === value ? 'nav-item selected' : 'nav-item'}><Icon name={value} /><span>{value === 'team' ? 'Team & access' : value[0].toUpperCase() + value.slice(1)}</span>{value === 'orders' && snapshot && <span className="nav-count">{number(snapshot.order_count)}</span>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="chapter"><span>The First Wing</span><strong>A symphony of light.</strong><p>Tangier / Amsterdam</p></div><Link href="/shop" className="nav-item"><Icon name="shop" />View storefront</Link>{snapshot && <button className="nav-item" onClick={logout} disabled={logoutBusy} type="button"><Icon name="logout" />{logoutBusy ? 'Signing out…' : 'Sign out'}</button>}</div>
      </aside>
      <div className="workspace-content">
        <header className="workspace-header"><div className="breadcrumb">Workspace <span>/</span> {activeTab === 'team' ? 'Team & access' : activeTab[0].toUpperCase() + activeTab.slice(1)}</div>{snapshot && <div className="viewer"><span>{snapshot.viewer_email}</span><b>{roleNames[snapshot.role]}</b></div>}</header>
        <div className="workspace-body">
          <div className="page-heading"><div><p className="eyebrow">SYMNOR / Brand management</p><h1>{activeTab === 'overview' ? (operations ? 'Daily operations' : 'At a glance.') : activeTab === 'team' ? 'The people behind it.' : activeTab === 'orders' ? 'Every order.' : 'The collection.'}</h1><p className="intro">{activeTab === 'overview' ? 'A clear view of your brand, from first interest to fulfilment.' : activeTab === 'orders' ? 'Follow orders, payment states and shipping details.' : activeTab === 'products' ? 'Your current catalogue, connected to the storefront.' : 'Give each person the access their work needs.'}</p></div><div className="heading-actions"><label className="period-control"><span className="sr-only">Reporting period</span><select value={days} onChange={event => setDays(Number(event.target.value))} disabled={loading || busy}><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option></select><Icon name="chevron" size={16} /></label><button className="button refresh" type="button" aria-label="Refresh workspace" onClick={() => void load()} disabled={loading || busy}><Icon name="refresh" /><span>{loading ? 'Loading…' : 'Refresh'}</span></button></div></div>
          {error && <div className="notice error" role="alert"><strong>{snapshot ? 'Showing the last successful update. ' : ''}</strong>{error}<button type="button" className="text-button" onClick={() => void load()} disabled={loading}>Retry</button></div>}
          {loading && !snapshot && <div className="loading-state" role="status"><span className="loading-ring" />Preparing your workspace…</div>}
          {signIn && <section className="panel access-state"><Icon name="lock" size={30} /><h2>Sign in to your workspace.</h2><p>Use your own SYMNOR account to continue.</p><Link className="button primary" href="/login">Sign in</Link></section>}
          {denied && <section className="panel access-state"><Icon name="lock" size={30} /><h2>Workspace access required.</h2><p>An owner needs to grant this account access. Customer accounts cannot open the workspace.</p><Link href="/account" className="button">Back to account</Link></section>}
          {snapshot && !signIn && !denied && <>
            <div className="update-line"><span>Updated {date(snapshot.generated_at, true)}</span><span>Amsterdam time · EUR</span></div>
            {activeTab === 'overview' && <>
              {owner && <OwnerList key={snapshot.viewer_email}/>}
              {metrics ? <div className="metrics"><Metric title="Paid order value" value={money(metrics.paid_value)} note={growth === null ? 'No paid value in the previous period' : `${growth >= 0 ? '+' : ''}${growth.toFixed(1)}% vs previous ${snapshot.days} days`} /><Metric title="Orders placed" value={number(metrics.orders)} note={`${number(metrics.paid_orders)} recorded as paid`} /><Metric title="Average paid order" value={money(metrics.average_order)} note="Across paid orders in this period" /><Metric title="Paying customers" value={number(metrics.customers)} note="Unique accounts or guest emails" /></div> : <div className="metrics"><Metric title="Orders placed" value={number(snapshot.order_count)} note={`In the selected ${snapshot.days} day period`} /><Metric title="To fulfil" value={number(snapshot.to_fulfil || 0)} note="All-time paid or processing orders" /><Metric title="Pending payments" value={number(snapshot.pending_payments || 0)} note="All-time orders awaiting payment" /><Metric title="Products" value={number(snapshot.product_count)} note="Current catalogue entries" /></div>}
              {metrics && <div className="overview-grid"><section className="panel"><div className="panel-heading"><div><h2>Order value over time</h2><p>{date(snapshot.from)} – {date(snapshot.to)} · by order placement date</p></div><span className="subtle">EUR</span></div><RevenueChart rows={snapshot.trend} /><p className="chart-note">Includes paid, processing and fulfilled orders. Cancelled and refunded order statuses are excluded. Stripe refunds are not reconciled here; this is recorded order value, not net revenue.</p></section><section className="panel bestsellers"><div className="panel-heading"><div><h2>Leading pieces</h2><p>Ranked by paid item value</p></div></div>{snapshot.top_pieces.length ? <ol>{snapshot.top_pieces.map((piece, i) => <li key={`${piece.product_id}-${i}`}><span className="rank">{String(i + 1).padStart(2, '0')}</span><div><strong>{piece.name}</strong><small>{number(piece.units)} {Number(piece.units) === 1 ? 'piece' : 'pieces'} sold</small></div><b>{money(piece.value)}</b></li>)}</ol> : <Empty title="Your first bestsellers start here.">Paid order items will reveal the pieces people return to.</Empty>}</section></div>}
              {canReadOrders && <div className="work-queues"><button type="button" onClick={() => { selectTab('orders'); setStatusFilter('to_fulfil'); }}><div><span>To fulfil · all time</span><strong>{number(snapshot.to_fulfil || 0)}</strong></div><p>Paid or processing orders. The order list below follows your selected date range.</p></button><button type="button" onClick={() => { selectTab('orders'); setStatusFilter('pending'); }}><div><span>Pending payments · all time</span><strong>{number(snapshot.pending_payments || 0)}</strong></div><p>Orders with a pending payment state, including unfinished checkouts.</p></button></div>}
              {canReadOrders && <section className="panel recent-orders"><div className="panel-heading"><div><h2>Recent orders</h2><p>Latest orders placed in this period</p></div><Link className="text-button" href="/admin/orders">View all orders</Link></div>{snapshot.orders.length ? ordersTable(snapshot.orders.slice(0, 5)) : <Empty title="No orders in this period.">Completed checkouts and pending orders will appear here.</Empty>}</section>}
              {!canReadOrders && <div className="notice"><Icon name="lock" size={18} /><p>Analyst access includes aggregated figures. Customer emails, individual orders and team settings are restricted.</p></div>}
            </>}
            {activeTab === 'orders' && canReadOrders && <section className="panel"><div className="panel-heading"><div><h2>Order register</h2><p>Showing the latest {snapshot.orders.length} of {number(snapshot.order_count)} orders in this period</p></div>{canReadOrders && <Link className="button" href="/admin/orders">Open order manager</Link>}</div><div className="filters"><label className="search"><Icon name="search" size={18} /><span className="sr-only">Search loaded orders by number, email or tracking code</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search loaded orders…" /></label><label className="period-control"><span className="sr-only">Order status</span><select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="all">All statuses</option><option value="to_fulfil">To fulfil</option>{Array.from(new Set(snapshot.orders.map(order => (order.status || 'pending').toLowerCase()))).sort().map(state => <option key={state} value={state}>{label(state)}</option>)}</select><Icon name="chevron" size={16} /></label></div>{filteredOrders.length ? ordersTable(filteredOrders) : <Empty title={snapshot.orders.length ? 'No matching orders.' : 'No orders in this period.'}>Try another period or clear your filters.</Empty>}{operations && <p className="section-note">Operations access is read-only in this workspace. Shipping updates are handled by an owner for now.</p>}</section>}
            {activeTab === 'products' && canReadOrders && <section className="panel"><div className="panel-heading"><div><h2>Product catalogue</h2><p>Showing the latest {snapshot.products.length} of {number(snapshot.product_count)} products</p></div>{owner && <Link href="/admin/products/new" className="button primary">New product</Link>}</div><div className="filters"><label className="search"><Icon name="search" size={18} /><span className="sr-only">Search loaded products</span><input placeholder="Search loaded products…" value={search} onChange={event => setSearch(event.target.value)} /></label></div>{filteredProducts.length ? <div className="table-scroll"><table><thead><tr><th>Product</th><th>Reference</th><th className="numeric">Price</th>{owner && <th><span className="sr-only">Manage</span></th>}</tr></thead><tbody>{filteredProducts.map(product => <tr key={product.id}><td><div className="product-cell"><span className="product-placeholder" aria-hidden="true"><ProductVisual product={product} /></span><strong>{product.name || 'Untitled product'}</strong></div></td><td className="subtle">#{product.id}</td><td className="numeric">{product.price === null ? 'Not set' : money(product.price)}</td>{owner && <td className="numeric"><Link className="text-button" href={`/admin/products/${product.id}`}>Edit product</Link></td>}</tr>)}</tbody></table></div> : <Empty title={snapshot.products.length ? 'No matching pieces.' : 'Your catalogue is ready for its first piece.'}>Products created in your store will appear here.</Empty>}<p className="section-note">Stock levels and size availability will be added when inventory is connected.</p></section>}
            {activeTab === 'team' && owner && <>
              <div className="notice"><Icon name="lock" /><p><strong>Workspace access.</strong> Analysts see aggregated statistics. Operations members can read orders and products. Owners manage team access. Staff access here is read-only; existing order and product editors are opened separately by an owner.</p></div>
              <div className="team-grid"><section className="panel"><div className="panel-heading"><div><h2>People & permissions</h2><p>{snapshot.team.filter(member => member.active).length} active members · owner accounts are protected</p></div></div><div className="filters"><label className="search"><Icon name="search" size={18} /><span className="sr-only">Search team members</span><input placeholder="Search people…" value={search} onChange={event => setSearch(event.target.value)} /></label></div><div className="member-list">{filteredTeam.map(member => <article key={member.user_id} className="member"><span className="avatar" aria-hidden="true">{(member.name || member.email).charAt(0).toUpperCase()}</span><div className="member-detail"><strong>{member.name || member.email.split('@')[0]}</strong><span>{member.email}</span><small>{roleNames[member.role]}{!member.active ? ' · Access revoked' : ''}</small></div>{member.role === 'owner' ? <span className="protected"><Icon name="lock" size={15} />Protected</span> : member.active ? <button className="text-button danger" type="button" disabled={busy} onClick={() => { setRevokeMember(member); setTeamError(''); }}>Revoke</button> : <span className="subtle">Inactive</span>}</article>)}{!filteredTeam.length && <Empty title="No matching people." />}</div></section>
              <section className="panel add-member"><div className="panel-heading"><div><h2>Grant workspace access</h2><p>Add an existing, email-confirmed account.</p></div></div><div className="form-body"><p className="form-help">Ask your colleague to create their own account at <Link href="/login">symnor.com/login</Link> and confirm their email first. Then grant access here. No shared passwords.</p><form onSubmit={submitTeam}><label>Name<input name="name" maxLength={80} autoComplete="off" placeholder="Full name (optional)" disabled={busy} /></label><label>Email address<input name="email" type="email" required maxLength={254} autoComplete="off" placeholder="colleague@example.com" disabled={busy} /></label><label>Workspace role<select name="role" disabled={busy}><option value="analyst">Analyst · statistics only</option><option value="operations">Operations · read orders & products</option></select></label><p className="form-help">To change a member’s role or restore access, submit their email again with the new role. Team members open <strong>/admin</strong> after signing in.</p><button className="button primary" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save workspace access'}</button></form></div></section></div>
              {revokeMember && <section className="notice revoke-confirm" role="group" aria-label="Confirm access revocation"><div><strong>Revoke access for {revokeMember.email}?</strong><p>They will lose access to this workspace on their next request. Their customer account stays active.</p></div><div className="confirm-actions"><button className="button" type="button" onClick={() => setRevokeMember(null)} disabled={busy}>Keep access</button><button className="button destructive" type="button" disabled={busy} onClick={() => void changeTeam({ action: 'revoke', email: revokeMember.email, role: revokeMember.role, name: revokeMember.name })}>{busy ? 'Revoking…' : 'Revoke access'}</button></div></section>}
              {teamError && <p className="notice error" role="alert">{teamError}</p>}{teamMessage && <p className="notice success" role="status">{teamMessage}</p>}
              <section className="panel activity"><div className="panel-heading"><div><h2>Access activity</h2><p>Latest changes to your team</p></div></div>{snapshot.activity.length ? <ul>{snapshot.activity.map(item => <li key={item.id}><div><strong>{item.action === 'grant' ? 'Access granted or updated' : 'Access revoked'}</strong><span>{item.target_email}{item.role ? ` · ${item.role}` : ''}</span></div><time dateTime={item.created_at}>{date(item.created_at, true)}</time></li>)}</ul> : <Empty title="No team changes yet.">Access changes made here will be recorded automatically.</Empty>}</section>
            </>}
            <footer className="workspace-footer"><span>SYMNOR — A symphony of light.</span><span>The First Wing · Brand workspace</span></footer>
          </>}
        </div>
      </div>
    </div>
    <style>{`
      .symnor-admin{--ink:#17231f;--muted:#667169;--line:#dedfd6;--paper:#f3f2eb;--green:#254741;--gold:#e3c776;padding-top:83px;min-height:100vh;background:var(--paper);color:var(--ink);font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color-scheme:light}
      .symnor-admin *{box-sizing:border-box}.symnor-admin button,.symnor-admin input,.symnor-admin select{font:inherit}.symnor-admin a{color:inherit;text-decoration:none}.symnor-admin button{cursor:pointer}.symnor-admin button:disabled,.symnor-admin select:disabled{cursor:wait;opacity:.5}.symnor-admin :is(a,button,input,select):focus-visible{outline:2px solid #9c762b;outline-offset:4px}.symnor-admin h1,.symnor-admin h2,.symnor-admin p{margin:0}.symnor-admin .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
      .symnor-admin .admin-shell{display:grid;grid-template-columns:244px minmax(0,1fr);max-width:2100px;margin:auto;min-height:calc(100vh - 83px)}
      .symnor-admin .sidebar{background:#15231f;color:#e8e9df;padding:34px 20px 24px;display:flex;flex-direction:column;position:sticky;top:83px;height:calc(100vh - 83px);border-right:1px solid #31413b;overflow-y:auto}
      .symnor-admin .workspace-brand{display:flex;align-items:center;gap:12px;padding:0 10px 38px}.symnor-admin .brand-mark{display:grid;place-items:center;width:32px;height:38px;flex-shrink:0;color:var(--gold)}.symnor-admin .brand-mark svg{display:block;width:100%;height:auto}.symnor-admin .wordmark{display:block;width:100px}.symnor-admin .wordmark svg{display:block;width:100%;height:auto}.symnor-admin .workspace-label{display:block;font-size:12px;color:#b1beb5;margin-top:3px}.symnor-admin .nav-label{font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:#a9b5ad;padding:0 12px;margin-bottom:12px}.symnor-admin .workspace-nav{display:grid;gap:5px}.symnor-admin .nav-item{width:100%;display:flex;align-items:center;gap:12px;padding:13px 12px;border:0;background:transparent;color:#c2cdc4;text-align:left;font-size:14px;border-radius:4px}.symnor-admin .nav-item:hover{background:#263a31;color:white}.symnor-admin .nav-item.selected{background:#314b40;color:#fff}.symnor-admin .nav-item.selected svg{color:var(--gold)}.symnor-admin .nav-count{margin-left:auto;background:#182d22;padding:1px 7px;border-radius:3px;font-size:12px}.symnor-admin .sidebar-bottom{margin-top:auto;padding-top:32px}.symnor-admin .chapter{padding:24px 12px;border-top:1px solid #3e4c44;margin-bottom:16px}.symnor-admin .chapter>span{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}.symnor-admin .chapter strong{display:block;font:italic 23px/1.25 Georgia,serif;margin:12px 0}.symnor-admin .chapter p{font-size:12px;color:#b4beb7}
      .symnor-admin .workspace-content{min-width:0}.symnor-admin .workspace-header{min-height:78px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 38px;background:#faf9f4}.symnor-admin .breadcrumb{font-size:14px;color:var(--muted)}.symnor-admin .breadcrumb span{margin:0 12px;color:#9da79f}.symnor-admin .viewer{display:flex;align-items:center;gap:12px;font-size:12px;color:var(--muted)}.symnor-admin .viewer b{color:var(--green);font-weight:500;border:1px solid #cfd7cc;background:#edf0e7;padding:4px 10px;border-radius:4px}.symnor-admin .workspace-body{padding:36px 38px 24px;max-width:1600px;margin:auto}.symnor-admin .page-heading{display:flex;justify-content:space-between;align-items:center;gap:24px;margin-bottom:22px}.symnor-admin .eyebrow{font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:10px}.symnor-admin h1{font:normal clamp(36px,3.8vw,58px)/1.07 Georgia,'Times New Roman',serif;letter-spacing:-.04em}.symnor-admin .intro{color:var(--muted);font-size:14px;margin-top:12px;max-width:600px}.symnor-admin .heading-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}.symnor-admin .button{border:1px solid #cdd2c8;background:#faf9f3;color:var(--ink);display:inline-flex;gap:9px;justify-content:center;align-items:center;min-height:43px;padding:10px 16px;font-size:14px;border-radius:4px;font-weight:500;white-space:nowrap}.symnor-admin .button:hover{border-color:var(--green);background:#e8ece2}.symnor-admin .button.primary{color:#fff;background:var(--green);border-color:var(--green)}.symnor-admin .button.primary:hover{background:#17372e}.symnor-admin .button.destructive{background:#8c3831;color:white;border-color:#8c3831}.symnor-admin .period-control{position:relative;display:flex;align-items:center}.symnor-admin .period-control select{appearance:none;background:#faf9f3;border:1px solid #cdd2c8;border-radius:4px;min-height:43px;padding:9px 36px 9px 14px;color:var(--ink);font-size:14px}.symnor-admin .period-control svg{position:absolute;right:11px;pointer-events:none}.symnor-admin .update-line{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:var(--muted);margin-bottom:18px}
      .symnor-admin .metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:22px}.symnor-admin .metric{background:#fbfaf5;border:1px solid var(--line);padding:23px 22px 20px;border-radius:5px;min-width:0}.symnor-admin .metric>p{font-size:14px;color:#4f5c53}.symnor-admin .metric>strong{display:block;font-weight:400;font-size:clamp(25px,2.4vw,36px);line-height:1.2;letter-spacing:-.045em;margin:15px 0 12px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.symnor-admin .metric>span{display:block;font-size:12px;color:var(--muted)}
      .symnor-admin .overview-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(280px,1fr);gap:22px;margin-bottom:22px}.symnor-admin .panel{border:1px solid var(--line);background:#fbfaf5;border-radius:5px;min-width:0;overflow:hidden}.symnor-admin .panel-heading{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:23px 24px 20px}.symnor-admin h2{font-size:18px;font-weight:500;letter-spacing:-.02em}.symnor-admin .panel-heading p{font-size:12px;color:var(--muted);margin-top:5px}.symnor-admin .subtle{font-size:13px;color:var(--muted)}.symnor-admin .chart{padding:0 22px}.symnor-admin .chart svg{display:block;width:100%;height:auto}.symnor-admin .chart-toggle{margin:0 24px 14px}.symnor-admin .chart-note{font-size:12px;color:var(--muted);padding:0 24px 20px;line-height:1.7}.symnor-admin .text-button{display:inline-flex;align-items:center;background:transparent;border:0;padding:3px 0;font-size:14px;font-weight:500;color:var(--green);text-decoration:underline;text-underline-offset:4px;white-space:nowrap}.symnor-admin .text-button:hover{color:#8f6724}.symnor-admin .bestsellers ol{list-style:none;padding:0 24px 12px;margin:0}.symnor-admin .bestsellers li{display:flex;gap:12px;align-items:center;padding:17px 0;border-top:1px solid var(--line)}.symnor-admin .rank{font-size:12px;color:#7a8479;width:18px}.symnor-admin .bestsellers li>div{flex:1;min-width:0}.symnor-admin .bestsellers li strong{font-size:14px;font-weight:500;display:block}.symnor-admin .bestsellers small{display:block;font-size:12px;color:var(--muted);margin-top:3px}.symnor-admin .bestsellers li>b{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
      .symnor-admin .empty{padding:46px 24px;text-align:center;min-height:150px;display:flex;flex-direction:column;justify-content:center;color:var(--muted);font-size:14px}.symnor-admin .empty .empty-title{font:normal 23px/1.3 Georgia,serif;color:#34473c;margin-bottom:8px}.symnor-admin .empty>p:last-child{max-width:430px;margin-left:auto;margin-right:auto}.symnor-admin .work-queues{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:0 0 22px}.symnor-admin .work-queues>button{padding:20px 24px;border:1px solid var(--line);border-radius:5px;background:#e8ecdf;text-align:left;color:var(--ink)}.symnor-admin .work-queues>button:hover{border-color:#82947e}.symnor-admin .work-queues>button>div{display:flex;align-items:center;justify-content:space-between;gap:12px}.symnor-admin .work-queues span{font-size:14px;font-weight:500}.symnor-admin .work-queues strong{font-size:28px;font-weight:400}.symnor-admin .work-queues p{margin-top:8px;color:#5d6b5b;font-size:12px;max-width:430px}
      .symnor-admin .table-scroll{overflow:auto;max-width:100%}.symnor-admin table{border-collapse:collapse;width:100%;text-align:left;font-size:14px}.symnor-admin th{font-weight:400;font-size:12px;color:var(--muted);background:#f3f4ed;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 24px;white-space:nowrap}.symnor-admin td{padding:17px 24px;border-bottom:1px solid #e8e9e1;vertical-align:middle}.symnor-admin tr:last-child td{border-bottom:0}.symnor-admin tbody tr:hover{background:#f4f4ed}.symnor-admin td small{display:block;font-size:12px;color:var(--muted);margin-top:3px;max-width:270px;overflow-wrap:anywhere}.symnor-admin .numeric{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.symnor-admin .nowrap{white-space:nowrap}.symnor-admin .order-id{font-weight:500;white-space:nowrap}.symnor-admin .email{display:block;max-width:270px;overflow-wrap:anywhere}.symnor-admin .status{font-size:12px;padding:4px 9px;border-radius:3px;display:inline-block;text-transform:capitalize;white-space:nowrap;border:1px solid transparent}.symnor-admin .status.green{background:#e8efdf;color:#3d5d30;border-color:#d6e2ca}.symnor-admin .status.amber{background:#f4edd7;color:#796128;border-color:#e9dfbd}.symnor-admin .status.blue{background:#e4edf0;color:#315b68;border-color:#cfdee3}.symnor-admin .status.grey{background:#edebe7;color:#66625c;border-color:#dedbd5}.symnor-admin .filters{display:flex;gap:16px;padding:0 24px 22px}.symnor-admin .search{min-width:0;display:flex;align-items:center;gap:10px;border:1px solid #cdd2c8;border-radius:4px;background:#fffef9;padding:0 12px;flex:1;color:var(--muted)}.symnor-admin .search input{padding:11px 0;width:100%;min-width:0;border:0;background:transparent;outline:0;font-size:14px;color:var(--ink)}.symnor-admin .search:focus-within{outline:2px solid #9c762b;outline-offset:2px}.symnor-admin .search input:focus-visible{outline:0}.symnor-admin .section-note{font-size:13px;color:var(--muted);padding:18px 24px;border-top:1px solid var(--line)}.symnor-admin .product-cell{display:flex;gap:14px;align-items:center;min-width:180px}.symnor-admin .product-cell strong{font-size:14px;font-weight:500}.symnor-admin .product-placeholder{background:#e9e9df;color:#738071;display:grid;place-items:center;width:43px;height:53px;flex-shrink:0;border-radius:3px}.symnor-admin .daily-values{max-height:300px}
      .symnor-admin .notice{display:flex;gap:12px;align-items:flex-start;background:#e9ede3;border:1px solid #cdd6c4;border-radius:4px;padding:16px 18px;font-size:14px;color:#40523e;margin-bottom:22px}.symnor-admin .notice svg{flex-shrink:0;margin-top:2px}.symnor-admin .notice.error{background:#fbede7;border-color:#e5c7bb;color:#823e2b}.symnor-admin .notice.error .text-button{margin-left:auto;color:inherit}.symnor-admin .notice.success{background:#e4eddd;color:#38542e}.symnor-admin .team-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(300px,1fr);gap:22px;margin-bottom:22px}.symnor-admin .member-list{padding:0 24px 12px}.symnor-admin .member{display:flex;gap:12px;align-items:center;border-top:1px solid var(--line);padding:20px 0}.symnor-admin .avatar{width:38px;height:38px;background:#e4e9dc;display:grid;place-items:center;border-radius:50%;font:22px Georgia,serif;flex-shrink:0}.symnor-admin .member-detail{min-width:0;flex:1}.symnor-admin .member-detail strong{font-size:14px;font-weight:500;display:block;overflow-wrap:anywhere}.symnor-admin .member-detail>span{display:block;font-size:12px;color:var(--muted);overflow-wrap:anywhere}.symnor-admin .member-detail small{font-size:12px;display:block;color:var(--green);margin-top:4px}.symnor-admin .protected{font-size:12px;color:var(--muted);display:flex;gap:5px;align-items:center}.symnor-admin .danger{color:#8c3831}.symnor-admin .form-body{padding:0 24px 24px}.symnor-admin .form-help{font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:18px}.symnor-admin .form-help a{text-decoration:underline;text-underline-offset:3px}.symnor-admin form{display:grid;gap:17px}.symnor-admin form label{display:grid;gap:7px;font-size:14px;color:#465647}.symnor-admin form :is(input,select){width:100%;min-height:44px;background:#fffef9;border:1px solid #cdd2c8;border-radius:4px;padding:10px 12px;color:var(--ink);font-size:14px}.symnor-admin form .form-help{margin:0}.symnor-admin .revoke-confirm{align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fbede7;color:#823e2b;border-color:#e5c7bb}.symnor-admin .revoke-confirm p{font-size:13px;margin-top:6px}.symnor-admin .confirm-actions{display:flex;gap:10px}.symnor-admin .activity ul{list-style:none;padding:0 24px 12px;margin:0}.symnor-admin .activity li{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid var(--line);padding:16px 0}.symnor-admin .activity strong{font-size:14px;font-weight:500}.symnor-admin .activity span{font-size:12px;color:var(--muted);display:block;margin-top:3px;overflow-wrap:anywhere}.symnor-admin .activity time{font-size:12px;color:var(--muted);white-space:nowrap}.symnor-admin .workspace-footer{display:flex;justify-content:space-between;gap:16px;padding:32px 0 0;margin-top:16px;color:var(--muted);font-size:12px;border-top:1px solid var(--line)}.symnor-admin .loading-state{display:flex;align-items:center;gap:12px;justify-content:center;padding:100px 20px;color:var(--muted);font-size:14px}.symnor-admin .loading-ring{width:20px;height:20px;border:2px solid #cbd4c5;border-top-color:var(--green);border-radius:50%;animation:symnor-admin-spin 1s linear infinite}.symnor-admin .access-state{padding:55px 25px;text-align:center;display:flex;align-items:center;flex-direction:column;gap:18px}.symnor-admin .access-state h2{font:32px Georgia,serif}.symnor-admin .access-state p{color:var(--muted);max-width:460px;font-size:14px}@keyframes symnor-admin-spin{to{transform:rotate(360deg)}}
      @media(min-width:1700px){.symnor-admin .workspace-body{padding-top:46px}.symnor-admin .chart svg{max-height:310px}.symnor-admin .metric{padding:28px}}
      @media(max-width:1250px){.symnor-admin .admin-shell{grid-template-columns:210px minmax(0,1fr)}.symnor-admin .workspace-body{padding:30px 24px}.symnor-admin .workspace-header{padding:18px 24px}.symnor-admin .overview-grid{grid-template-columns:minmax(0,1fr)}.symnor-admin .bestsellers ol{display:grid;grid-template-columns:1fr 1fr;column-gap:30px}.symnor-admin .metric{padding:20px 16px}.symnor-admin .heading-actions .refresh span{display:none}.symnor-admin .team-grid{grid-template-columns:1fr}.symnor-admin .member-detail>span{font-size:13px}}
      @media(max-width:950px){.symnor-admin .admin-shell{display:block}.symnor-admin .sidebar{position:static;height:auto;padding:16px 20px;display:block;overflow:visible}.symnor-admin .workspace-brand,.symnor-admin .nav-label,.symnor-admin .chapter{display:none}.symnor-admin .workspace-nav{display:flex;gap:5px;overflow-x:auto}.symnor-admin .nav-item{width:auto;white-space:nowrap;padding:11px 14px;flex-shrink:0}.symnor-admin .sidebar-bottom{padding:0;margin:0;display:flex;justify-content:space-between;border-top:1px solid #3e4c44;margin-top:10px;padding-top:6px}.symnor-admin .sidebar-bottom .nav-item{font-size:12px}.symnor-admin .sidebar-bottom svg{width:15px;height:15px}.symnor-admin .workspace-header{min-height:62px}.symnor-admin .metrics{gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}.symnor-admin .metric>strong{font-size:34px}.symnor-admin .viewer>span{max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
      @media(max-width:600px){.symnor-admin .workspace-header{padding:14px 18px}.symnor-admin .breadcrumb{font-size:12px}.symnor-admin .viewer>span{display:none}.symnor-admin .workspace-body{padding:27px 16px 20px}.symnor-admin .page-heading{display:block}.symnor-admin h1{font-size:40px}.symnor-admin .heading-actions{margin-top:22px}.symnor-admin .heading-actions .refresh span{display:inline}.symnor-admin .heading-actions>*:first-child{flex:1}.symnor-admin .heading-actions select{width:100%}.symnor-admin .workspace-nav .nav-item{font-size:13px;padding:10px}.symnor-admin .workspace-nav .nav-item svg{width:17px}.symnor-admin .nav-count{display:none}.symnor-admin .sidebar{padding:12px 10px}.symnor-admin .panel-heading{padding:20px 18px;align-items:flex-start}.symnor-admin .panel-heading .button{padding:8px 10px;font-size:12px;min-height:38px}.symnor-admin .panel-heading h2{font-size:17px}.symnor-admin .metrics{gap:10px}.symnor-admin .metric{padding:18px 14px}.symnor-admin .metric>p{font-size:13px}.symnor-admin .metric>strong{font-size:28px;margin:13px 0 10px}.symnor-admin .metric>span{font-size:12px}.symnor-admin .work-queues{grid-template-columns:1fr;gap:12px}.symnor-admin .bestsellers ol{display:block;padding:0 18px 12px}.symnor-admin .chart{padding:0 8px}.symnor-admin .chart-toggle{margin-left:18px}.symnor-admin .chart-note{padding:0 18px 18px}.symnor-admin .filters{padding:0 18px 18px;flex-direction:column;gap:10px}.symnor-admin .filters .period-control select{width:100%}.symnor-admin td,.symnor-admin th{padding:14px 18px}.symnor-admin .member-list{padding:0 18px 10px}.symnor-admin .protected{font-size:0}.symnor-admin .form-body{padding:0 18px 22px}.symnor-admin .activity li{align-items:flex-start}.symnor-admin .activity ul{padding:0 18px 10px}.symnor-admin .activity time{font-size:11px}.symnor-admin .workspace-footer{display:block;font-size:12px}.symnor-admin .workspace-footer>span{display:block;margin-top:5px}.symnor-admin .update-line{font-size:11px}.symnor-admin .confirm-actions{flex-wrap:wrap}.symnor-admin .notice{font-size:13px}}
      @media(prefers-reduced-motion:reduce){.symnor-admin *{animation:none!important;scroll-behavior:auto!important}}
    `}</style>
  </main>;
}


