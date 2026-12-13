"use client";

import { useEffect, useId, useState } from "react";

type Shape = "hoodie" | "tee" | "trouser" | "chain" | "cap";

type VisualProduct = {
  name?: string | null;
  slug?: string | null;
  image_url?: string | null;
  garment_shape?: string | null;
  shape?: string | null;
  color?: string | null;
  tone?: string | null;
  accent?: string | null;
};

type CollectionMedia = VisualProduct & { slug: string };

const palettes: Record<string, { tone: string; accent: string; shape: Shape }> = {
  "ascension-zip": { tone: "#161616", accent: "#d5d0c6", shape: "hoodie" },
  "halo-zip": { tone: "#d8d2c6", accent: "#272623", shape: "hoodie" },
  "seraph-tee": { tone: "#e4e0d6", accent: "#22211f", shape: "tee" },
  "silence-tee": { tone: "#111111", accent: "#d8d4ca", shape: "tee" },
  "passage-trouser": { tone: "#242422", accent: "#d2cec4", shape: "trouser" },
  "gate-trouser": { tone: "#c0b7a7", accent: "#292824", shape: "trouser" },
  "eighth-door-chain": { tone: "#b7b6b2", accent: "#222222", shape: "chain" },
  "first-wing-cap": { tone: "#151515", accent: "#d8d4ca", shape: "cap" },
};

let cachedMedia: CollectionMedia[] | null = null;
let cachedAt = 0;
let pendingMedia: Promise<CollectionMedia[]> | null = null;

function isCollectionMedia(value: unknown): value is CollectionMedia {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const row = value as Record<string, unknown>;

  return (
    typeof row.slug === "string" &&
    Object.hasOwn(palettes, row.slug) &&
    ["name", "image_url", "garment_shape", "shape", "color", "tone", "accent"].every(
      (key) => row[key] == null || typeof row[key] === "string"
    )
  );
}

async function fetchMedia(): Promise<CollectionMedia[]> {
  const response = await fetch("/api/collection", { cache: "no-store" });
  if (!response.ok) throw new Error("Collection unavailable");

  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== "object" ||
    !("products" in result) ||
    !Array.isArray(result.products)
  ) {
    throw new Error("Unexpected collection response");
  }

  // Return a typed local array, rather than the nullable module cache.
  const rows: CollectionMedia[] = result.products.filter(isCollectionMedia).slice(0, 8);
  cachedMedia = rows;
  cachedAt = Date.now();
  return rows;
}

function loadMedia(force = false): Promise<CollectionMedia[]> {
  if (pendingMedia) return pendingMedia;
  if (!force && cachedMedia && Date.now() - cachedAt < 30_000) {
    return Promise.resolve(cachedMedia);
  }

  const request: Promise<CollectionMedia[]> = fetchMedia()
    .catch((): CollectionMedia[] => cachedMedia ?? [])
    .finally(() => {
      pendingMedia = null;
    });

  pendingMedia = request;
  return request;
}

export function invalidateCollectionMediaCache() {
  cachedMedia = null;
  cachedAt = 0;
}

