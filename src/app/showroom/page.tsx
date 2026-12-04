import { Suspense } from "react";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { desc } from "drizzle-orm";
import { ShowroomClient } from "./ShowroomClient";
import { CarSummary } from "@/context/ShowroomContext";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Car Showroom | Vintage Luxury Motors",
  description:
    "Explore our complete inventory of inspected foreign-used and brand-new luxury vehicles in Victoria Island, Lagos."
};

export default async function ShowroomPage() {
  const allCars = await db.select().from(vehicles).orderBy(desc(vehicles.createdAt));

  const initialCars: CarSummary[] = allCars.map((c) => ({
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
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F2] py-20 text-center text-sm">Loading showroom inventory...</div>}>
      <ShowroomClient initialCars={initialCars} />
    </Suspense>
  );
}
