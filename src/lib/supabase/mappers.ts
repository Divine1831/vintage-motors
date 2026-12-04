import type { CarSummary } from "@/context/ShowroomContext";
import { resolveVehicleImages } from "@/lib/vehicle-images";

/* Row types matching supabase/migrations (snake_case columns). */

export interface VehicleRow {
  id: number;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  negotiable: boolean;
  duty_cleared: boolean;
  monthly_payment: number | null;
  mileage: number;
  condition: string;
  availability: string;
  body_type: string;
  transmission: string;
  fuel_type: string;
  engine: string;
  exterior_color: string;
  interior_color: string;
  seats: number | null;
  drive_type: string | null;
  vin: string | null;
  description: string;
  features: unknown;
  images: unknown;
  cabin_images: unknown;
  is_featured: boolean;
  is_new_arrival: boolean;
  created_at: string;
  updated_at: string;
}

export interface Vehicle {
  id: number;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  negotiable: boolean;
  dutyCleared: boolean;
  monthlyPayment: number | null;
  mileage: number;
  condition: string;
  availability: string;
  bodyType: string;
  transmission: string;
  fuelType: string;
  engine: string;
  exteriorColor: string;
  interiorColor: string;
  seats: number;
  driveType: string;
  vin: string;
  description: string;
  features: string[];
  images: string[];
  cabinImages: { label: string; url: string }[];
  isFeatured: boolean;
  isNewArrival: boolean;
  createdAt: string;
  updatedAt: string;
}

const asStringArray = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

const asCabin = (v: unknown): { label: string; url: string }[] =>
  Array.isArray(v)
    ? v.filter(
        (x): x is { label: string; url: string } =>
          !!x && typeof x === "object" && typeof (x as { url?: unknown }).url === "string"
      )
    : [];

export function mapVehicle(r: VehicleRow): Vehicle {
  return {
    id: Number(r.id),
    slug: r.slug,
    title: r.title,
    brand: r.brand,
    model: r.model,
    year: r.year,
    price: Number(r.price),
    negotiable: r.negotiable,
    dutyCleared: r.duty_cleared,
    monthlyPayment: r.monthly_payment === null ? null : Number(r.monthly_payment),
    mileage: r.mileage,
    condition: r.condition,
    availability: r.availability,
    bodyType: r.body_type,
    transmission: r.transmission,
    fuelType: r.fuel_type,
    engine: r.engine,
    exteriorColor: r.exterior_color,
    interiorColor: r.interior_color,
    seats: r.seats ?? 5,
    driveType: r.drive_type ?? "AWD",
    vin: r.vin ?? "",
    description: r.description,
    features: asStringArray(r.features),
    images: resolveVehicleImages({ slug: r.slug, brand: r.brand, bodyType: r.body_type, images: asStringArray(r.images) }),
    cabinImages: asCabin(r.cabin_images),
    isFeatured: r.is_featured,
    isNewArrival: r.is_new_arrival,
    createdAt: r.created_at,
    updatedAt: r.updated_at
  };
}

export function toCarSummary(v: Vehicle): CarSummary {
  return {
    id: v.id,
    slug: v.slug,
    title: v.title,
    brand: v.brand,
    model: v.model,
    year: v.year,
    price: v.price,
    mileage: v.mileage,
    transmission: v.transmission,
    fuelType: v.fuelType,
    bodyType: v.bodyType,
    condition: v.condition,
    availability: v.availability,
    engine: v.engine,
    exteriorColor: v.exteriorColor,
    interiorColor: v.interiorColor,
    images: v.images,
    monthlyPayment: v.monthlyPayment
  };
}

/** Generic snake_case → camelCase for lead tables (viewings, enquiries, etc.). */
export function camelizeRow<T extends Record<string, unknown>>(row: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, val] of Object.entries(row)) {
    out[k.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase())] = val;
  }
  return out;
}
