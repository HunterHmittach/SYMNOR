import { NextResponse } from "next/server";

// No product records, image URLs or specifications before the public reveal.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ products: [] }, { headers: { "Cache-Control": "no-store" } });
}
