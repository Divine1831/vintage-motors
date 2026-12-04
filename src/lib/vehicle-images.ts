/**
 * Central, verified vehicle photography for Vintage Luxury Motors.
 * Every remote URL below was checked to return HTTP 200 (image/jpeg|png).
 * Local images in /public are used as the last-resort fallback so a card can never be empty.
 */

export const FALLBACK_IMAGE = "/images/fallback-luxury-car.jpg";

type Ext = "jpeg" | "png";

/** Build a Pexels CDN URL with crop/compression parameters. */
export function px(id: number, ext: Ext = "jpeg", w = 1200, h = 800): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
}

const isPexels = (url: string) => url.startsWith("https://images.pexels.com/");

/** Return a resized variant of a Pexels URL (other URLs are returned untouched). */
export function sizedUrl(url: string, w: number, h?: number): string {
  if (!isPexels(url)) return url;
  try {
    const u = new URL(url);
    u.searchParams.set("auto", "compress");
    u.searchParams.set("cs", "tinysrgb");
    u.searchParams.set("w", String(w));
    if (h) {
      u.searchParams.set("h", String(h));
      u.searchParams.set("fit", "crop");
    } else {
      u.searchParams.delete("h");
    }
    u.searchParams.delete("dpr");
    return u.toString();
  } catch {
    return url;
  }
}

/** Responsive srcSet for Pexels URLs, preserving aspect ratio (w:h). */
export function buildSrcSet(url: string, ratio = 1.5): string | undefined {
  if (!isPexels(url)) return undefined;
  return [480, 768, 1080, 1600]
    .map((w) => `${sizedUrl(url, w, Math.round(w / ratio))} ${w}w`)
    .join(", ");
}

/* ── Interior / detail photography shared by galleries ── */
export const CABIN = {
  mercedesWheel: px(14165509),
  mercedesSClassInterior: px(26691305),
  mercedesEqbInterior: px(17792254),
  mercedesSteering: px(11877386),
  maseratiStyleWheel: px(9575867),
  modernDash: px(36742939),
  redLeather: px(34243853),
  classicCockpit: px(27692895),
  steeringDetail: px(8914492)
};

/* ── Per-listing galleries (exterior first, matching make/model/colour as closely as possible) ── */
export const VEHICLE_GALLERIES: Record<string, string[]> = {
  "mercedes-amg-gt-53-4-door-2020": [px(6131009), px(7662164), px(7662147), px(16511358), CABIN.mercedesWheel, CABIN.mercedesSClassInterior],
  "mercedes-amg-g-63-2022": [px(17418689), px(8622791), px(8622820), CABIN.mercedesSteering, CABIN.redLeather],
  "lexus-rx-350-f-sport-2021": [px(1005632), px(16789399), px(10697775), CABIN.maseratiStyleWheel, CABIN.modernDash],
  "lexus-is-350-f-sport-2021": [px(5707120), px(25956945), px(17791123), CABIN.maseratiStyleWheel, CABIN.redLeather],
  "mercedes-benz-glc-43-amg-coupe-2021": [px(33729335, "png"), px(33729317, "png"), px(12066288), CABIN.mercedesWheel, CABIN.mercedesSClassInterior],
  "range-rover-autobiography-lwb-2022": [px(11558248), px(11558251), px(4639907), CABIN.steeringDetail, CABIN.classicCockpit],
  "toyota-land-cruiser-300-vxr-2023": [px(20584983), px(11114270), px(16180485), CABIN.modernDash, CABIN.mercedesSClassInterior],
  "porsche-911-carrera-s-2021": [
    "/images/vehicles/porsche-911-carrera-s-front.jpg",
    "/images/vehicles/porsche-911-carrera-s-rear.jpg",
    CABIN.maseratiStyleWheel,
    CABIN.redLeather
  ],
  "bmw-m5-competition-2021": [px(8662676), px(13058788), px(7985409), px(7985407), CABIN.modernDash],
  "lexus-es-350-ultra-luxury-2022": [px(17791128), px(17791130), px(16284711), CABIN.maseratiStyleWheel, CABIN.modernDash]
};

/* ── Brand & body-type fallbacks for listings added later without photos ── */
const BRAND_FALLBACKS: Record<string, string[]> = {
  "mercedes-benz": [px(6131009), px(11396006), px(12066288)],
  lexus: [px(1005632), px(5707120), px(16789399)],
  "range rover": [px(11558248), px(4639907)],
  "land rover": [px(11558248), px(4639907)],
  toyota: [px(20584983), px(11114270)],
  porsche: ["/images/vehicles/porsche-911-carrera-s-front.jpg"],
  bmw: [px(8662676), px(13058788)]
};

const BODY_FALLBACKS: Record<string, string[]> = {
  suv: [px(16180485), px(11396006)],
  crossover: [px(10697775)],
  coupe: [px(33729335, "png"), px(7662164)],
  sedan: [px(14730671), px(8662676)],
  "sports car": ["/images/vehicles/porsche-911-carrera-s-front.jpg", px(7662147)]
};

export function fallbackImagesFor(brand?: string, bodyType?: string): string[] {
  const b = BRAND_FALLBACKS[(brand || "").toLowerCase()] ?? [];
  const t = BODY_FALLBACKS[(bodyType || "").toLowerCase()] ?? [];
  return Array.from(new Set([...b, ...t, FALLBACK_IMAGE]));
}

/** Only accept absolute http(s) URLs or site-relative paths. */
export function isUsableImageUrl(u: unknown): u is string {
  if (typeof u !== "string") return false;
  const s = u.trim();
  if (!s) return false;
  if (s.startsWith("/")) return true;
  return /^https?:\/\/[^\s]+$/i.test(s);
}

/**
 * Resolve the gallery for a vehicle:
 *  1. images stored on the listing (valid URLs only)
 *  2. curated gallery for the slug
 *  3. brand / body-type fallbacks + local fallback
 */
export function resolveVehicleImages(v: { slug?: string; brand?: string; bodyType?: string; images?: unknown }): string[] {
  const own = Array.isArray(v.images) ? v.images.filter(isUsableImageUrl) : [];
  if (own.length) return own;
  const curated = v.slug ? VEHICLE_GALLERIES[v.slug] : undefined;
  if (curated?.length) return curated;
  return fallbackImagesFor(v.brand, v.bodyType);
}
