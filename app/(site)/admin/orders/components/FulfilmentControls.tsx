"use client";
import {useEffect,useRef,useState,type FormEvent} from 'react';
import supabase from '@/lib/supabase';

type Shipment={version:number;notification_requested:boolean;mail_status:string;sent_at:string|null};
export type ManagedOrder={role:'owner'|'operations';can_manage?:boolean;order:{id:string;status:string;tracking_code:string|null;shipping_carrier:string|null};shipment?:Shipment|null};
export default function FulfilmentControls({detail,onUpdated,onAccessLost}:{detail:ManagedOrder;onUpdated:(message:string)=>void;onAccessLost:(mode:'signin'|'denied')=>void}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[confirmation,setConfirmation]=useState<'status'|'shipping'|null>(null);
 const [carrier,setCarrier]=useState(detail.order.shipping_carrier||''),[tracking,setTracking]=useState(detail.order.tracking_code||''),[notify,setNotify]=useState(false);
 const lock=useRef(false),alive=useRef(true),intent=useRef<{fingerprint:string;key:string}|null>(null);
 const shipment=detail.shipment,order=detail.order;
 const owner=detail.role==='owner' && detail.can_manage===true;
 const historical=!shipment && ['shipped','fulfilled'].includes(order.status);
 const shippingAllowed=['paid','processing','shipped','fulfilled'].includes(order.status) && !historical;
 const notificationLocked=Boolean(shipment?.notification_requested);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
 useEffect(()=>{setCarrier(order.shipping_carrier||'');setTracking(order.tracking_code||'');setNotify(false);setConfirmation(null);setError('');intent.current=null;},[order.id,order.status,order.shipping_carrier,order.tracking_code,shipment?.version]);
 async function mutate(kind:'status'|'shipping'|'retry') {
  if(lock.current)return;lock.current=true;setBusy(true);setError('');
  try {
   const {data,error:sessionError}=await supabase.auth.getSession();
   if(!alive.current)return;
   if(sessionError)throw new Error('Your session could not be checked. Please retry.');
   if(!data.session){onAccessLost('signin');return;}
   const body=kind==='status'?{orderId:order.id,expectedStatus:order.status,status:order.status==='paid'?'processing':'fulfilled'}:kind==='retry'?{orderId:order.id,mode:'retry_email'}:{orderId:order.id,expectedStatus:order.status,expectedVersion:shipment?.version||0,trackingCode:tracking.trim(),carrier:carrier.trim(),notify};
   const fingerprint=JSON.stringify({kind,body});
   if(!intent.current || intent.current.fingerprint!==fingerprint)intent.current={fingerprint,key:crypto.randomUUID()};
   const response=await fetch(`/api/admin/orders/${kind==='status'?'status':'tracking'}`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${data.session.access_token}`,'Idempotency-Key':intent.current.key},body:JSON.stringify(body)});
   const result=await response.json();
   if(!alive.current)return;
   if(response.status===401 || response.status===403){onAccessLost(response.status===401?'signin':'denied');return;}
   if(!response.ok)throw new Error(result.error||'The request could not be saved. Refresh the order to check its current state.');
   if(result.success!==true)throw new Error('The saved state could not be confirmed. Refresh the order before continuing.');
   intent.current=null;setConfirmation(null);onUpdated(result.message||'Order updated.');
  }catch(caught){if(alive.current)setError(caught instanceof Error?caught.message:'The request could not be confirmed. Retry uses the same request key.');}
  finally{lock.current=false;if(alive.current)setBusy(false);}
 }
 function prepareShipping(event:FormEvent<HTMLFormElement>){event.preventDefault();setError('');setConfirmation('shipping');}
 if(!owner)return <p className="fulfilment-note">Operations access is read-only. An Owner handles fulfilment changes and shipping notifications.</p>;
 const target=order.status==='paid'?'processing':order.status==='shipped'?'fulfilled':null;
 return <section className="fulfilment-controls" aria-label="Manage fulfilment">
  <div className="fulfilment-heading"><h3>Fulfilment</h3><span>Owner controls</span></div>
  <p className="fulfilment-note">Payment status is confirmed by Stripe. These controls do not charge, cancel or refund a payment.</p>
  {target && <div className="fulfilment-row"><div><strong>{target==='processing'?'Start preparing this order':'Complete fulfilment'}</strong><p>{target==='processing'?'Move this paid order into processing.':'Mark this shipped order as fulfilled.'}</p></div><button className="button" type="button" disabled={busy} onClick={()=>{setError('');setConfirmation('status');}}>{target==='processing'?'Mark as processing':'Mark as fulfilled'}</button></div>}
  {historical && <div className="notice">This is a historical shipment. Review its tracking and earlier emails before making corrections or sending another notification.</div>}
  {shippingAllowed && !notificationLocked && <form className="shipping-form" onSubmit={prepareShipping}>
   <h4>{shipment?'Tracking details':'Record shipment'}</h4>
   <div className="shipping-inputs"><label>Carrier<input name="carrier" required maxLength={80} value={carrier} disabled={busy} onChange={event=>{setCarrier(event.target.value);setConfirmation(null);}} placeholder="For example, PostNL" /></label><label>Tracking code<input name="tracking" required maxLength={120} value={tracking} disabled={busy} onChange={event=>{setTracking(event.target.value);setConfirmation(null);}} autoComplete="off" /></label></div>
   <label className="notify-checkbox"><input type="checkbox" checked={notify} disabled={busy} onChange={event=>{setNotify(event.target.checked);setConfirmation(null);}} /><span>Send a shipping confirmation to the customer</span></label>
   <p className="fulfilment-note">The email is optional. Saving a new shipment marks the order as shipped. Tracking can be corrected until an email is requested.</p>
   <button className="button primary" type="submit" disabled={busy}>Review shipment</button>
  </form>}
  {shipment?.notification_requested && <div className="notification-state"><strong>Shipping notification: {shipment.mail_status==='sent'?'accepted by email provider':shipment.mail_status==='review'?'review required':shipment.mail_status}</strong><p>{shipment.mail_status==='sent'?'The message was accepted by the provider. This does not confirm delivery to the inbox.':shipment.mail_status==='review'?'An Owner needs to check the earlier sending attempt before another message can be sent.': 'The shipment is saved. Retry the pending notification after checking your email settings.'}</p>{['pending','sending'].includes(shipment.mail_status) && <button className="button" type="button" disabled={busy} onClick={()=>void mutate('retry')}>{busy?'Checking…':'Retry notification'}</button>}<p className="fulfilment-note">Tracking is locked after a notification is requested, so a previously sent message cannot silently describe different details.</p></div>}
  {!shippingAllowed && !historical && <p className="fulfilment-note">This recorded order state is not ready for a shipment. Confirm payment through the payment workflow first.</p>}
  {confirmation && <div className="fulfilment-confirm" role="group" aria-label="Confirm fulfilment change"><div><strong>{confirmation==='status'?`Mark order #${order.id} as ${target}?`:`Save shipment for order #${order.id}?`}</strong>{confirmation==='shipping' && <p>{carrier.trim()} · {tracking.trim()} · {notify?'Customer notification requested':'No email requested'}</p>}</div><div className="confirm-actions"><button className="button" type="button" disabled={busy} onClick={()=>setConfirmation(null)}>Go back</button><button className="button primary" type="button" disabled={busy} onClick={()=>void mutate(confirmation==='status'?'status':'shipping')}>{busy?'Saving…':'Confirm'}</button></div></div>}
  {error && <div className="notice error" role="alert">{error}</div>}
  <style>{`
   .symnor-orders .fulfilment-controls{border-top:1px solid var(--line);padding:24px}.symnor-orders .fulfilment-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}.symnor-orders .fulfilment-heading h3{margin:0;font-size:18px;font-weight:500}.symnor-orders .fulfilment-heading>span{font-size:12px;color:var(--muted)}.symnor-orders .fulfilment-note{font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:14px}.symnor-orders .fulfilment-controls>.fulfilment-note:last-child{margin:0}.symnor-orders .fulfilment-row{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:20px 0;border-bottom:1px solid var(--line);margin-bottom:20px}.symnor-orders .fulfilment-row strong{font-size:14px;font-weight:500}.symnor-orders .fulfilment-row p{font-size:13px;color:var(--muted);margin-top:5px}.symnor-orders .shipping-form h4{margin:0;font-size:16px;font-weight:500}.symnor-orders .shipping-inputs{display:grid;grid-template-columns:1fr 1.5fr;gap:16px}.symnor-orders .shipping-form .notify-checkbox{display:flex;align-items:flex-start;gap:10px;line-height:1.6}.symnor-orders .notify-checkbox input{appearance:auto;width:18px;height:18px;min-height:0;margin:3px 0 0;padding:0;accent-color:var(--green);flex-shrink:0}.symnor-orders .shipping-form .button{justify-self:start}.symnor-orders .notification-state{padding:18px;background:#eef0e5;border:1px solid var(--line);border-radius:4px;margin-top:18px}.symnor-orders .notification-state strong{font-size:14px;font-weight:500}.symnor-orders .notification-state>p{font-size:13px;color:var(--muted);margin:8px 0 12px}.symnor-orders .fulfilment-confirm{border:1px solid #9aab8f;background:#eef0e5;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;margin-top:20px}.symnor-orders .fulfilment-confirm strong{font-size:14px;font-weight:500}.symnor-orders .fulfilment-confirm p{font-size:13px;color:var(--muted);margin-top:6px;overflow-wrap:anywhere}.symnor-orders .fulfilment-controls .notice{margin-top:18px;margin-bottom:0}.symnor-orders .action-notice{margin:0 24px 20px;overflow-wrap:anywhere}
   @media(max-width:600px){.symnor-orders .fulfilment-controls{padding:20px 18px}.symnor-orders .shipping-inputs{grid-template-columns:1fr}.symnor-orders .fulfilment-row{align-items:flex-start;flex-direction:column}.symnor-orders .action-notice{margin:0 18px 18px}.symnor-orders .fulfilment-confirm{padding:15px}}
  `}</style>
 </section>;
}
