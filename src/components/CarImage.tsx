"use client";

import React, { useCallback, useMemo, useState } from "react";

/** Locally bundled images — always available, never subject to network failure. */
export const FALLBACK_IMAGES = {
  car: "/images/fallback-car.jpg",
  interior: "/images/fallback-interior.jpg",
  showroom: "/images/fallback-showroom.jpg"
} as const;

export type FallbackKind = keyof typeof FALLBACK_IMAGES;

interface CarImageProps {
  /** Remote image source. May be empty, malformed or unreachable. */
  src?: string | null;
  alt: string;
  /** Which bundled fallback to use when the remote source fails. */
  fallback?: FallbackKind;
  className?: string;
  wrapperClassName?: string;
  /** Set true for above-the-fold imagery so it is fetched eagerly. */
  priority?: boolean;
  /** Forces the fallback regardless of load state (e.g. no source supplied). */
  forceFallback?: boolean;
  sizes?: string;
  onClick?: () => void;
}

function isUsableSource(src?: string | null): src is string {
  if (!src) return false;
  const trimmed = src.trim();
  return /^https?:\/\//i.test(trimmed) || trimmed.startsWith("/");
}

/**
 * Resilient vehicle photography.
 *
 * - Shows a soft ivory skeleton until the photo has decoded (no empty grey boxes).
 * - Swaps to a locally bundled photograph if the remote URL fails, so a card,
 *   gallery or detail page never renders a broken image icon.
 * - Uses a blur/fade reveal to avoid layout shift on mobile and desktop.
 */
export function CarImage({
  src,
  alt,
  fallback = "car",
  className = "",
  wrapperClassName = "",
  priority = false,
  forceFallback = false,
  sizes,
  onClick
}: CarImageProps) {
  const usable = isUsableSource(src) && !forceFallback;

  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const handleError = useCallback(() => {
    setFailed(true);
    setLoaded(false);
  }, []);

  const effectiveSrc = useMemo(() => {
    if (!usable || failed) return FALLBACK_IMAGES[fallback];
    return (src as string).trim();
  }, [usable, failed, fallback, src]);

  const showSkeleton = !loaded;

  return (
    <span
      className={`relative block overflow-hidden bg-[#EAE8E1] ${wrapperClassName}`}
      aria-hidden={false}
    >
      {/* Skeleton shimmer while the photograph loads */}
      {showSkeleton && (
        <span
          className="absolute inset-0 bg-gradient-to-r from-[#EAE8E1] via-[#F7F6F2] to-[#EAE8E1] animate-pulse"
          aria-hidden="true"
        />
      )}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={effectiveSrc}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        onError={handleError}
        onLoad={() => setLoaded(true)}
        onClick={onClick}
        className={`${className} transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Screen-reader safe text when the visual fails entirely */}
      {!usable && failed && (
        <span className="sr-only">{alt} — photograph unavailable</span>
      )}
    </span>
  );
}
