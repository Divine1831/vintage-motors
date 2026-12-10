import { isSupabaseConfigured } from "@/lib/supabase/config";
import { listVehicles } from "@/lib/data/vehicles";
import { HeroSection } from "@/components/HeroSection";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import { ShowroomGridSection } from "@/components/ShowroomGridSection";
import { FeaturedVehiclesSection } from "@/components/FeaturedVehiclesSection";
import { CabinGallerySection } from "@/components/CabinGallerySection";
import { TrustHighlightsSection } from "@/components/TrustHighlightsSection";
import { CarFinderBanner } from "@/components/CarFinderBanner";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { FaqSection } from "@/components/FaqSection";
import { UnconfiguredNotice } from "@/components/UnconfiguredNotice";
import type { CarSummary } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="min-h-screen bg-[#F7F6F2]">
        <HeroSection />
        <UnconfiguredNotice />
        <TrustHighlightsSection />
        <FaqSection />
      </main>
    );
  }

  let showroomCars: CarSummary[] = [];
  let loadError: string | null = null;

  try {
    showroomCars = await listVehicles({ sort: "newest" });
  } catch (error) {
    console.error("Homepage inventory query failed:", error);
    loadError = error instanceof Error ? error.message : "Unknown database error";
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      {/* Editorial Luxury Hero Section */}
      <HeroSection />

      {/* Brands Bar */}
      <BrandLogosSection />

      {/* Handpicked Deliveries & Arrivals Mosaic */}
      <ShowroomGridSection />

      {/* Featured Inventory Listings */}
      {loadError ? (
        <section className="py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-[#E1DED7] p-8 shadow-sm">
              <h2 className="text-lg font-bold text-[#111111] mb-2">
                Showroom inventory is temporarily unavailable
              </h2>
              <p className="text-xs text-[#555555]">
                The Supabase catalogue could not be queried. Please verify that the migrations in
                <code className="mx-1 bg-[#F7F6F2] px-1.5 py-0.5 rounded border border-[#E1DED7]">supabase/migrations</code>
                have been applied.
              </p>
              <p className="mt-3 text-[11px] font-mono text-[#777777]">{loadError}</p>
            </div>
          </div>
        </section>
      ) : (
        <FeaturedVehiclesSection vehicles={showroomCars} />
      )}

      {/* "Inside the cabin / See before you drive" photo grid */}
      <CabinGallerySection />

      {/* 3 Trust Cards (Inspected, Clean documents, Delivered anywhere) */}
      <TrustHighlightsSection />

      {/* Sourcing Banner */}
      <CarFinderBanner />

      {/* Interactive Financing Calculator */}
      <section className="py-16 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FinancingCalculator initialPrice={120000000} />
        </div>
      </section>

      {/* Transparency & FAQ */}
      <FaqSection />
    </main>
  );
}
