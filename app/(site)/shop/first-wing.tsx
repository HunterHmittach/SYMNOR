"use client";

import { useEffect, useState } from "react";
import ProductVisual from "@/app/(site)/components/ProductVisual";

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

export const COLLECTION: CollectionPiece[] = [
  {
    slug: "ascension-zip",
    index: "01",
    name: "Ascension Zip",
    type: "Zip hoodie",
    category: "upper",
    color: "Ink",
    tone: "#161616",
    accent: "#d5d0c6",
    shape: "hoodie",
    story:
      "A sculpted double-layer zip hoodie built around restraint: dropped shoulders, a quiet metal closure and a silhouette that holds its form.",
    material: "Heavyweight brushed cotton",
    fit: "Relaxed, structured",
    detail: "Double hood · two-way zip · tonal embroidery",
  },
  {
    slug: "halo-zip",
    index: "02",
    name: "Halo Zip",
    type: "Zip hoodie",
    category: "upper",
    color: "Bone",
    tone: "#d8d2c6",
    accent: "#272623",
    shape: "hoodie",
    story:
      "The lighter counterpart. A calm bone shade reveals the panel construction, finished with a curved seam that traces the shoulder like a wing.",
    material: "Heavyweight brushed cotton",
    fit: "Relaxed, structured",
    detail: "Curved back seam · two-way zip · internal label",
  },
  {
    slug: "seraph-tee",
    index: "03",
    name: "Seraph Tee",
    type: "T-shirt",
    category: "upper",
    color: "Chalk",
    tone: "#e4e0d6",
    accent: "#22211f",
    shape: "tee",
    story:
      "A dense cotton tee with an exact, architectural fall. The front stays silent; the collection mark appears discreetly beneath the back neckline.",
    material: "Compact cotton jersey",
    fit: "Boxy, slightly cropped",
    detail: "Bound neck · blind hem · back-neck signature",
  },
  {
    slug: "silence-tee",
    index: "04",
    name: "Silence Tee",
    type: "T-shirt",
    category: "upper",
    color: "Obsidian",
    tone: "#111111",
    accent: "#d8d4ca",
    shape: "tee",
    story:
      "An obsidian essential with weight and intention. Cut wider through the body to create presence without relying on visible branding.",
    material: "Compact cotton jersey",
    fit: "Oversized, clean shoulder",
    detail: "Reinforced collar · tonal mark · numbered label",
  },
  {
    slug: "passage-trouser",
    index: "05",
    name: "Passage Trouser",
    type: "Trouser",
    category: "lower",
    color: "Coal",
    tone: "#242422",
    accent: "#d2cec4",
    shape: "trouser",
    story:
      "A straight-leg trouser that moves between tailoring and daily uniform. The elongated line is interrupted only by a concealed side adjustment.",
    material: "Structured cotton twill",
    fit: "Straight, long break",
    detail: "Hidden adjuster · pressed front · deep side pockets",
  },
  {
    slug: "gate-trouser",
    index: "06",
    name: "Gate Trouser",
    type: "Trouser",
    category: "lower",
    color: "Sand",
    tone: "#c0b7a7",
    accent: "#292824",
    shape: "trouser",
    story:
      "A soft sand trouser shaped with a single forward pleat. Designed as a counterpoint to the darker upper pieces in The First Wing.",
    material: "Washed cotton canvas",
    fit: "Relaxed taper",
    detail: "Single pleat · internal drawcord · rear welt pocket",
  },
  {
    slug: "eighth-door-chain",
    index: "07",
    name: "Eighth Door Chain",
    type: "Jewellery",
    category: "accessories",
    color: "Silver",
    tone: "#b7b6b2",
    accent: "#222222",
    shape: "chain",
    story:
      "Eight connected forms create a restrained silver chain. Each link recalls a threshold: seven passed, the eighth still to be opened.",
    material: "Polished stainless steel",
    fit: "Adjustable length",
    detail: "Eight signature links · hidden clasp · engraved mark",
  },
  {
    slug: "first-wing-cap",
    index: "08",
    name: "First Wing Cap",
    type: "Cap",
    category: "accessories",
    color: "Black",
    tone: "#151515",
    accent: "#d8d4ca",
    shape: "cap",
    story:
      "The collection’s final piece and its quiet signature. A six-panel cap with a softened crown and a wing line stitched almost invisibly at the side.",
    material: "Brushed cotton twill",
    fit: "Low profile, adjustable",
    detail: "Six panels · metal adjuster · side-wing embroidery",
  },
];

export function useFirstWingCollection(): CollectionPiece[] {
  const [pieces, setPieces] = useState<CollectionPiece[]>(COLLECTION);
  useEffect(() => {
    let active = true;
    let generation = 0;
    let controller: AbortController | null = null;
    async function refresh() {
      const current = ++generation;
      controller?.abort();
      const abort = new AbortController(); controller = abort;
      try {
        const response = await fetch("/api/collection", { cache: "no-store", signal: abort.signal });
        if (!response.ok) return;
        const result: unknown = await response.json();
        if (!active || abort.signal.aborted || current !== generation || !result || typeof result !== "object" || !("products" in result) || !Array.isArray(result.products)) return;
        const rows: unknown[] = result.products;
        const updated: CollectionPiece[] = [];
        for (const original of COLLECTION) {
          const candidate = rows.find((value) => !!value && typeof value === "object" && "slug" in value && value.slug === original.slug);
          if (!candidate || typeof candidate !== "object") continue;
          const row = candidate as Record<string, unknown>;
          const text = (key: string) => typeof row[key] === "string" ? row[key] as string : "";
          const shape = ["hoodie", "tee", "trouser", "chain", "cap"].includes(text("garment_shape")) ? text("garment_shape") as GarmentShape : original.shape;
          const category = ["upper", "lower", "accessories"].includes(text("category")) ? text("category") as CollectionGroup : original.category;
          updated.push({ ...original, name: text("name") || original.name, image_url: text("image_url") || null,
            type: text("product_type") || original.type, category, shape, color: text("color"),
            tone: /^#[a-f0-9]{6}$/i.test(text("tone")) ? text("tone") : original.tone,
            accent: /^#[a-f0-9]{6}$/i.test(text("accent")) ? text("accent") : original.accent,
            story: text("description"), material: text("material"), fit: text("fit"), detail: text("detail") });
        }
        setPieces(updated);
      } catch { /* Keep the last readable collection when a request fails. */ }
    }
    void refresh();
    const onFocus = () => { void refresh(); };
    window.addEventListener("focus", onFocus);
    return () => { active = false; ++generation; controller?.abort(); window.removeEventListener("focus", onFocus); };
  }, []);
  return pieces;
}

export function GarmentDrawing({
  piece,
  className = "h-full w-full",
}: {
  piece: CollectionPiece;
  className?: string;
}) {
  return (
    <ProductVisual
      product={piece}
      className={className}
    />
  );
}
