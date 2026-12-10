"use client";

import React, { useCallback, useMemo, useState } from "react";
import Image from "next/image";

/** Local fallback paths used if a remote photograph cannot be loaded. */
export const FALLBACK_IMAGES = {
  car: "/images/fallback-car.svg",
  interior: "/images/fallback-interior.svg",
  showroom: "/images/fallback-showroom.svg"
} as const;

export type FallbackKind = keyof typeof FALLBACK_IMAGES;

interface CarImageProps {
  src?: string | null;
  alt: string;
  fallback?: FallbackKind;
  className?: string;
  wrapperClassName?: string;
  /** Set only for the hero and the first visible row of listings. */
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
 * Responsive image delivery through the Next.js optimizer.
 * Priority images are preloaded; all other gallery and listing images are lazy.
 * Failed remote images fall back to bundled local photographs.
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
  const sourceKey = `${src ?? ""}|${forceFallback ? "fallback" : "remote"}`;
  const [status, setStatus] = useState({
    sourceKey: "",
    failed: false,
    loaded: false
  });
  const isCurrentSource = status.sourceKey === sourceKey;
  const failed = isCurrentSource && status.failed;
  const loaded = isCurrentSource && status.loaded;

  const handleError = useCallback(() => {
    setStatus({ sourceKey, failed: true, loaded: false });
  }, [sourceKey]);

  const effectiveSrc = useMemo(() => {
    if (!usable || failed) return FALLBACK_IMAGES[fallback];
    return (src as string).trim();
  }, [usable, failed, fallback, src]);

  return (
    <span className={`relative block overflow-hidden bg-[#EAE8E1] ${wrapperClassName}`} aria-hidden={false}>
      {!loaded && (
        <span
          className="absolute inset-0 bg-gradient-to-r from-[#EAE8E1] via-[#F7F6F2] to-[#EAE8E1] animate-pulse"
          aria-hidden="true"
        />
      )}
      <Image
        src={effectiveSrc}
        alt={alt}
        fill
        sizes={sizes}
        quality={65}
        preload={priority}
        loading={priority ? undefined : "lazy"}
        draggable={false}
        onError={handleError}
        onLoad={() => setStatus({ sourceKey, failed, loaded: true })}
        onClick={onClick}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      {!usable && failed && <span className="sr-only">{alt} — photograph unavailable</span>}
    </span>
  );
}
