import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeText, toInt } from "@/lib/api/http";
import { getVehicleBySlug, updateVehicle, deleteVehicle, type VehiclePatch } from "@/lib/data/vehicles";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  props: { params: Promise<{ slug: string }> }
) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const { slug } = await props.params;
    const vehicle = await getVehicleBySlug(slug);

    if (!vehicle) {
      return jsonError("Vehicle not found.", 404);
    }

    return jsonOk({ vehicle });
  } catch (error) {
    console.error("GET /api/vehicles/[slug] failed:", error);
    return jsonError("Failed to fetch vehicle.", 500);
  }
}

export async function PUT(
  request: Request,
  props: { params: Promise<{ slug: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const { slug } = await props.params;
    const body = await request.json();

    const patch: VehiclePatch = {};

    if (body.title !== undefined) patch.title = sanitizeText(body.title, 120);
    if (body.brand !== undefined) patch.brand = sanitizeText(body.brand, 60);
    if (body.model !== undefined) patch.model = sanitizeText(body.model, 80);
    if (body.year !== undefined) {
      const year = toInt(body.year);
      if (!year || year < 1950 || year > new Date().getFullYear() + 1) {
        return jsonError("Manufacturing year is outside the accepted range.", 400);
      }
      patch.year = year;
    }
    if (body.price !== undefined) {
      const price = toInt(body.price);
      if (!price || price <= 0) return jsonError("Price must be a positive amount.", 400);
      patch.price = price;
    }
    if (body.monthlyPayment !== undefined) patch.monthlyPayment = toInt(body.monthlyPayment);
    if (body.mileage !== undefined) patch.mileage = toInt(body.mileage) ?? 0;
    if (body.condition !== undefined) patch.condition = sanitizeText(body.condition, 40);
    if (body.availability !== undefined) patch.availability = sanitizeText(body.availability, 40);
    if (body.bodyType !== undefined) patch.bodyType = sanitizeText(body.bodyType, 40);
    if (body.transmission !== undefined) patch.transmission = sanitizeText(body.transmission, 30);
    if (body.fuelType !== undefined) patch.fuelType = sanitizeText(body.fuelType, 30);
    if (body.engine !== undefined) patch.engine = sanitizeText(body.engine, 80);
    if (body.exteriorColor !== undefined) patch.exteriorColor = sanitizeText(body.exteriorColor, 60);
    if (body.interiorColor !== undefined) patch.interiorColor = sanitizeText(body.interiorColor, 80);
    if (body.seats !== undefined) patch.seats = toInt(body.seats) ?? 5;
    if (body.driveType !== undefined) patch.driveType = sanitizeText(body.driveType, 80);
    if (body.vin !== undefined) patch.vin = sanitizeText(body.vin, 40) || null;
    if (body.description !== undefined) patch.description = sanitizeText(body.description, 4000);
    if (Array.isArray(body.features)) {
      patch.features = body.features.map((f: unknown) => sanitizeText(f, 120)).filter(Boolean).slice(0, 40);
    }
    if (Array.isArray(body.images)) {
      patch.images = body.images
        .map((url: unknown) => sanitizeText(url, 600))
        .filter((url: string) => /^https?:\/\//i.test(url))
        .slice(0, 12);
    }
    if (body.isFeatured !== undefined) patch.isFeatured = Boolean(body.isFeatured);
    if (body.isNewArrival !== undefined) patch.isNewArrival = Boolean(body.isNewArrival);

    if (Object.keys(patch).length === 1 && "updated_at" in patch) {
      return jsonError("No valid fields supplied for update.", 400);
    }

    const vehicle = await updateVehicle(slug, patch);
    if (!vehicle) {
      return jsonError("Vehicle not found.", 404);
    }

    return jsonOk({ vehicle });
  } catch (error) {
    console.error("PUT /api/vehicles/[slug] failed:", error);
    return jsonError("Failed to update vehicle.", 500);
  }
}

export async function DELETE(
  request: Request,
  props: { params: Promise<{ slug: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const { slug } = await props.params;
    const deleted = await deleteVehicle(slug);

    if (!deleted) {
      return jsonError("Vehicle not found.", 404);
    }

    return jsonOk({ message: "Vehicle removed from the showroom inventory." });
  } catch (error) {
    console.error("DELETE /api/vehicles/[slug] failed:", error);
    return jsonError("Failed to delete vehicle.", 500);
  }
}
