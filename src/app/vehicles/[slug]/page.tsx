import { notFound } from "next/navigation";
import { getSimilarVehicles, getVehicleBySlug } from "@/lib/vehicles";
import { toCarSummary } from "@/lib/supabase/mappers";
import { VehicleDetailClient } from "./VehicleDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const v = await getVehicleBySlug(slug);
  if (!v) return { title: "Vehicle Not Found | Vintage Luxury Motors" };

  return {
    title: `${v.year} ${v.title} For Sale | Vintage Luxury Motors`,
    description: `${v.year} ${v.title} (${v.condition}, ${v.engine}) available at Vintage Luxury Motors.`,
    alternates: { canonical: `/vehicles/${v.slug}` },
    openGraph: {
      title: `${v.year} ${v.title} — Vintage Luxury Motors`,
      description: `Price: ₦${v.price.toLocaleString("en-NG")} · ${v.engine} · Mileage: ${v.mileage.toLocaleString()} km`,
      images: v.images.length > 0 ? [v.images[0]] : []
    }
  };
}

export default async function VehiclePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const car = await getVehicleBySlug(slug);
  if (!car) notFound();

  const similar = await getSimilarVehicles(car);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: `${car.year} ${car.title}`,
    brand: { "@type": "Brand", name: car.brand },
    model: car.model,
    vehicleModelDate: String(car.year),
    mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage, unitCode: "KMT" },
    fuelType: car.fuelType,
    vehicleTransmission: car.transmission,
    bodyType: car.bodyType,
    color: car.exteriorColor,
    image: car.images,
    description: car.description,
    offers: {
      "@type": "Offer",
      price: car.price,
      priceCurrency: "NGN",
      availability: car.availability === "In stock" ? "https://schema.org/InStock" : "https://schema.org/LimitedAvailability"
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <VehicleDetailClient
        vehicle={toCarSummary(car)}
        fullDetails={{
          description: car.description,
          features: car.features,
          cabinImages: car.cabinImages,
          vin: car.vin,
          seats: car.seats,
          driveType: car.driveType
        }}
        similarVehicles={similar.map(toCarSummary)}
      />
    </>
  );
}
