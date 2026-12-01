import { NextResponse } from "next/server";
import supabaseAdmin from "@/lib/supabase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const slugs = [
  "ascension-zip",
  "halo-zip",
  "seraph-tee",
  "silence-tee",
  "passage-trouser",
  "gate-trouser",
  "eighth-door-chain",
  "first-wing-cap",
];

export async function GET() {
  const headers = { "Cache-Control": "no-store" };

  try {
    const { data, error } = await supabaseAdmin
      .from("products")
      .select(
        "slug,name,image_url,garment_shape,color,tone,accent,category,product_type,description,material,fit,detail,collection_index"
      )
      .eq("collection_name", "The First Wing")
      .in("slug", slugs);

    if (error) {
      return NextResponse.json(
        { error: "The collection could not be loaded." },
        { status: 503, headers }
      );
    }

    return NextResponse.json(
      { products: data || [] },
      { headers }
    );
  } catch {
    return NextResponse.json(
      { error: "The collection is temporarily unavailable." },
      { status: 503, headers }
    );
  }
}
