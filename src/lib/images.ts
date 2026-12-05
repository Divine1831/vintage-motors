import { FALLBACK_IMAGES, type FallbackKind } from "@/components/CarImage";
import type { CarSummary } from "@/lib/types";

/** Default showroom photographs used when a vehicle record has none. */
const DEFAULT_GALLERY = [
  "https://images.pexels.com/photos/18108314/pexels-photo-18108314.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/photos/1005632/pexels-photo-1005632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
  "https://images.pexels.com/photos/26691305/pexels-photo-26691305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
];

function isRemoteImage(url: unknown): boolean {
  return typeof url === "string" && /^https?:\/\/\S+$/i.test(url.trim());
}

/**
 * Returns a clean, non-empty gallery for a vehicle.
 * Broken, non-http and empty entries are stripped so the UI never renders a
 * broken image placeholder. Falls back to curated showroom photography.
 */
export function normaliseGallery(raw: unknown): string[] {
  const cleaned = Array.isArray(raw) ? raw.filter(isRemoteImage).map((u) => (u as string).trim()) : [];
  return cleaned.length > 0 ? cleaned : [...DEFAULT_GALLERY];
}

/** Primary photograph for cards, modals and admin thumbnails. */
export function primaryImage(vehicle: Pick<CarSummary, "images">): string {
  return normaliseGallery(vehicle.images)[0];
}

/** Chooses which bundled fallback best matches the photographed subject. */
export function fallbackFor(label?: string | null): FallbackKind {
  const text = (label ?? "").toLowerCase();
  if (
    text.includes("cabin") ||
    text.includes("interior") ||
    text.includes("cockpit") ||
    text.includes("seat") ||
    text.includes("dash") ||
    text.includes("console") ||
    text.includes("steering") ||
    text.includes("sunroof")
  ) {
    return "interior";
  }
  if (text.includes("showroom") || text.includes("engine") || text.includes("boot")) {
    return "showroom";
  }
  return "car";
}

export { FALLBACK_IMAGES };
