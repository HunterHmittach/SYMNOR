import {notFound,redirect} from 'next/navigation';
export default async function AdminOrderDetailPage({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 if(!/^[1-9]\d{0,18}$/.test(id)||BigInt(id)>BigInt('9223372036854775807'))notFound();
 redirect(`/admin/orders?order=${id}`);
}
