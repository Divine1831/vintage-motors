import { getSupabaseAdminClient } from "@/lib/supabase/server";
import type { VehicleRow } from "@/lib/supabase/types";
import type { CarSummary, VehicleDetail, VehicleFilters } from "@/lib/types";

/** Maps a snake_case Supabase row onto the camelCase shape the UI consumes. */
export function mapCarSummary(row: VehicleRow): CarSummary {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    brand: row.brand,
    model: row.model,
    year: row.year,
    price: row.price,
    mileage: row.mileage,
    transmission: row.transmission,
    fuelType: row.fuel_type,
    bodyType: row.body_type,
    condition: row.condition,
    availability: row.availability,
    engine: row.engine,
    exteriorColor: row.exterior_color,
    interiorColor: row.interior_color,
    images: Array.isArray(row.images) ? row.images : [],
    monthlyPayment: row.monthly_payment
  };
}

export function mapVehicleDetail(row: VehicleRow): VehicleDetail {
  return {
    ...mapCarSummary(row),
    description: row.description,
    features: Array.isArray(row.features) ? row.features : [],
    cabinImages: Array.isArray(row.cabin_images) ? row.cabin_images : [],
    vin: row.vin ?? "",
    seats: row.seats ?? 5,
    driveType: row.drive_type ?? "AWD"
  };
}

function applyFilters(
  query: ReturnType<ReturnType<typeof getSupabaseAdminClient>["from"]>,
  filters: VehicleFilters
) {
  let q = query;

  if (!filters.includeUnpublished) {
    q = q.eq("is_published", true).eq("is_archived", false);
  }

  if (filters.brand && filters.brand !== "all") {
    q = q.ilike("brand", filters.brand);
  }
  if (filters.category && filters.category !== "all") {
    q = q.ilike("category", filters.category);
  }
  if (filters.bodyType && filters.bodyType !== "all") {
    q = q.ilike("body_type", `%${filters.bodyType}%`);
  }
  if (filters.condition && filters.condition !== "all") {
    q = q.ilike("condition", filters.condition);
  }
  if (filters.fuelType && filters.fuelType !== "all") {
    q = q.ilike("fuel_type", filters.fuelType);
  }
  if (filters.transmission && filters.transmission !== "all") {
    q = q.ilike("transmission", filters.transmission);
  }
  if (typeof filters.minPrice === "number" && !Number.isNaN(filters.minPrice)) {
    q = q.gte("price", filters.minPrice);
  }
  if (typeof filters.maxPrice === "number" && !Number.isNaN(filters.maxPrice)) {
    q = q.lte("price", filters.maxPrice);
  }
  if (filters.featured) {
    q = q.eq("is_featured", true);
  }
  if (filters.newArrivals) {
    q = q.eq("is_new_arrival", true);
  }
  if (filters.search && filters.search.trim()) {
    const term = `%${filters.search.trim()}%`;
    q = q.or(
      [
        `title.ilike.${term}`,
        `brand.ilike.${term}`,
        `model.ilike.${term}`,
        `description.ilike.${term}`,
        `engine.ilike.${term}`,
        `exterior_color.ilike.${term}`
      ].join(",")
    );
  }

  switch (filters.sort) {
    case "price-asc":
      q = q.order("price", { ascending: true });
      break;
    case "price-desc":
      q = q.order("price", { ascending: false });
      break;
    case "year-desc":
      q = q.order("year", { ascending: false });
      break;
    case "mileage-asc":
      q = q.order("mileage", { ascending: true });
      break;
    case "oldest":
      q = q.order("created_at", { ascending: true });
      break;
    default:
      q = q.order("created_at", { ascending: false });
      break;
  }

  if (filters.limit) {
    q = q.limit(filters.limit);
  }

  return q;
}

export async function listVehicles(filters: VehicleFilters = {}): Promise<CarSummary[]> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await applyFilters(supabase.from("vehicles").select("*"), filters);

  if (error) throw new Error(error.message);
  return (data ?? []).map(mapCarSummary);
}

export async function getVehicleBySlug(slug: string): Promise<VehicleDetail | null> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .eq("is_archived", false)
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapVehicleDetail(data) : null;
}

export async function getSimilarVehicles(
  excludeId: number,
  brand?: string,
  limit = 3
): Promise<CarSummary[]> {
  const supabase = getSupabaseAdminClient();

  if (brand) {
    const { data, error } = await supabase
      .from("vehicles")
      .select("*")
      .neq("id", excludeId)
      .eq("is_published", true)
      .eq("is_archived", false)
      .ilike("brand", brand)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (!error && data && data.length > 0) {
      return data.map(mapCarSummary);
    }
  }

  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .neq("id", excludeId)
    .eq("is_published", true)
    .eq("is_archived", false)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return (data ?? []).map(mapCarSummary);
}

