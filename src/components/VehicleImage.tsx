"use client";

import React, { useEffect, useMemo, useState } from "react";
import { FALLBACK_IMAGE, buildSrcSet, fallbackImagesFor, isUsableImageUrl, sizedUrl } from "@/lib/vehicle-images";

interface VehicleImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  /** Extra candidates tried in order before the brand/body/local fallbacks. */
  fallbacks?: string[];
  brand?: string;
  bodyType?: string;
  /** Rendered width hint for Pexels resizing, e.g. 800. */
  width?: number;
  /** Aspect ratio w/h used for responsive crops. */
  ratio?: number;
  sizes?: string;
  priority?: boolean;
  /** object-fit; "contain" for lightboxes. */
  fit?: "cover" | "contain";
  onClick?: () => void;
}

/**
 * Resilient vehicle photo:
 * - responsive srcSet + lazy loading
 * - shimmer while loading (no empty boxes)
 * - on error walks through fallbacks, ending with a bundled local photo
 */
export function VehicleImage({
  src,
  alt,
  className = "",
  fallbacks = [],
  brand,
  bodyType,
  width = 1200,
  ratio = 1.5,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  fit = "cover",
  onClick
}: VehicleImageProps) {
  const candidates = useMemo(() => {
    const list = [src, ...fallbacks, ...fallbackImagesFor(brand, bodyType)].filter(isUsableImageUrl);
    if (!list.includes(FALLBACK_IMAGE)) list.push(FALLBACK_IMAGE);
    return Array.from(new Set(list));
  }, [src, fallbacks, brand, bodyType]);

  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Reset when the primary source changes (e.g. gallery navigation).
  useEffect(() => {
    setIndex(0);
    setLoaded(false);
  }, [src]);

  const current = candidates[Math.min(index, candidates.length - 1)];
  // "contain" (lightbox) must never be cropped; "cover" uses CDN crops for sharp, light images.
  const resolved = fit === "contain" ? sizedUrl(current, width) : sizedUrl(current, width, Math.round(width / ratio));
  const srcSet = fit === "contain" ? undefined : buildSrcSet(current, ratio);

  const handleError = () => {
    if (index < candidates.length - 1) {
      setLoaded(false);
      setIndex((i) => i + 1);
    } else {
      setLoaded(true); // stop shimmer even if the very last option failed
    }
  };

  return (
    <span className={`relative block w-full h-full overflow-hidden bg-[#1a1a1a] ${className}`}>
      {!loaded && (
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#EAE8E1] via-[#F7F6F2] to-[#EAE8E1] bg-[length:200%_100%] animate-[vlm-shimmer_1.4s_ease-in-out_infinite]"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={current}
        src={resolved}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        onClick={onClick}
        className={`w-full h-full ${fit === "contain" ? "object-contain" : "object-cover"} object-center transition-[opacity,transform] duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${onClick ? "cursor-pointer" : ""} group-hover:scale-105`}
      />
    </span>
  );
}
