import { notFound } from "next/navigation";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { eq, ne } from "drizzle-orm";
import { VehicleDetailClient } from "./VehicleDetailClient";
import { CarSummary } from "@/context/ShowroomContext";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const car = await db.select().from(vehicles).where(eq(vehicles.slug, slug)).limit(1);

  if (!car || car.length === 0) {
    return { title: "Vehicle Not Found | Vintage Luxury Motors" };
  }

  const v = car[0];
  return {
    title: `${v.year} ${v.title} For Sale | Vintage Luxury Motors`,
    description: `Inspect this verified ${v.year} ${v.title} (${v.condition}, ${v.engine}). 100% customs duty cleared at Vintage Luxury Motors, Victoria Island, Lagos.`,
    openGraph: {
      title: `${v.year} ${v.title} — Vintage Luxury Motors`,
      description: `Price: ₦${v.price.toLocaleString("en-NG")} · ${v.engine} · Mileage: ${v.mileage}km`,
      images: Array.isArray(v.images) && v.images.length > 0 ? [(v.images as string[])[0]] : []
    }
  };
}

export default async function VehiclePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;

  const vehicleRows = await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.slug, slug))
    .limit(1);

  if (!vehicleRows || vehicleRows.length === 0) {
    notFound();
  }

  const car = vehicleRows[0];

  // Fetch similar vehicles
  const similarRows = await db
    .select()
    .from(vehicles)
    .where(ne(vehicles.id, car.id))
    .limit(3);

  const formattedVehicle: CarSummary = {
    id: car.id,
    slug: car.slug,
    title: car.title,
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    transmission: car.transmission,
    fuelType: car.fuelType,
    bodyType: car.bodyType,
    condition: car.condition,
    availability: car.availability,
    engine: car.engine,
    exteriorColor: car.exteriorColor,
    interiorColor: car.interiorColor,
    images: Array.isArray(car.images) ? (car.images as string[]) : [],
    monthlyPayment: car.monthlyPayment
  };

  const formattedSimilar: CarSummary[] = similarRows.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
    brand: s.brand,
    model: s.model,
    year: s.year,
    price: s.price,
    mileage: s.mileage,
    transmission: s.transmission,
    fuelType: s.fuelType,
    bodyType: s.bodyType,
    condition: s.condition,
    availability: s.availability,
    engine: s.engine,
    exteriorColor: s.exteriorColor,
    interiorColor: s.interiorColor,
    images: Array.isArray(s.images) ? (s.images as string[]) : [],
    monthlyPayment: s.monthlyPayment
  }));

  return (
    <VehicleDetailClient
      vehicle={formattedVehicle}
      fullDetails={{
        description: car.description,
        features: Array.isArray(car.features) ? (car.features as string[]) : [],
        cabinImages: Array.isArray(car.cabinImages)
          ? (car.cabinImages as { label: string; url: string }[])
          : [],
        vin: car.vin || "",
        seats: car.seats || 5,
        driveType: car.driveType || "AWD"
      }}
      similarVehicles={formattedSimilar}
    />
  );
}
