import "server-only";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { Resend } from "resend";
import supabaseAdmin from "@/lib/supabase-admin";
import { SUPPORT_EMAIL } from "@/lib/symnor-email";

export class FulfilmentError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}
export function reply(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Vary: "Authorization" } });
}
export function failure(error: unknown) {
  if (error instanceof FulfilmentError) return reply({ error: error.message, code: error.code }, error.status);
  const item = error && typeof error === 'object' ? error as {code?:string;message?:string} : {};
  if (item.code === '42501') return reply({ error: 'Only an Owner can change fulfilment.', code: 'OWNER_REQUIRED' }, 403);
  if (['PGRST202','42P01','42883'].includes(item.code || '')) return reply({ error: 'The fulfilment database setup is not installed yet.', code: 'FULFILMENT_SETUP_REQUIRED' }, 503);
  const messages: Record<string,[number,string]> = {
    ORDER_NOT_FOUND:[404,'This order could not be found.'], SHIPMENT_NOT_FOUND:[404,'This order has no recorded shipment.'],
    REQUEST_KEY_CONFLICT:[409,'This request changed. Refresh the order before trying again.'],
    ORDER_CHANGED:[409,'The order changed in another request. Refresh it before continuing.'],
    SHIPMENT_CHANGED:[409,'The tracking details changed. Refresh the order before continuing.'],
    SHIPMENT_LOCKED:[409,'A notification has already been requested. Tracking corrections need to be reviewed before sending another message.'],
    LEGACY_SHIPMENT_REVIEW:[409,'This historical shipment needs a review before changing tracking or requesting another email.'],
    INVALID_STATUS_TRANSITION:[409,'This status change is not available. Payments and cancellations use their dedicated workflows.'],
    ORDER_NOT_READY_TO_SHIP:[409,'Only a paid or processing order can start a shipment.'],
    INVALID_SHIPPING_DETAILS:[400,'Enter a carrier and tracking code, then refresh the order if its version changed.'],
    INVALID_FULFILMENT_REQUEST:[400,'Please check the request details.'],
  };
  if (item.message && messages[item.message]) { const [status,message] = messages[item.message]; return reply({ error: message, code: item.message }, status); }
  console.error('SYMNOR fulfilment failed', { code: item.code || 'unknown' });
  return reply({ error: 'The request could not be completed. Refresh the order to check its current state before retrying.', code: 'FULFILMENT_UNAVAILABLE' }, 503);
}
export async function requireOwner(req: Request) {
  const token = /^Bearer ([^\s]+)$/i.exec(req.headers.get('authorization') || '')?.[1];
  if (!token || token.length > 8192) throw new FulfilmentError(401,'SIGN_IN_REQUIRED','Please sign in again.');
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user?.email_confirmed_at) throw new FulfilmentError(401,'SIGN_IN_REQUIRED','Please sign in again.');
  const role = await supabaseAdmin.rpc('symnor_staff_role', {p_actor:data.user.id});
  if (role.error) throw role.error;
  if (role.data !== 'owner') throw new FulfilmentError(403,'OWNER_REQUIRED','Only an Owner can change fulfilment.');
  return data.user.id;
}
export async function readBody(req: Request) {
  if (Number(req.headers.get('content-length') || 0)>8192) throw new FulfilmentError(413,'REQUEST_TOO_LARGE','Request too large.');
  const text = await req.text();
  if (new TextEncoder().encode(text).length>8192) throw new FulfilmentError(413,'REQUEST_TOO_LARGE','Request too large.');
  try { const parsed: unknown = JSON.parse(text); if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error(); return parsed as Record<string,unknown>; }
  catch { throw new FulfilmentError(400,'INVALID_REQUEST','Invalid request.'); }
}
export function orderId(value: unknown) {
  const id = typeof value === 'string' ? value : typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : '';
  if (!/^[1-9]\d{0,18}$/.test(id) || BigInt(id)>BigInt('9223372036854775807')) throw new FulfilmentError(400,'INVALID_ORDER_ID','Invalid order reference.');
  return id;
}
export function requestKey(req: Request) {
  const key = req.headers.get('idempotency-key') || '';
  if (!/^[A-Za-z0-9_-]{16,128}$/.test(key)) throw new FulfilmentError(400,'REQUEST_KEY_REQUIRED','Refresh the order before submitting this request.');
  return key;
}
export function textField(value: unknown, max: number) {
  if (typeof value !== 'string' || value.length>max || /[\x00-\x1f\x7f]/.test(value) || !value.trim()) throw new FulfilmentError(400,'INVALID_SHIPPING_DETAILS','Enter a valid carrier and tracking code.');
  return value.trim();
}
export type MailState = 'not_requested'|'pending'|'sending'|'sent'|'review';
type Shipment = {version:number;tracking_code:string;carrier:string;email:string|null;notification_requested:boolean;mail_status:MailState};
type MailPayload = {from:string;to:string;subject:string;html:string;replyTo:string};
function escape(value: string) { return value.replace(/[&<>"']/g, character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]!)); }
export function shippingPayload(id: string, shipment: Shipment, from: string): MailPayload {
  const code = escape(shipment.tracking_code), carrier = escape(shipment.carrier);
  return {from,to:shipment.email || '',replyTo:SUPPORT_EMAIL,subject:`Your SYMNOR order #${id} has shipped`,html:`<div style="font-family:Arial,Helvetica,sans-serif;background:#f4f1ea;color:#17231f;padding:32px"><div style="max-width:620px;margin:auto;background:#fffef8;padding:32px;border:1px solid #dedfd6"><p style="letter-spacing:5px;font-size:13px">SYMNOR</p><h1 style="font:normal 36px Georgia,serif">Your order is on its way.</h1><p>Your SYMNOR order has been marked as shipped.</p><div style="background:#eef0e5;padding:20px;line-height:1.9"><p><strong>Order:</strong> #${escape(id)}</p><p><strong>Carrier:</strong> ${carrier}</p><p><strong>Tracking code:</strong> ${code}</p></div><p style="line-height:1.7">Use the tracking code on your carrier’s official website. Tracking updates may take time to appear.</p><p>Questions? Reply to this email.</p><p style="font-family:Georgia,serif;font-style:italic">A symphony of light.</p><p style="font-size:12px">Tangier / Amsterdam · SYMNOR</p></div></div>`};
}
async function currentMail(id: string): Promise<MailState> {
  const {data,error} = await supabaseAdmin.from('symnor_shipments').select('mail_status').eq('order_id',id).maybeSingle();
  if (error) return 'pending';
  return data?.mail_status || 'not_requested';
}
export async function deliverShippingEmail(actor: string, id: string): Promise<{state:MailState;reason?:string}> {
  const {data,error} = await supabaseAdmin.from('symnor_shipments').select('version,tracking_code,carrier,email,notification_requested,mail_status').eq('order_id',id).maybeSingle();
  if (error) throw error;
  if (!data) throw new FulfilmentError(404,'SHIPMENT_NOT_FOUND','This order has no recorded shipment.');
  const shipment = data as Shipment;
  if (!shipment.notification_requested || ['sent','review'].includes(shipment.mail_status)) return {state:shipment.mail_status};
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.SHIPPING_FROM_EMAIL?.trim();
  // Configure a verified sender explicitly. Never fall back to the former brand's domain.
  if (!key || !from || !/^[^\r\n]+@[^\r\n]+$/.test(from)) return {state:'pending',reason:'email_not_configured'};
  const lease = randomUUID();
  const claim = await supabaseAdmin.rpc('symnor_claim_shipping_email',{p_actor:actor,p_order_id:id,p_lease:lease,p_payload:shippingPayload(id,shipment,from)});
  if (claim.error) throw claim.error;
  if (!claim.data || claim.data.state !== 'claimed') return {state:claim.data?.state || 'pending'};
  let providerId: string | null = null;
  try {
    const resend = new Resend(key);
    const result = await resend.emails.send(claim.data.payload as MailPayload,{idempotencyKey:`symnor-shipping/${id}/v${claim.data.version}`});
    if (!result.error && result.data?.id) providerId=result.data.id;
  } catch { /* The same frozen message and key are used on a later retry. */ }
  const finished = await supabaseAdmin.rpc('symnor_finish_shipping_email',{p_order_id:id,p_lease:lease,p_provider_id:providerId});
  if (finished.error || !finished.data) return {state:'pending',reason:'delivery_pending'};
  return {state:await currentMail(id),...(providerId ? {} : {reason:'delivery_pending'})};
}
export function deliveryMessage(state: MailState, reason?: string) {
  if (state==='sent') return 'Shipment saved. The email provider accepted the shipping confirmation.';
  if (state==='not_requested') return 'Shipment saved. No email was requested.';
  if (state==='sending') return 'Shipment saved. A notification attempt is already in progress. Refresh the order shortly.';
  if (state==='review') return 'Shipment saved. The notification needs a manual review before any further sending attempt.';
  if (reason==='email_not_configured') return 'Shipment saved. Email is pending: configure RESEND_API_KEY and a verified SHIPPING_FROM_EMAIL in Vercel, then retry the notification.';
  return 'Shipment saved. The email is not confirmed as sent. Retry the pending notification from this order.';
}

