import supabaseAdmin from "@/lib/supabase-admin";
import { failure,FulfilmentError,orderId,readBody,reply,requestKey,requireOwner } from "@/lib/admin-fulfilment";
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(req: Request) {
 try {
  const actor = await requireOwner(req), body = await readBody(req), id = orderId(body.orderId);
  if (!['processing','fulfilled'].includes(String(body.status)) || typeof body.expectedStatus!=='string') throw new FulfilmentError(400,'INVALID_STATUS','Choose a supported fulfilment state. Payment, cancellation and refund states cannot be set here.');
  const {data,error} = await supabaseAdmin.rpc('symnor_fulfilment_change',{p_actor:actor,p_order_id:id,p_key:requestKey(req),p_request:{kind:'status',expected_status:body.expectedStatus,status:body.status}});
  if(error) throw error;
  return reply({success:true,result:data,message:body.status==='processing'?'Order marked as processing.':'Order marked as fulfilled.'});
 } catch(error) { return failure(error); }
}