function safeImage(value: unknown): string | null {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    /[\u0000-\u001f\\]/.test(value)
  ) {
    return null;
  }

  const image = value.trim();
  if (image.startsWith("/") && !image.startsWith("//")) return image;

  try {
    const url = new URL(image);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function validColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function isShape(value: unknown): value is Shape {
  return typeof value === "string" && ["hoodie", "tee", "trouser", "chain", "cap"].includes(value);
}

function inferShape(name: string): Shape | null {
  const value = name.toLowerCase();
  if (/chain|jewellery|necklace/.test(value)) return "chain";
  if (/\bcap\b/.test(value)) return "cap";
  if (/trouser|pants/.test(value)) return "trouser";
  if (/hoodie|\bzip\b/.test(value)) return "hoodie";
  if (/t-shirt|\btee\b/.test(value)) return "tee";
  return null;
}

export default function ProductVisual({
  product,
  className = "",
  useCatalogue = true,
}: {
  product: VisualProduct;
  className?: string;
  useCatalogue?: boolean;
}) {
  const [media, setMedia] = useState<CollectionMedia[]>([]);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const instance = useId().replace(/:/g, "");

  useEffect(() => {
    if (!useCatalogue) return;
    let active = true;
    function refresh(force = false) {
      void loadMedia(force).then((rows) => {
        if (active) setMedia(rows);
      });
    }
    const onFocus = () => refresh(true);
    refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
    };
  }, [useCatalogue]);

  const originalName = product.name || "";
  const normalName = originalName.trim().toLowerCase();
  const guessedSlug = normalName.replace(/\s+/g, "-");
  const remote = useCatalogue ? media.find(
    (row) => row.slug === product.slug || row.slug === guessedSlug || row.name?.trim().toLowerCase() === normalName
  ) : undefined;
  const slug = remote?.slug || product.slug || guessedSlug;
  const palette = palettes[slug];
  const name = remote?.name || originalName || "Collection piece";
  const color = remote?.color || product.color;
  const shape = isShape(remote?.garment_shape)
    ? remote.garment_shape
    : isShape(product.garment_shape)
    ? product.garment_shape
    : isShape(product.shape)
    ? product.shape
    : palette?.shape || inferShape(name);
  const tone = validColor(remote?.tone)
    ? remote.tone
    : validColor(product.tone)
    ? product.tone
    : palette?.tone || "#252724";
  const accent = validColor(remote?.accent)
    ? remote.accent
    : validColor(product.accent)
    ? product.accent
    : palette?.accent || "#d5d0c6";

  const image = safeImage(remote ? remote.image_url : product.image_url);
  const background = shape === "chain" || shape === "cap" ? "#d0ccc3" : "#dedad1";
  const clothId = `cloth-${instance}`;
  const shadeId = `shade-${instance}`;
  const metalId = `metal-${instance}`;
  const shadowId = `shadow-${instance}`;
  const cloth = `url(#${clothId})`;
  const shade = `url(#${shadeId})`;
  const metal = `url(#${metalId})`;
  const shadow = `url(#${shadowId})`;

  if (useCatalogue && (slug === "eighth-door-chain" || shape === "chain")) {
    return <div className={className} style={{display:"grid",placeItems:"center",background:"#142326",color:"#f4f1ea"}}>Chapter 01</div>;
  }

  if (image && image !== failedImage) {
    return (
      <img
        src={image}
        alt={color ? `${name}, ${color}` : name}
        className={className}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailedImage(image)}
        style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", background }}
      />
    );
  }

  const teePath = slug === "silence-tee"
    ? "M166 170l54-20q30 29 60 0l54 20 106 86-57 86-57-37 16 237H158l16-237-57 37-57-86z"
    : "M175 173l47-19q28 25 56 0l47 19 96 77-51 81-49-33 11 219H168l11-219-49 33-51-81z";
  const trouserPath = slug === "gate-trouser"
    ? "M159 116h182l15 188-35 247h-67l-4-231-4 231h-67l-35-247z"
    : "M163 116h174l18 187-24 250h-76l-5-237-5 237h-76l-24-250z";
  const chainLinks = [
    [250, 164, 90], [322, 205, 132], [350, 290, 170], [321, 384, 208],
    [250, 429, 270], [179, 384, 332], [150, 290, 10], [178, 205, 48],
  ];

  return (
    <svg
      viewBox="0 0 500 650"
      role="img"
      aria-label={`${name}${color ? `, ${color}` : ""}. Design study.`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block", width: "100%", height: "100%", background }}
    >
      <defs>
        <linearGradient id={clothId} x1="0%" y1="0%" x2="100%" y2="15%">
          <stop offset="0" stopColor={tone} />
          <stop offset="1" stopColor={tone} />
        </linearGradient>
        <linearGradient id={shadeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#000" stopOpacity=".14" />
          <stop offset=".48" stopColor="#fff" stopOpacity=".06" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0" stopColor="#777a78" />
          <stop offset=".28" stopColor="#e4e3de" />
          <stop offset=".5" stopColor="#999c99" />
          <stop offset=".72" stopColor="#e4e3de" />
          <stop offset="1" stopColor="#727673" />
        </linearGradient>
        <filter id={shadowId} x="-30%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#252922" floodOpacity=".15" />
        </filter>
      </defs>
      <ellipse cx="250" cy="566" rx={shape === "chain" ? 100 : 130} ry="10" fill="#252922" opacity=".045" />

      {shape === "hoodie" && (
        <g filter={shadow}>
          <path d="M179 192c5-48 29-78 71-78s66 30 71 78l53 31 66 128-55 33-38-62 11 225H142l11-225-38 62-55-33 66-128z" fill={cloth} stroke={accent} strokeOpacity=".35" />
          <path d="M179 192c5-48 29-78 71-78s66 30 71 78l53 31 66 128-55 33-38-62 11 225H142l11-225-38 62-55-33 66-128z" fill={shade} />
          <path d="M182 194q68 73 136 0M190 188q7-56 60-57 53 1 60 57" fill="none" stroke={accent} strokeOpacity=".4" />
          <path d="M250 232v315M244 240v298M146 524h208M72 339l52 30M376 369l52-30" fill="none" stroke={accent} strokeOpacity=".28" />
          <path d="M169 431l66-20v67l-70 25M331 431l-66-20v67l70 25" fill="none" stroke={accent} strokeOpacity=".3" />
          {slug === "halo-zip" && <path d="M139 247q111 44 222 0" fill="none" stroke={accent} strokeOpacity=".28" />}
          <rect x="248" y="257" width="4" height="13" rx="1" fill={accent} />
        </g>
      )}
      {shape === "tee" && (
        <g filter={shadow}>
          <path d={teePath} fill={cloth} stroke={accent} strokeOpacity=".35" />
          <path d={teePath} fill={shade} />
          <path d="M222 154q3 35 28 35t28-35M222 160q4 23 28 23t28-23" fill="none" stroke={accent} strokeOpacity=".42" />
          <path d={slug === "silence-tee" ? "M161 521h178M128 320l-53-48M372 320l53-48" : "M171 499h158M137 313l-45-40M363 313l45-40"} fill="none" stroke={accent} strokeOpacity=".25" />
          <path d="M242 210h16" stroke={accent} strokeWidth="2" strokeOpacity=".35" />
        </g>
      )}
      {shape === "trouser" && (
        <g filter={shadow}>
          <path d={trouserPath} fill={cloth} stroke={accent} strokeOpacity=".4" />
          <path d={trouserPath} fill={shade} />
          <path d="M162 145h176M250 146v170M164 178l43 37M336 178l-43 37M174 531h69M257 531h69" fill="none" stroke={accent} strokeOpacity=".35" />
          <path d={slug === "gate-trouser" ? "M199 146l-12 139M301 146l12 139" : "M206 225l-7 292M294 225l7 292"} fill="none" stroke={accent} strokeOpacity=".22" />
          <circle cx="250" cy="132" r="3" fill={accent} opacity=".7" />
        </g>
      )}
      {shape === "chain" && (
        <g filter={shadow} fill="none">
          {chainLinks.map(([x, y, angle], index) => (
            <g key={index} transform={`rotate(${angle} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx="29" ry="51" stroke="#696f6a" strokeWidth="14" />
              <ellipse cx={x} cy={y} rx="29" ry="51" stroke={metal} strokeWidth="10" />
            </g>
          ))}
        </g>
      )}
      {shape === "cap" && (
        <g filter={shadow}>
          <path d="M105 353c7-117 55-190 141-190s137 73 143 190q-139-43-284 0z" fill={cloth} stroke={accent} strokeOpacity=".35" />
          <path d="M105 353c7-117 55-190 141-190s137 73 143 190q-139-43-284 0z" fill={shade} />
          <path d="M105 353q143-43 284 0c36 14 65 37 81 66-85-16-157-16-218-2-65 14-120-4-147-64z" fill={cloth} stroke={accent} strokeOpacity=".4" />
          <path d="M246 164v159M175 188q56 46 71 135M317 188q-56 46-71 135M123 367q128-29 253-1" fill="none" stroke={accent} strokeOpacity=".3" />
          <path d="M322 295q-23 5-40 23" fill="none" stroke={accent} strokeOpacity=".55" />
          <ellipse cx="246" cy="163" rx="8" ry="4" fill={tone} />
        </g>
      )}
      {!shape && (
        <g fill="none" stroke="#7b8176" strokeWidth="2">
          <path d="m190 252 60-35 60 35-60 35zM190 252v73l60 35 60-35v-73M250 287v73" />
        </g>
      )}
      <g transform="translate(420 595) scale(.06)" fill="#141414" opacity=".5" aria-hidden="true">
        <path fillRule="evenodd" d="M0 247C81 221 180 180 245 146C306 114 349 70 378 0C398 88 434 146 494 179C559 215 653 228 760 234C668 258 591 285 531 320C461 360 413 412 388 474C353 414 310 370 247 332C175 289 91 262 0 247ZM49 245C126 219 197 187 252 158C308 128 351 87 375 42C395 110 430 158 488 191C541 221 612 235 699 239C634 257 574 280 522 310C459 346 413 390 387 442C355 392 308 352 254 319C191 282 119 256 49 245Z" />
        <path d="M217 164C263 137 308 110 349 109C396 107 441 132 444 173C448 215 417 244 365 253C339 258 313 258 283 264C261 268 252 278 253 296C254 322 285 340 329 341C398 344 471 331 554 293L560 300C483 341 399 360 329 358C277 357 238 333 237 296C236 268 251 254 278 247C302 241 335 242 363 236C406 228 431 205 428 174C425 142 392 124 349 124C307 125 265 147 217 170Z" />
      </g>
    </svg>
  );
}

