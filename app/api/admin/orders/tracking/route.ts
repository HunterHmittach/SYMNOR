import supabaseAdmin from "@/lib/supabase-admin";
import { deliverShippingEmail,deliveryMessage,failure,FulfilmentError,orderId,readBody,reply,requestKey,requireOwner,textField } from "@/lib/admin-fulfilment";
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(req: Request) {
 let saved=false;
 try {
  const actor=await requireOwner(req),body=await readBody(req),id=orderId(body.orderId);
  if (body.mode==='retry_email') {
   const delivery=await deliverShippingEmail(actor,id);
   return reply({success:true,mail_status:delivery.state,message:deliveryMessage(delivery.state,delivery.reason)});
  }
  if (body.mode!==undefined && body.mode!=='save') throw new FulfilmentError(400,'INVALID_REQUEST','Invalid shipping request.');
  const code=textField(body.trackingCode,120),carrier=textField(body.carrier,80);
  if (typeof body.expectedStatus!=='string' || !Number.isSafeInteger(body.expectedVersion) || Number(body.expectedVersion)<0 || Number(body.expectedVersion)>1000000 || typeof body.notify!=='boolean') throw new FulfilmentError(400,'INVALID_REQUEST','Refresh the order and check the shipping details.');
  const {data,error}=await supabaseAdmin.rpc('symnor_fulfilment_change',{p_actor:actor,p_order_id:id,p_key:requestKey(req),p_request:{kind:'shipping',expected_status:body.expectedStatus,expected_version:body.expectedVersion,tracking_code:code,carrier,notify:body.notify}});
  if(error) throw error;
  saved=true;
  const delivery=await deliverShippingEmail(actor,id);
  return reply({success:true,result:data,mail_status:delivery.state,message:deliveryMessage(delivery.state,delivery.reason)});
 } catch(error) {
  // A notification failure must not make an already saved shipment appear unsaved.
  if(saved) return reply({success:true,mail_status:'pending',message:'Shipment saved. Email status could not be checked. Refresh this order before retrying its notification.'});
  return failure(error);
 }
}
