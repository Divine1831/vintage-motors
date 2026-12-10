import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeText, toInt } from "@/lib/api/http";
import { listVehicles, createVehicle } from "@/lib/data/vehicles";
import { getCurrentAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

const VALID_CONDITIONS = ["Foreign used", "Brand new", "Locally used"];
const VALID_AVAILABILITY = ["In stock", "Reserved", "Sold"];
const VALID_BODY_TYPES = ["SUV", "Sedan", "Coupe", "Sports car", "Crossover", "Pickup truck", "Hatchback"];

export async function GET(request: Request) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const { searchParams } = new URL(request.url);

    const admin = await getCurrentAdmin();
    const includeUnpublished = searchParams.get("includeUnpublished") === "true" && Boolean(admin);
    const vehicles = await listVehicles({
      includeUnpublished,
      brand: searchParams.get("brand"),
      bodyType: searchParams.get("bodyType"),
      condition: searchParams.get("condition"),
      fuelType: searchParams.get("fuelType"),
      transmission: searchParams.get("transmission"),
      minPrice: toInt(searchParams.get("minPrice")),
      maxPrice: toInt(searchParams.get("maxPrice")),
      search: searchParams.get("q"),
      featured: searchParams.get("featured") === "true",
      newArrivals: searchParams.get("newArrivals") === "true",
      sort: searchParams.get("sort") ?? "newest"
    });

    return jsonOk({ count: vehicles.length, vehicles });
  } catch (error) {
    console.error("GET /api/vehicles failed:", error);
    return jsonError("Failed to fetch vehicles.", 500);
  }
}

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();

    const brand = sanitizeText(body.brand, 60);
    const model = sanitizeText(body.model, 80);
    const year = toInt(body.year);
    const price = toInt(body.price);

    if (!brand || !model || !year || !price) {
      return jsonError("Brand, model, manufacturing year and price are required.", 400);
    }
    if (year < 1950 || year > new Date().getFullYear() + 1) {
      return jsonError("Manufacturing year is outside the accepted range.", 400);
    }
    if (price <= 0) {
      return jsonError("Price must be a positive amount.", 400);
    }

    const bodyType = sanitizeText(body.bodyType, 40) || "Sedan";
    if (!VALID_BODY_TYPES.includes(bodyType)) {
      return jsonError(`Body type must be one of: ${VALID_BODY_TYPES.join(", ")}.`, 400);
    }

    const condition = sanitizeText(body.condition, 40) || "Foreign used";
    if (!VALID_CONDITIONS.includes(condition)) {
      return jsonError(`Condition must be one of: ${VALID_CONDITIONS.join(", ")}.`, 400);
    }

    const availability = sanitizeText(body.availability, 40) || "In stock";
    if (!VALID_AVAILABILITY.includes(availability)) {
      return jsonError(`Availability must be one of: ${VALID_AVAILABILITY.join(", ")}.`, 400);
    }

    const imageList = Array.isArray(body.images)
      ? body.images
          .map((url: unknown) => sanitizeText(url, 600))
          .filter((url: string) => /^https?:\/\//i.test(url))
          .slice(0, 12)
      : [];

    const featureList = Array.isArray(body.features)
      ? body.features.map((f: unknown) => sanitizeText(f, 120)).filter(Boolean).slice(0, 40)
      : [];

    const vehicle = await createVehicle({
      title: sanitizeText(body.title, 120) || `${brand} ${model}`,
      brand,
      model,
      year,
      price,
      mileage: toInt(body.mileage) ?? 0,
      monthlyPayment: toInt(body.monthlyPayment),
      condition,
      availability,
      bodyType,
      category: sanitizeText(body.category, 60) || bodyType,
      transmission: sanitizeText(body.transmission, 30) || "Automatic",
      fuelType: sanitizeText(body.fuelType, 30) || "Petrol",
      engine: sanitizeText(body.engine, 80) || "3.0L V6",
      exteriorColor: sanitizeText(body.exteriorColor, 60) || "Obsidian Black",
      interiorColor: sanitizeText(body.interiorColor, 80) || "Black Nappa Leather",
      seats: toInt(body.seats) ?? 5,
      driveType: sanitizeText(body.driveType, 80) || "AWD",
      vin: sanitizeText(body.vin, 40) || undefined,
      description: sanitizeText(body.description, 4000),
      features: featureList,
      images: imageList,
      isFeatured: Boolean(body.isFeatured),
      isNewArrival: Boolean(body.isNewArrival)
    });

    return jsonOk({ vehicle }, 201);
  } catch (error) {
    console.error("POST /api/vehicles failed:", error);
    return jsonError("Failed to create vehicle.", 500);
  }
}
