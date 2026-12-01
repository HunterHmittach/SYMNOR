import { notFound } from "next/navigation";
import ProductEditor from "../../components/ProductEditor";
export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d{0,18}$/.test(id) || BigInt(id) > BigInt("9223372036854775807")) notFound();
  return <ProductEditor productId={id} />;
}
