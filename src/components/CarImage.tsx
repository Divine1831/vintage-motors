"use client";

import React, { useCallback, useMemo, useState } from "react";
import Image from "next/image";

/** Local fallback paths used if a remote photograph cannot be loaded. */
export const FALLBACK_IMAGES = {
  car: "/images/fallback-car.jpg",
  interior: "/images/fallback-interior.jpg",
  showroom: "/images/fallback-showroom.jpg"
} as const;

export type FallbackKind = keyof typeof FALLBACK_IMAGES;

interface CarImageProps {
  src?: string | null;
  alt: string;
  fallback?: FallbackKind;
  className?: string;
  wrapperClassName?: string;
  /** Use only for the hero and the first visible row of listings. */
  priority?: boolean;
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
 * Responsive, cached image delivery through the Next.js image optimizer.
 * Off-screen images stay lazy-loaded; only the hero and first visible listings
 * are prioritized. A local fallback is selected if a remote URL fails.
 */
export function CarImage({
  src,
  alt,
  fallback = "car",
  className = "",
  wrapperClassName = "",
  priority = false,
  forceFallback = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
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

  return (
    <span className={`relative block overflow-hidden bg-[#EAE8E1] ${wrapperClassName}`} aria-hidden={false}>
      {!loaded && (
        <span className="absolute inset-0 bg-gradient-to-r from-[#EAE8E1] via-[#F7F6F2] to-[#EAE8E1] animate-pulse" aria-hidden="true" />
      )}
      <Image
        src={effectiveSrc}
        alt={alt}
        fill
        sizes={sizes}
        quality={72}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        onError={handleError}
        onLoad={() => setLoaded(true)}
        onClick={onClick}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      {!usable && failed && <span className="sr-only">{alt} — photograph unavailable</span>}
    </span>
  );
}
