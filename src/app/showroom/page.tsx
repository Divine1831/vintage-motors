import { Suspense } from "react";
import { getAllVehicles } from "@/lib/vehicles";
import { toCarSummary } from "@/lib/supabase/mappers";
import { ShowroomClient } from "./ShowroomClient";
import { CarSummary } from "@/context/ShowroomContext";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Car Showroom | Vintage Luxury Motors",
  description:
    "Explore our complete inventory of inspected foreign-used and brand-new luxury vehicles in Victoria Island, Lagos."
};

export default async function ShowroomPage() {
  const initialCars: CarSummary[] = (await getAllVehicles()).map(toCarSummary);

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F2] py-20 text-center text-sm">Loading showroom inventory...</div>}>
      <ShowroomClient initialCars={initialCars} />
    </Suspense>
  );
}
