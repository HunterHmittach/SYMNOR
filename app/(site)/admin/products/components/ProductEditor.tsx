"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import Link from "next/link";
import supabase from "@/lib/supabase";
import ProductVisual, { invalidateCollectionMediaCache } from "@/app/(site)/components/ProductVisual";

type Draft = { name:string; price:string; description:string; image_url:string; category:string; product_type:string; garment_shape:string; color:string; tone:string; accent:string; material:string; fit:string; detail:string };
type Product = Omit<Draft,"price"> & { id:string; price:number|null; slug:string|null; collection_name:string|null; collection_index:string|null };
type Saved = { role:"owner"; product:Product; version:string };
const empty:Draft={name:"",price:"",description:"",image_url:"",category:"upper",product_type:"",garment_shape:"hoodie",color:"",tone:"#161616",accent:"#d5d0c6",material:"",fit:"",detail:""};
function toDraft(product:Product):Draft {
  const draft={...empty};
  for(const key of Object.keys(empty) as (keyof Draft)[]){
    const value=product[key];
    draft[key]=value===null||value===undefined ? (key==='tone'||key==='accent'||key==='category'||key==='garment_shape'?empty[key]:"") : String(value);
  }
  return draft;
}
function validSaved(value:unknown):value is Saved {
  if(!value||typeof value!=="object")return false;
  const result=value as Saved;
  return result.role==='owner'&&typeof result.version==='string'&&/^[a-f0-9]{32}$/.test(result.version)&&!!result.product&&typeof result.product.id==='string'&&typeof result.product.name==='string';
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


export default function ProductEditor({productId}:{productId:string}) {
  const [saved,setSaved]=useState<Saved|null>(null);
  const [draft,setDraft]=useState<Draft>({...empty});
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState<'save'|'upload'|null>(null);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [access,setAccess]=useState<'unknown'|'allowed'|'signin'|'denied'>('unknown');
  const [conflict,setConflict]=useState(false);
  const controller=useRef<AbortController|null>(null);
  const sequence=useRef(0);
  const busyRef=useRef(false);
  const viewer=useRef<string|null>(null);
  const uploadInput=useRef<HTMLInputElement|null>(null);
  const dirty=!!saved&&JSON.stringify(draft)!==JSON.stringify(toDraft(saved.product));

  const deny=useCallback((mode:'signin'|'denied')=>{
    ++sequence.current;controller.current?.abort();
    setSaved(null);setDraft({...empty});setError('');setNotice('');setConflict(false);setAccess(mode);setLoading(false);setBusy(null);busyRef.current=false;
  },[]);
  const authHeaders=useCallback(async()=>{
    const {data,error:sessionError}=await supabase.auth.getSession();
    if(sessionError)throw new Error('Your session could not be checked. Please retry.');
    if(!data.session){deny('signin');return null;}
    if(viewer.current&&viewer.current!==data.session.user.id){deny('signin');return null;}
    viewer.current=data.session.user.id;
    return {Authorization:`Bearer ${data.session.access_token}`};
  },[deny]);
  const load=useCallback(async()=>{
    const current=++sequence.current;controller.current?.abort();const abort=new AbortController();controller.current=abort;
    setLoading(true);setError('');setNotice('');
    try{
      const headers=await authHeaders();if(!headers||abort.signal.aborted)return;
      const response=await fetch(`/api/admin/products/${productId}`,{headers,cache:'no-store',signal:abort.signal});
      const result=await response.json();if(abort.signal.aborted||sequence.current!==current)return;
      if(response.status===401||response.status===403){deny(response.status===401?'signin':'denied');return;}
      if(!response.ok)throw new Error(result.error||'The product could not be loaded.');
      if(!validSaved(result))throw new Error('The editor returned an unexpected response.');
      setSaved(result);setDraft(toDraft(result.product));setAccess('allowed');setConflict(false);
    }catch(caught){if(!abort.signal.aborted&&sequence.current===current)setError(caught instanceof Error?caught.message:'The product could not be loaded.');}
    finally{if(!abort.signal.aborted&&sequence.current===current)setLoading(false);}
  },[authHeaders,deny,productId]);
  useEffect(()=>{void load();return()=>{++sequence.current;controller.current?.abort();};},[load]);
  useEffect(()=>{
    const {data}=supabase.auth.onAuthStateChange((event,session)=>{
      if(!session||event==='SIGNED_OUT'){viewer.current=null;deny('signin');}
      else if(viewer.current&&session.user.id!==viewer.current){deny('signin');}
    });
    return()=>data.subscription.unsubscribe();
  },[deny]);
  useEffect(()=>{
    if(!dirty)return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);
  },[dirty]);
  function leave(event:MouseEvent<HTMLAnchorElement>){if(dirty&&!window.confirm('Discard your unsaved product changes?'))event.preventDefault();}
  function change(key:keyof Draft,value:string){setDraft(previous=>({...previous,[key]:value}));setNotice('');}
  async function save(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!saved||busyRef.current||conflict)return;
    busyRef.current=true;setBusy('save');setError('');setNotice('');
    const current=++sequence.current;controller.current?.abort();const abort=new AbortController();controller.current=abort;
    try{
      const headers=await authHeaders();if(!headers||abort.signal.aborted)return;
      const changes={...draft,price:draft.price.trim()||null,image_url:draft.image_url.trim()||null};
      const response=await fetch(`/api/admin/products/${productId}`,{method:'PATCH',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({version:saved.version,changes}),signal:abort.signal});
      const result=await response.json();if(abort.signal.aborted||sequence.current!==current)return;
      if(response.status===401||response.status===403){deny(response.status===401?'signin':'denied');return;}
      if(response.status===409)setConflict(true);
      if(!response.ok)throw new Error(result.error||'The product could not be saved.');
      if(!validSaved(result))throw new Error('The save returned an unexpected response. Reload the product to check its saved state.');
      setSaved(result);setDraft(toDraft(result.product));setNotice('Product saved.');invalidateCollectionMediaCache();
    }catch(caught){if(!abort.signal.aborted&&sequence.current===current)setError(caught instanceof Error?caught.message:'The product could not be saved. Reload the saved version to check its state.');}
    finally{if(sequence.current===current){busyRef.current=false;setBusy(null);}}
  }
  async function upload(file:File){
    if(busyRef.current)return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>4_194_304){setError('Choose a JPG, PNG or WebP image up to 4 MB.');return;}
    busyRef.current=true;setBusy('upload');setError('');setNotice('');
    const current=++sequence.current;controller.current?.abort();const abort=new AbortController();controller.current=abort;
    try{
      const headers=await authHeaders();if(!headers||abort.signal.aborted)return;
      const form=new FormData();form.set('file',file);
      const response=await fetch(`/api/admin/products/${productId}/image`,{method:'POST',headers,body:form,signal:abort.signal});
      const result=await response.json();if(abort.signal.aborted||sequence.current!==current)return;
      if(response.status===401||response.status===403){deny(response.status===401?'signin':'denied');return;}
      if(!response.ok)throw new Error(result.error||'The image could not be uploaded.');
      if(typeof result.image_url!=='string')throw new Error('The image address was not returned.');
      change('image_url',result.image_url);setNotice('Photo uploaded. Save changes to use it on this product.');
    }catch(caught){if(!abort.signal.aborted&&sequence.current===current)setError(caught instanceof Error?caught.message:'The image could not be uploaded.');}
    finally{if(sequence.current===current){busyRef.current=false;setBusy(null);}}
  }
  function reload(){if(!dirty||window.confirm('Reload the saved product and discard your unsaved changes?'))void load();}

  return <main className="symnor-editor">
    <aside className="editor-sidebar"><div className="editor-brand"><span className="brand-symbol"><SymnorSymbol/></span><div className="brand-copy"><SymnorWordmark/><span>Brand workspace</span></div></div><p className="nav-label">Workspace</p><nav aria-label="Workspace"><Link href="/admin" onClick={leave}>Overview</Link><Link href="/admin/orders" onClick={leave}>Orders</Link><Link href="/admin/products" className="selected" onClick={leave}>Products</Link></nav><div className="sidebar-bottom"><span>The First Wing</span><strong>A symphony of light.</strong><p>Tangier / Amsterdam</p><Link href="/shop" onClick={leave}>View storefront ↗</Link></div></aside>
    <div className="editor-workspace"><header className="editor-top"><span>Workspace / Products / Edit</span><Link href="/admin/products" onClick={leave}>← Back to products</Link></header><div className="editor-body">
      <div className="editor-heading"><p className="eyebrow">SYMNOR / Product editor</p><h1>{saved?draft.name||'Untitled piece':'Edit piece.'}</h1><p className="intro">Consider every detail. Keep the piece true to your collection.</p></div>
      {error&&<div className="notice error" role="alert"><span>{error}</span>{!busy&&<button type="button" className="text-button" onClick={reload}>{conflict?'Reload saved version':'Reload product'}</button>}</div>}
      {notice&&<p className="notice" role="status">{notice}</p>}
      {access==='signin'?<section className="panel access"><h2>Sign in to your workspace.</h2><p>Use an active owner account to edit products.</p><Link className="button primary" href="/admin/login">Sign in</Link></section>
      :access==='denied'?<section className="panel access"><h2>Owner access required.</h2><p>Your account cannot edit products.</p><Link className="button" href="/admin">Back to workspace</Link></section>
      :loading?<section className="panel access" aria-live="polite">Loading your product…</section>
      :!saved?<section className="panel access"><h2>The product is unavailable.</h2><button className="button" type="button" onClick={()=>void load()}>Try again</button></section>
      :<div className="editor-grid"><form onSubmit={save} aria-busy={!!busy}>
        <fieldset className="panel" disabled={!!busy}><legend>Product details</legend><div className="field-grid">
          <label className="wide">Product name<input required minLength={2} maxLength={200} value={draft.name} onChange={event=>change('name',event.target.value)}/></label>
          <label>Price (EUR)<input type="number" min="0.01" max="999999.99" step="0.01" placeholder="Not set" value={draft.price} onChange={event=>change('price',event.target.value)}/><small>Leave blank while pricing is undecided.</small></label>
          <label>Category<select value={draft.category} onChange={event=>change('category',event.target.value)}><option value="upper">Tops</option><option value="lower">Trousers</option><option value="accessories">Objects</option></select></label>
          <label>Product type<input maxLength={80} placeholder="For example, Zip hoodie" value={draft.product_type} onChange={event=>change('product_type',event.target.value)}/></label>
          <label>Colour name<input maxLength={80} placeholder="For example, Ink" value={draft.color} onChange={event=>change('color',event.target.value)}/></label>
          <label className="wide">Description<textarea rows={5} maxLength={8000} value={draft.description} onChange={event=>change('description',event.target.value)}/></label>
          <label>Material<input maxLength={160} value={draft.material} onChange={event=>change('material',event.target.value)}/></label><label>Fit<input maxLength={160} value={draft.fit} onChange={event=>change('fit',event.target.value)}/></label>
          <label className="wide">Details<input maxLength={500} value={draft.detail} onChange={event=>change('detail',event.target.value)}/></label>
        </div></fieldset>
        <fieldset className="panel" disabled={!!busy}><legend>Main photograph</legend><p className="help">Use a product photograph when it is ready. Without one, the illustration stays visible.</p><div className="photo-actions"><label className="button">{busy==='upload'?'Uploading…':'Upload photo'}<input ref={uploadInput} className="file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={event=>{const file=event.target.files?.[0];event.target.value='';if(file)void upload(file);}}/></label><button className="text-button" type="button" onClick={()=>change('image_url','')} disabled={!draft.image_url}>Use illustration</button><small>JPG, PNG or WebP · Up to 4 MB</small></div><label>Image address<input maxLength={2048} placeholder="https://… or /image.jpg" value={draft.image_url} onChange={event=>change('image_url',event.target.value)}/></label></fieldset>
        <fieldset className="panel" disabled={!!busy}><legend>Illustration</legend><p className="help">Choose the garment and its colours for the photo fallback.</p><div className="field-grid"><label>Drawing<select value={draft.garment_shape} onChange={event=>change('garment_shape',event.target.value)}><option value="hoodie">Zip hoodie</option><option value="tee">T-shirt</option><option value="trouser">Trouser</option><option value="chain">Chain</option><option value="cap">Cap</option></select></label><label>Garment colour<input type="color" value={draft.tone} onChange={event=>change('tone',event.target.value)}/></label><label>Detail colour<input type="color" value={draft.accent} onChange={event=>change('accent',event.target.value)}/></label></div></fieldset>
        <div className="save-bar"><span role="status">{busy==='upload'?'Uploading photo…':dirty?'Unsaved changes':'All changes saved'}</span><button className="button primary" type="submit" disabled={!!busy||!dirty||conflict}>{busy==='save'?'Saving…':'Save changes'}</button></div>
      </form><aside className="preview-column"><section className="panel preview"><div className="preview-heading"><h2>Preview</h2><span>{saved.product.collection_name||'Product'}</span></div><div className="preview-image"><ProductVisual product={{...draft,slug:saved.product.slug}} useCatalogue={false}/></div><div className="preview-copy"><h2>{draft.name||'Untitled piece'}</h2><p>{draft.product_type}{draft.color?` · ${draft.color}`:''}</p><p className="preview-price">{draft.price?new Intl.NumberFormat('en-GB',{style:'currency',currency:'EUR'}).format(Number(draft.price)):'Price not set'}</p></div></section><section className="panel reference"><h2>Product reference</h2><p>#{saved.product.id}</p>{saved.product.slug&&<><span>Collection URL</span><code>/shop/{saved.product.slug}</code><Link className="text-button" href={`/shop/${saved.product.slug}`} target="_blank" rel="noopener noreferrer">View saved piece ↗</Link></>}<p className="help">Saving product details does not enable sales or change existing orders.</p></section></aside></div>}
    </div></div>
    <style>{`
.symnor-editor{--ink:#17261f;--muted:#667468;--line:#dce0d4;--green:#24463d;display:grid;grid-template-columns:244px minmax(0,1fr);padding-top:83px;min-height:100vh;background:#f3f2ea;color:var(--ink);font:14px/1.6 Arial,Helvetica,sans-serif}.symnor-editor *{box-sizing:border-box}.symnor-editor :is(p,h1,h2){margin:0}.symnor-editor a{color:inherit;text-decoration:none}.symnor-editor :is(button,input,textarea,select){font:inherit}.symnor-editor :is(a,button,input,textarea,select):focus-visible{outline:2px solid #9c762b;outline-offset:3px}.symnor-editor button{cursor:pointer}.symnor-editor button:disabled{opacity:.5;cursor:default}.symnor-editor .editor-sidebar{position:sticky;top:83px;height:calc(100vh - 83px);display:flex;flex-direction:column;background:#14231d;color:#eef0e5;padding:32px 20px;overflow:auto}.symnor-editor .editor-brand{display:flex;gap:12px;align-items:center;padding:0 10px 38px}.symnor-editor .brand-symbol{width:32px;color:#dcc16a;flex-shrink:0}.symnor-editor .brand-copy>svg{width:100px;height:auto;display:block}.symnor-editor .brand-symbol svg{width:100%;height:auto;display:block}.symnor-editor .brand-copy>span{display:block;color:#b1beb5;font-size:12px;margin-top:3px}.symnor-editor .nav-label{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#a9b5ad;padding:0 12px;margin-bottom:12px}.symnor-editor nav{display:grid;gap:5px}.symnor-editor nav a{padding:13px 15px;border-radius:4px;color:#c2cdc4}.symnor-editor nav a:hover{background:#263a31}.symnor-editor nav a.selected{background:#314b40;color:white}.symnor-editor .sidebar-bottom{margin-top:auto;border-top:1px solid #3e4c44;padding:24px 12px 0}.symnor-editor .sidebar-bottom>span{color:#dcc16a;text-transform:uppercase;font-size:12px;letter-spacing:.12em}.symnor-editor .sidebar-bottom strong{display:block;font:italic 23px/1.25 Georgia,serif;margin:12px 0}.symnor-editor .sidebar-bottom p{font-size:12px;color:#b4beb7}.symnor-editor .sidebar-bottom>a{display:block;margin-top:36px;font-size:13px}.symnor-editor .editor-workspace{min-width:0}.symnor-editor .editor-top{min-height:78px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:20px;padding:18px 38px;background:#faf9f3;color:var(--muted);font-size:13px}.symnor-editor .editor-top>a{text-decoration:underline;text-underline-offset:4px}.symnor-editor .editor-body{padding:36px 38px 40px;max-width:1700px;margin:auto}.symnor-editor .editor-heading{margin-bottom:28px}.symnor-editor .eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:.15em;color:var(--muted);margin-bottom:10px}.symnor-editor h1{font:56px/1.1 Georgia,serif;letter-spacing:-.04em;overflow-wrap:anywhere}.symnor-editor .intro{color:var(--muted);margin-top:16px}.symnor-editor .editor-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(280px,1fr);gap:24px;align-items:start}.symnor-editor form{min-width:0;display:grid;gap:22px}.symnor-editor .panel{border:1px solid var(--line);border-radius:5px;background:#fbfaf4;min-width:0}.symnor-editor fieldset{margin:0;padding:22px 24px 26px}.symnor-editor legend{font-size:20px;font-weight:400;padding:0 8px;letter-spacing:-.02em}.symnor-editor .field-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.symnor-editor label{display:grid;gap:7px;min-width:0;color:#465647;font-size:13px}.symnor-editor .wide{grid-column:1/-1}.symnor-editor :is(input,textarea,select){width:100%;min-width:0;min-height:44px;background:#fffef9;border:1px solid #cdd2c8;border-radius:4px;padding:10px 12px;color:var(--ink)}.symnor-editor textarea{resize:vertical;line-height:1.7}.symnor-editor input[type=color]{height:44px;padding:5px;cursor:pointer}.symnor-editor .help,.symnor-editor small{font-size:12px;color:var(--muted);line-height:1.7}.symnor-editor .help{margin-bottom:18px}.symnor-editor .photo-actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px}.symnor-editor .button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;background:#faf9f3;border:1px solid #cdd2c8;border-radius:4px;padding:10px 16px;font-size:14px;color:var(--ink);cursor:pointer;white-space:nowrap}.symnor-editor .button:hover{background:#ebeee4}.symnor-editor .button.primary{background:var(--green);border-color:var(--green);color:white}.symnor-editor .text-button{background:none;border:0;padding:0;min-height:36px;display:inline-flex;align-items:center;color:var(--green);font-size:13px;text-decoration:underline;text-underline-offset:4px}.symnor-editor .file-input{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;padding:0;border:0}.symnor-editor label.button:focus-within{outline:2px solid #9c762b;outline-offset:3px}.symnor-editor .save-bar{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;border-top:1px solid var(--line)}.symnor-editor .save-bar>span{font-size:12px;color:var(--muted)}.symnor-editor .preview-column{position:sticky;top:105px;display:grid;gap:20px}.symnor-editor .preview-heading{display:flex;justify-content:space-between;gap:14px;align-items:center;padding:20px}.symnor-editor .preview-heading h2{font-size:17px;font-weight:400}.symnor-editor .preview-heading span{font-size:11px;color:var(--muted)}.symnor-editor .preview{overflow:hidden}.symnor-editor .preview-image{width:100%;aspect-ratio:500/650;max-height:520px;overflow:hidden;background:#dedad1}.symnor-editor .preview-copy{padding:22px}.symnor-editor .preview-copy h2{font:28px/1.2 Georgia,serif;overflow-wrap:anywhere}.symnor-editor .preview-copy p{color:var(--muted);font-size:13px;margin-top:8px}.symnor-editor .preview-copy .preview-price{color:var(--ink);margin-top:18px}.symnor-editor .reference{padding:22px}.symnor-editor .reference h2{font-size:16px;font-weight:400}.symnor-editor .reference>p{margin-top:10px}.symnor-editor .reference>span{display:block;font-size:12px;color:var(--muted);margin-top:16px}.symnor-editor .reference code{display:block;font-size:12px;margin-top:7px;overflow-wrap:anywhere}.symnor-editor .reference>a{margin-top:10px}.symnor-editor .reference .help{margin:18px 0 0}.symnor-editor .notice{background:#e9ede3;border:1px solid #cdd6c4;border-radius:4px;padding:16px 18px;font-size:14px;color:#40523e;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}.symnor-editor .notice.error{background:#fbede7;border-color:#e5c7bb;color:#823e2b}.symnor-editor .notice .text-button{color:inherit}.symnor-editor .access{padding:55px 25px;display:grid;justify-items:center;gap:18px;text-align:center}.symnor-editor .access h2{font:32px Georgia,serif}.symnor-editor .access p{color:var(--muted)}
@media(max-width:1250px){.symnor-editor{grid-template-columns:210px minmax(0,1fr)}.symnor-editor .editor-body{padding:30px 24px}.symnor-editor .editor-top{padding:18px 24px}.symnor-editor .editor-grid{grid-template-columns:minmax(0,1.3fr) minmax(250px,1fr);gap:18px}.symnor-editor fieldset{padding:20px 18px 24px}.symnor-editor .field-grid{gap:15px}}
@media(max-width:950px){.symnor-editor{display:block}.symnor-editor .editor-sidebar{position:static;height:auto;padding:14px 16px;display:block}.symnor-editor .editor-brand,.symnor-editor .nav-label,.symnor-editor .sidebar-bottom{display:none}.symnor-editor nav{display:flex;gap:5px}.symnor-editor nav a{padding:10px 13px}.symnor-editor .editor-grid{grid-template-columns:minmax(0,1fr) minmax(240px,.8fr)}.symnor-editor h1{font-size:48px}}
@media(max-width:700px){.symnor-editor .editor-grid{display:flex;flex-direction:column}.symnor-editor form,.symnor-editor .preview-column{width:100%}.symnor-editor .preview-column{position:static}.symnor-editor .preview-image{max-height:440px}.symnor-editor .editor-body{padding:27px 16px}.symnor-editor .editor-top{padding:14px 18px;font-size:12px;min-height:62px}.symnor-editor h1{font-size:40px}.symnor-editor .field-grid{grid-template-columns:1fr}.symnor-editor .wide{grid-column:auto}.symnor-editor .photo-actions{gap:10px}.symnor-editor .photo-actions small{flex-basis:100%}}
@media(prefers-reduced-motion:reduce){.symnor-editor *{scroll-behavior:auto!important;transition:none!important}}
`}</style>
  </main>;
}
