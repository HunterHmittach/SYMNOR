import { randomUUID } from "node:crypto";
import supabaseAdmin from "@/lib/supabase-admin";
import { failure, productId, readBody, reply, requireOwner, ProductEditorError } from "@/lib/admin-product-editor";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireOwner(req);
    const id = productId((await context.params).id);
    const { data: product, error: productError } = await supabaseAdmin.rpc("symnor_product_editor_get", { p_actor: actor, p_product_id: id });
    if (productError) throw productError;
    if (!product) throw new ProductEditorError(404, "This product could not be found.");
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("multipart/form-data;")) throw new ProductEditorError(400, "Please choose an image file.");
    const body = await readBody(req, 4_194_304 + 65_536);
    const form = await new Request("https://symnor.local/upload", { method: "POST", headers: { "content-type": contentType }, body: Buffer.from(body) }).formData();
    const file = form.get("file");
    if (!(file instanceof File) || file.size < 12 || file.size > 4_194_304) throw new ProductEditorError(400, "Choose a JPG, PNG or WebP image up to 4 MB.");
    const bytes = Buffer.from(await file.arrayBuffer());
    let kind: { mime: string; extension: string } | null = null;
    if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) kind = { mime: "image/jpeg", extension: "jpg" };
    else if (bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) kind = { mime: "image/png", extension: "png" };
    else if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") kind = { mime: "image/webp", extension: "webp" };
    if (!kind || file.type !== kind.mime) throw new ProductEditorError(400, "The file must be a JPG, PNG or WebP image. SVG files are not supported.");
    const path = `${id}/${randomUUID()}.${kind.extension}`;
    const { error: uploadError } = await supabaseAdmin.storage.from("symnor-products").upload(path, bytes, { contentType: kind.mime, upsert: false, cacheControl: "31536000" });
    if (uploadError) throw uploadError;
    const { data } = supabaseAdmin.storage.from("symnor-products").getPublicUrl(path);
    return reply({ image_url: data.publicUrl });
  } catch (error) { return failure(error); }
}
