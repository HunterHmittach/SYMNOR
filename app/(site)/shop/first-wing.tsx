import { useId } from "react";
import ProductVisual from "@/app/(site)/components/ProductVisual";

export type CollectionGroup = "upper" | "lower" | "accessories";
export type CollectionFilter = "all" | CollectionGroup;
export type GarmentShape = "hoodie" | "tee" | "trouser" | "chain" | "cap";

export type CollectionPiece = {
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

function SymnorDrawingMark() {
  return (
    <g transform="translate(420 595) scale(.06)" aria-hidden="true" opacity=".6">
      <g fill="#141414">
        <path
          fillRule="evenodd"
          d="M0 247C81 221 180 180 245 146C306 114 349 70 378 0C398 88 434 146 494 179C559 215 653 228 760 234C668 258 591 285 531 320C461 360 413 412 388 474C353 414 310 370 247 332C175 289 91 262 0 247ZM49 245C126 219 197 187 252 158C308 128 351 87 375 42C395 110 430 158 488 191C541 221 612 235 699 239C634 257 574 280 522 310C459 346 413 390 387 442C355 392 308 352 254 319C191 282 119 256 49 245Z"
        />
        <path d="M217 164C263 137 308 110 349 109C396 107 441 132 444 173C448 215 417 244 365 253C339 258 313 258 283 264C261 268 252 278 253 296C254 322 285 340 329 341C398 344 471 331 554 293L560 300C483 341 399 360 329 358C277 357 238 333 237 296C236 268 251 254 278 247C302 241 335 242 363 236C406 228 431 205 428 174C425 142 392 124 349 124C307 125 265 147 217 170Z" />
      </g>
    </g>
  );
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