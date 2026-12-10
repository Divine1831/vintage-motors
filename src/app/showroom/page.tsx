import { Suspense } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { listVehicles } from "@/lib/data/vehicles";
import { ShowroomClient } from "./ShowroomClient";
import { UnconfiguredNotice } from "@/components/UnconfiguredNotice";
import { BrandLogosSection } from "@/components/BrandLogosSection";
import type { CarSummary } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Car Showroom | Vintage Luxury Motors",
  description:
    "Explore our complete inventory of inspected foreign-used and brand-new luxury vehicles in Victoria Island, Lagos."
};

export default async function ShowroomPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="bg-[#F7F6F2] min-h-screen">
        <UnconfiguredNotice
          title="Showroom inventory is stored in Supabase"
          message="Connect a Supabase project to populate the live catalogue. The showroom will then load vehicles, filters and pricing directly from your database."
        />
        <BrandLogosSection />
      </div>
    );
  }

  let initialCars: CarSummary[] = [];
  let loadError: string | null = null;

  try {
    initialCars = await listVehicles({ sort: "newest" });
  } catch (error) {
    console.error("Showroom inventory query failed:", error);
    loadError = error instanceof Error ? error.message : "Unknown database error";
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F6F2] py-20 text-center text-sm text-[#666666]">
          Loading showroom inventory...
        </div>
      }
    >
      <ShowroomClient initialCars={initialCars} loadError={loadError} />
    </Suspense>
  );
}
