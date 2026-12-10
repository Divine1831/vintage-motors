import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Generate modern, smaller files while allowing the quality used by CarImage.
    formats: ["image/avif", "image/webp"],
    qualities: [60, 65, 72, 75],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "**.supabase.co" }
    ]
  }
};

export default nextConfig;
