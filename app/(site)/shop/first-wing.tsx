"use client";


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
  color: "",
  tone: "#142326",
  accent: "#ebe7dd",
  shape: "chain",
  story: "Revealed on launch day.",
  material: "",
  fit: "",
  detail: "",
}];

export function GarmentDrawing({ piece, className }: { piece: CollectionPiece; className?: string }) {
  return <div className={className} style={{display:"grid",placeItems:"center",background:"#142326",color:"#f4f1ea"}}>Chapter {piece.index}</div>;
}
