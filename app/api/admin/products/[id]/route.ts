import supabaseAdmin from "@/lib/supabase-admin";
import { failure, productId, readBody, reply, requireOwner, validateSave, ProductEditorError } from "@/lib/admin-product-editor";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ id: string }> };
export async function GET(req: Request, context: Context) {
  try {
    const actor = await requireOwner(req);
    const id = productId((await context.params).id);
    const { data, error } = await supabaseAdmin.rpc("symnor_product_editor_get", { p_actor: actor, p_product_id: id });
    if (error) throw error;
    if (!data) throw new Error("Missing product response");
    return reply(data);
  } catch (error) { return failure(error); }
}
export async function PATCH(req: Request, context: Context) {
  try {
    const actor = await requireOwner(req);
    const id = productId((await context.params).id);
    const bytes = await readBody(req, 65_536);
    let body: unknown;
    try { body = JSON.parse(new TextDecoder().decode(bytes)); } catch { throw new ProductEditorError(400, "The product request could not be read."); }
    const { version, changes } = validateSave(body);
    const { data, error } = await supabaseAdmin.rpc("symnor_product_editor_save", { p_actor: actor, p_product_id: id, p_version: version, p_changes: changes });
    if (error) throw error;
    if (!data) throw new Error("Missing save response");
    return reply(data);
  } catch (error) { return failure(error); }
}
