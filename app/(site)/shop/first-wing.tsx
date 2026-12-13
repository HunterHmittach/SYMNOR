"use client";

import Pendant from "../components/Pendant";

export type CollectionGroup = "upper" | "lower" | "accessories";
export type CollectionFilter = "all" | CollectionGroup;
export type GarmentShape = "hoodie" | "tee" | "trouser" | "chain" | "cap";

export type CollectionPiece = {
  image_url?: string | null;
  slug: string;
  index: string;
  name: string;
  type: string;
  category: CollectionGroup;
  color: string;
  tone: string;
  accent: string;
  shape: GarmentShape;
  story: string;
  material: string;
  fit: string;
  detail: string;
};

export const COLLECTION: CollectionPiece[] = [{
  slug: "eighth-door-chain",
  index: "01",
  name: "Eighth Door Chain",
  type: "Jewellery",
  category: "accessories",
  color: "Silver",
  tone: "#b7b6b2",
  accent: "#222222",
  shape: "chain",
  story: "Eight polished facets catch the light as you move. Run a finger along the silver edge to find eight fine grooves. Turn the pendant over to read the words cut into the silver.",
  material: "925 sterling silver",
  fit: "Fine cable chain · 55 cm",
  detail: "32 × 22 mm pendant · satin silver above a fine stardust texture",
}];

export function GarmentDrawing({ piece, className }: { piece: CollectionPiece; className?: string }) {
  return piece.shape === "chain" ? <Pendant className={className} /> : null;
}
