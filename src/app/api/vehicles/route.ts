import { NextResponse } from "next/server";
import { getAdminClient, getPublicServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, notConfiguredResponse, serverError } from "@/lib/supabase/auth";
import { mapVehicle, type VehicleRow } from "@/lib/supabase/mappers";
import { cleanInt, cleanText, isHttpUrl } from "@/lib/validation";

export const dynamic = "force-dynamic";

const SORTS: Record<string, { column: string; ascending: boolean }> = {
  newest: { column: "created_at", ascending: false },
  oldest: { column: "created_at", ascending: true },
  "price-asc": { column: "price", ascending: true },
  "price-desc": { column: "price", ascending: false },
  "year-desc": { column: "year", ascending: false },
  "mileage-asc": { column: "mileage", ascending: true },
  updated: { column: "updated_at", ascending: false }
};

// Strip characters that have meaning in PostgREST filter syntax.
const safeFilter = (s: string) => s.replace(/[,()*%\\]/g, " ").trim().slice(0, 80);

export async function GET(request: Request) {
  if (!isSupabaseConfigured()) return notConfiguredResponse();
  try {
    const p = new URL(request.url).searchParams;
    let query = getPublicServerClient().from("vehicles").select("*");

    const brand = p.get("brand");
    const bodyType = p.get("bodyType");
    const condition = p.get("condition");
    const fuelType = p.get("fuelType");
    const transmission = p.get("transmission");
    const availability = p.get("availability");
    if (brand && brand !== "all") query = query.ilike("brand", safeFilter(brand));
    if (bodyType && bodyType !== "all") query = query.ilike("body_type", `%${safeFilter(bodyType)}%`);
    if (condition && condition !== "all") query = query.ilike("condition", safeFilter(condition));
    if (fuelType && fuelType !== "all") query = query.ilike("fuel_type", safeFilter(fuelType));
    if (transmission && transmission !== "all") query = query.ilike("transmission", safeFilter(transmission));
    if (availability && availability !== "all") query = query.eq("availability", safeFilter(availability));

    const minPrice = cleanInt(p.get("minPrice"));
    const maxPrice = cleanInt(p.get("maxPrice"));
    const minYear = cleanInt(p.get("minYear"));
    const maxMileage = cleanInt(p.get("maxMileage"));
    if (minPrice !== null) query = query.gte("price", minPrice);
    if (maxPrice !== null) query = query.lte("price", maxPrice);
    if (minYear !== null) query = query.gte("year", minYear);
    if (maxMileage !== null) query = query.lte("mileage", maxMileage);
    if (p.get("featured") === "true") query = query.eq("is_featured", true);
    if (p.get("newArrivals") === "true") query = query.eq("is_new_arrival", true);

    const q = safeFilter(p.get("q") || "");
    if (q) {
      const w = `%${q}%`;
      query = query.or(
        `title.ilike.${w},brand.ilike.${w},model.ilike.${w},description.ilike.${w},engine.ilike.${w},exterior_color.ilike.${w}`
      );
    }

    const sort = SORTS[p.get("sort") || "newest"] ?? SORTS.newest;
    const { data, error } = await query.order(sort.column, { ascending: sort.ascending });
    if (error) throw error;

    const vehicles = (data as VehicleRow[]).map(mapVehicle);
    return NextResponse.json({ success: true, count: vehicles.length, vehicles });
  } catch (err) {
    return serverError(err, "Failed to fetch vehicles");
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const brand = cleanText(body.brand, 60);
    const model = cleanText(body.model, 80);
    const year = cleanInt(body.year, { min: 1950, max: 2100 });
    const price = cleanInt(body.price, { min: 1 });

    if (!brand || !model || !year || !price) {
      return NextResponse.json(
        { success: false, error: "Brand, model, year and a valid price are required." },
        { status: 400 }
      );
    }

    const title = cleanText(body.title, 120) || `${brand} ${model}`;
    const slug = `${brand}-${model}-${year}-${Date.now().toString(36)}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const images = (Array.isArray(body.images) ? body.images : [])
      .filter((u: unknown): u is string => typeof u === "string" && isHttpUrl(u))
      .slice(0, 20);
    const features = (Array.isArray(body.features) ? body.features : [])
      .map((f: unknown) => cleanText(f, 120))
      .filter(Boolean)
      .slice(0, 40);

    const { data, error } = await getAdminClient()
      .from("vehicles")
      .insert({
        slug,
        title,
        brand,
        model,
        year,
        price,
        monthly_payment: cleanInt(body.monthlyPayment, { min: 0 }),
        mileage: cleanInt(body.mileage, { min: 0 }) ?? 0,
        condition: cleanText(body.condition, 40) || "Foreign used",
        availability: ["In stock", "Reserved", "Sold"].includes(body.availability) ? body.availability : "In stock",
        body_type: cleanText(body.bodyType, 40) || "Sedan",
        transmission: cleanText(body.transmission, 30) || "Automatic",
        fuel_type: cleanText(body.fuelType, 30) || "Petrol",
        engine: cleanText(body.engine, 80) || "Not specified",
        exterior_color: cleanText(body.exteriorColor, 60) || "Not specified",
        interior_color: cleanText(body.interiorColor, 80) || "Not specified",
        seats: cleanInt(body.seats, { min: 1, max: 20 }) ?? 5,
        drive_type: cleanText(body.driveType, 80) || "Not specified",
        vin: cleanText(body.vin, 30),
        description: cleanText(body.description, 4000) || `${year} ${brand} ${model}.`,
        features,
        images,
        cabin_images: [],
        is_featured: Boolean(body.isFeatured),
        is_new_arrival: Boolean(body.isNewArrival)
      })
      .select("*")
      .single();
    if (error) throw error;

    return NextResponse.json({ success: true, vehicle: mapVehicle(data as VehicleRow) }, { status: 201 });
  } catch (err) {
    return serverError(err, "Failed to create vehicle");
  }
}
