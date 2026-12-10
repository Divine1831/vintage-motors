import { notFound } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getVehicleBySlug, getSimilarVehicles } from "@/lib/data/vehicles";
import { VehicleDetailClient } from "./VehicleDetailClient";
import { UnconfiguredNotice } from "@/components/UnconfiguredNotice";
import type { CarSummary } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;

  if (!isSupabaseConfigured()) {
    return { title: "Vehicle Listing | Vintage Luxury Motors" };
  }

  try {
    const vehicle = await getVehicleBySlug(slug);

    if (!vehicle) {
      return { title: "Vehicle Not Found | Vintage Luxury Motors" };
    }

    return {
      title: `${vehicle.year} ${vehicle.title} For Sale | Vintage Luxury Motors`,
      description: `Inspect this verified ${vehicle.year} ${vehicle.title} (${vehicle.condition}, ${vehicle.engine}). 100% customs duty cleared at Vintage Luxury Motors, Victoria Island, Lagos.`,
      openGraph: {
        title: `${vehicle.year} ${vehicle.title} — Vintage Luxury Motors`,
        description: `Price: ₦${vehicle.price.toLocaleString("en-NG")} · ${vehicle.engine} · Mileage: ${vehicle.mileage}km`,
        images: vehicle.images.length > 0 ? [vehicle.images[0]] : []
      }
    };
  } catch {
    return { title: "Vehicle Listing | Vintage Luxury Motors" };
  }
}

export default async function VehiclePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;

  if (!isSupabaseConfigured()) {
    return (
      <UnconfiguredNotice
        title="Vehicle listings live in Supabase"
        message="Each vehicle detail page is generated from your Supabase catalogue. Connect the project and apply the migrations to publish live listings."
      />
    );
  }

  const vehicle = await getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const similarVehicles: CarSummary[] = await getSimilarVehicles(
    vehicle.id,
    vehicle.brand,
    3
  ).catch(() => []);

  return (
    <VehicleDetailClient
      vehicle={vehicle}
      fullDetails={{
        description: vehicle.description,
        features: vehicle.features,
        cabinImages: vehicle.cabinImages,
        vin: vehicle.vin,
        seats: vehicle.seats,
        driveType: vehicle.driveType
      }}
      similarVehicles={similarVehicles}
    />
  );
}
