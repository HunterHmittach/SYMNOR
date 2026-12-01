import "server-only";
import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";

export class ProductEditorError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function reply(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store, max-age=0", Vary: "Authorization" } });
}
export function failure(error: unknown) {
  if (error instanceof ProductEditorError) return reply({ error: error.message }, error.status);
  const entry = error && typeof error === "object" ? error as { code?: string; message?: string } : {};
  if (entry.code === "42501") return reply({ error: "Only an active owner can edit products." }, 403);
  if (entry.message === "PRODUCT_NOT_FOUND") return reply({ error: "This product could not be found." }, 404);
  if (entry.message === "PRODUCT_CHANGED") return reply({ error: "This product changed since you opened it. Reload the saved version before saving again.", code: "PRODUCT_CHANGED" }, 409);
  if (["INVALID_PRODUCT_ID", "INVALID_PRODUCT_FIELDS", "INVALID_PRODUCT_PRICE", "INVALID_PRODUCT_IMAGE"].includes(entry.message || "")) return reply({ error: "Please check the product fields, price and image address." }, 400);
  if (["PGRST202", "42P01", "42703", "42883"].includes(entry.code || "")) return reply({ error: "The product editor database setup is not installed yet.", code: "PRODUCT_EDITOR_SETUP_REQUIRED" }, 503);
  console.error("SYMNOR product editor failed", { code: entry.code || "unknown" });
  return reply({ error: "The change could not be completed. Please retry." }, 503);
}
export function productId(value: string) {
  if (!/^[1-9]\d{0,18}$/.test(value) || BigInt(value) > BigInt("9223372036854775807")) throw new ProductEditorError(400, "Invalid product reference.");
  return value;
}
export async function requireOwner(req: Request) {
  const token = /^Bearer ([^\s]+)$/i.exec(req.headers.get("authorization") || "")?.[1];
  if (!token || token.length > 8192) throw new ProductEditorError(401, "Please sign in again.");
  const { data: auth, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !auth.user?.email_confirmed_at) throw new ProductEditorError(401, "Please sign in again.");
  const { data: role, error: roleError } = await supabaseAdmin.rpc("symnor_staff_role", { p_actor: auth.user.id });
  if (roleError) throw roleError;
  if (role !== "owner") throw new ProductEditorError(403, "Only an active owner can edit products.");
  return auth.user.id;
}
export async function readBody(req: Request, limit: number): Promise<Uint8Array> {
  const declared = req.headers.get("content-length");
  if (declared && Number(declared) > limit) throw new ProductEditorError(413, "The uploaded data is too large.");
  if (!req.body) throw new ProductEditorError(400, "The request is empty.");
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      length += part.value.byteLength;
      if (length > limit) {
        await reader.cancel();
        throw new ProductEditorError(413, "The uploaded data is too large.");
      }
      chunks.push(part.value);
    }
  } finally { reader.releaseLock(); }
  const result = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { result.set(chunk, offset); offset += chunk.byteLength; }
  return result;
}
const textLimits: Record<string, number> = { name: 200, description: 8000, category: 30, product_type: 80, garment_shape: 20, color: 80, tone: 7, accent: 7, material: 160, fit: 160, detail: 500 };
export function validateSave(value: unknown): { version: string; changes: Record<string, string | null> } {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new ProductEditorError(400, "Invalid product request.");
  const body = value as Record<string, unknown>;
  if (typeof body.version !== "string" || !/^[a-f0-9]{32}$/.test(body.version) || !body.changes || typeof body.changes !== "object" || Array.isArray(body.changes)) throw new ProductEditorError(400, "Reload this product before saving.");
  const raw = body.changes as Record<string, unknown>;
  const fields = [...Object.keys(textLimits), "price", "image_url"];
  if (Object.keys(raw).length !== fields.length || Object.keys(raw).some(key => !fields.includes(key))) throw new ProductEditorError(400, "Invalid product fields.");
  const changes: Record<string, string | null> = {};
  for (const [key, max] of Object.entries(textLimits)) {
    if (typeof raw[key] !== "string" || raw[key].length > max || /\u0000/.test(raw[key])) throw new ProductEditorError(400, "Please check the product fields.");
    changes[key] = raw[key].trim();
  }
  if ((changes.name || "").length < 2 || !["upper", "lower", "accessories"].includes(changes.category || "") || !["hoodie", "tee", "trouser", "chain", "cap"].includes(changes.garment_shape || "") || !/^#[a-f0-9]{6}$/i.test(changes.tone || "") || !/^#[a-f0-9]{6}$/i.test(changes.accent || "")) throw new ProductEditorError(400, "Please check the name, category, drawing and colours.");
  const price = raw.price;
  if (price !== null && (typeof price !== "string" || !/^\d{1,6}(\.\d{1,2})?$/.test(price) || Number(price) <= 0)) throw new ProductEditorError(400, "Enter a positive price with at most two decimals, or leave it empty.");
  changes.price = price as string | null;
  const image = raw.image_url;
  if (image === null || image === "") changes.image_url = null;
  else {
    if (typeof image !== "string" || image.length > 2048 || /[\s\\\u0000-\u001f]/.test(image)) throw new ProductEditorError(400, "Please check the image address.");
    if (image.startsWith("/") && !image.startsWith("//")) changes.image_url = image;
    else {
      let url: URL;
      try { url = new URL(image); } catch { throw new ProductEditorError(400, "Use an HTTPS image address or a local image path."); }
      if (url.protocol !== "https:" || url.username || url.password) throw new ProductEditorError(400, "Use an HTTPS image address without credentials.");
      changes.image_url = url.href;
    }
  }
  return { version: body.version, changes };
}
