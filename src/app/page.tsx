import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { desc } from "drizzle-orm";
import { HeroSection } from "@/components/HeroSection";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import { ShowroomGridSection } from "@/components/ShowroomGridSection";
import { FeaturedVehiclesSection } from "@/components/FeaturedVehiclesSection";
import { CabinGallerySection } from "@/components/CabinGallerySection";
import { TrustHighlightsSection } from "@/components/TrustHighlightsSection";
import { CarFinderBanner } from "@/components/CarFinderBanner";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { FaqSection } from "@/components/FaqSection";
import { CarSummary } from "@/context/ShowroomContext";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const carsFromDb = await db
    .select()
    .from(vehicles)
    .orderBy(desc(vehicles.createdAt));

  // Map to CarSummary interface
  const formattedVehicles: CarSummary[] = carsFromDb.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    brand: c.brand,
    model: c.model,
    year: c.year,
    price: c.price,
    mileage: c.mileage,
    transmission: c.transmission,
    fuelType: c.fuelType,
    bodyType: c.bodyType,
    condition: c.condition,
    availability: c.availability,
    engine: c.engine,
    exteriorColor: c.exteriorColor,
    interiorColor: c.interiorColor,
    images: Array.isArray(c.images) ? (c.images as string[]) : [],
    monthlyPayment: c.monthlyPayment
  }));

  return (
    <main className="min-h-screen bg-[#F7F6F2]">
      {/* Editorial Luxury Hero Section */}
      <HeroSection />

      {/* Brands Bar */}
      <BrandLogosSection />

      {/* Handpicked Deliveries & Arrivals Mosaic matching Screenshot #2 */}
      <ShowroomGridSection />

      {/* Featured Inventory Listings */}
      <FeaturedVehiclesSection vehicles={formattedVehicles} />

      {/* "Inside the cabin / See before you drive" 10-item photo grid matching Screenshot #2 */}
      <CabinGallerySection />

      {/* 3 Trust Cards matching Screenshot #2 (Inspected, Clean documents, Delivered anywhere) */}
      <TrustHighlightsSection />

      {/* Sourcing Banner matching Screenshot #2 ("Can't see the car you want? We'll find it.") */}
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