export interface CreateVehicleInput {
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage?: number;
  monthlyPayment?: number | null;
  condition?: string;
  availability?: string;
  bodyType?: string;
  category?: string;
  transmission?: string;
  fuelType?: string;
  engine?: string;
  exteriorColor?: string;
  interiorColor?: string;
  seats?: number;
  driveType?: string;
  vin?: string;
  description?: string;
  features?: string[];
  images?: string[];
  cabinImages?: { label: string; url: string }[];
  isFeatured?: boolean;
  isNewArrival?: boolean;
}

export function slugifyVehicle(input: {
  brand: string;
  model: string;
  year: number;
}): string {
  const base = `${input.brand}-${input.model}-${input.year}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
  return `${base}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function createVehicle(input: CreateVehicleInput): Promise<CarSummary> {
  const supabase = getSupabaseAdminClient();

  const insert = {
    slug: slugifyVehicle({ brand: input.brand, model: input.model, year: input.year }),
    title: input.title,
    brand: input.brand,
    model: input.model,
    year: input.year,
    price: input.price,
    monthly_payment: input.monthlyPayment ?? Math.round(input.price / 24),
    mileage: input.mileage ?? 0,
    condition: input.condition ?? "Foreign used",
    availability: input.availability ?? "In stock",
    body_type: input.bodyType ?? "Sedan",
    category: input.category ?? input.bodyType ?? "Luxury Cars",
    transmission: input.transmission ?? "Automatic",
    fuel_type: input.fuelType ?? "Petrol",
    engine: input.engine ?? "3.0L V6",
    exterior_color: input.exteriorColor ?? "Obsidian Black",
    interior_color: input.interiorColor ?? "Black Nappa Leather",
    seats: input.seats ?? 5,
    drive_type: input.driveType ?? "AWD",
    vin: input.vin ?? null,
    description: input.description ?? `${input.year} ${input.brand} ${input.model} in excellent condition.`,
    features: input.features ?? [],
    images: input.images && input.images.length > 0
      ? input.images
      : ["https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"],
    cabin_images: input.cabinImages ?? [],
    is_featured: input.isFeatured ?? false,
    is_new_arrival: input.isNewArrival ?? true
  };

  const { data, error } = await supabase.from("vehicles").insert(insert).select("*").single();
  if (error) throw new Error(error.message);
  return mapCarSummary(data);
}

export type VehiclePatch = Partial<{
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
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
  vin: string | null;
  description: string;
  features: string[];
  images: string[];
  cabinImages: { label: string; url: string }[];
  isFeatured: boolean;
  isNewArrival: boolean;
}>;

/** Translates camelCase UI patch keys into snake_case database columns. */
function toVehicleRowPatch(patch: VehiclePatch): Partial<VehicleRow> {
  const row: Partial<VehicleRow> = { updated_at: new Date().toISOString() };

  if (patch.title !== undefined) row.title = patch.title;
  if (patch.brand !== undefined) row.brand = patch.brand;
  if (patch.model !== undefined) row.model = patch.model;
  if (patch.year !== undefined) row.year = patch.year;
  if (patch.price !== undefined) row.price = patch.price;
  if (patch.monthlyPayment !== undefined) row.monthly_payment = patch.monthlyPayment;
  if (patch.mileage !== undefined) row.mileage = patch.mileage;
  if (patch.condition !== undefined) row.condition = patch.condition;
  if (patch.availability !== undefined) row.availability = patch.availability;
  if (patch.bodyType !== undefined) row.body_type = patch.bodyType;
  if (patch.transmission !== undefined) row.transmission = patch.transmission;
  if (patch.fuelType !== undefined) row.fuel_type = patch.fuelType;
  if (patch.engine !== undefined) row.engine = patch.engine;
  if (patch.exteriorColor !== undefined) row.exterior_color = patch.exteriorColor;
  if (patch.interiorColor !== undefined) row.interior_color = patch.interiorColor;
  if (patch.seats !== undefined) row.seats = patch.seats;
  if (patch.driveType !== undefined) row.drive_type = patch.driveType;
  if (patch.vin !== undefined) row.vin = patch.vin;
  if (patch.description !== undefined) row.description = patch.description;
  if (patch.features !== undefined) row.features = patch.features;
  if (patch.images !== undefined) row.images = patch.images;
  if (patch.cabinImages !== undefined) row.cabin_images = patch.cabinImages;
  if (patch.isFeatured !== undefined) row.is_featured = patch.isFeatured;
  if (patch.isNewArrival !== undefined) row.is_new_arrival = patch.isNewArrival;

  return row;
}

export async function updateVehicle(
  slug: string,
  patch: VehiclePatch
): Promise<CarSummary | null> {
  const supabase = getSupabaseAdminClient();
  const columnPatch = toVehicleRowPatch(patch);

  const { data, error } = await supabase
    .from("vehicles")
    .update(columnPatch)
    .eq("slug", slug)
    .select("*")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapCarSummary(data) : null;
}

export async function deleteVehicle(slug: string): Promise<boolean> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase.from("vehicles").delete().eq("slug", slug).select("id");
  if (error) throw new Error(error.message);
  return (data ?? []).length > 0;
}
