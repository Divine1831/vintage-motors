import { NextResponse } from "next/server";
import { getAdminClient, getPublicServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, notConfiguredResponse, serverError } from "@/lib/supabase/auth";
import { mapVehicle, type VehicleRow } from "@/lib/supabase/mappers";
import { cleanInt, cleanText, isHttpUrl } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, ctx: Ctx) {
  if (!isSupabaseConfigured()) return notConfiguredResponse();
  try {
    const { slug } = await ctx.params;
    const { data, error } = await getPublicServerClient().from("vehicles").select("*").eq("slug", slug).maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 });
    return NextResponse.json({ success: true, vehicle: mapVehicle(data as VehicleRow) });
  } catch (err) {
    return serverError(err, "Failed to fetch vehicle");
  }
}

export async function PUT(request: Request, ctx: Ctx) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const { slug } = await ctx.params;
    const b = await request.json();
    const patch: Record<string, unknown> = {};

    const text = (key: string, col: string, max = 120) => {
      if (b[key] !== undefined) {
        const v = cleanText(b[key], max);
        if (v) patch[col] = v;
      }
    };
    const int = (key: string, col: string, opts?: { min?: number; max?: number }) => {
      if (b[key] !== undefined) {
        const v = cleanInt(b[key], opts);
        if (v !== null) patch[col] = v;
      }
    };

    text("title", "title");
    text("brand", "brand", 60);
    text("model", "model", 80);
    int("year", "year", { min: 1950, max: 2100 });
    int("price", "price", { min: 1 });
    int("monthlyPayment", "monthly_payment", { min: 0 });
    int("mileage", "mileage", { min: 0 });
    text("condition", "condition", 40);
    text("bodyType", "body_type", 40);
    text("transmission", "transmission", 30);
    text("fuelType", "fuel_type", 30);
    text("engine", "engine", 80);
    text("exteriorColor", "exterior_color", 60);
    text("interiorColor", "interior_color", 80);
    int("seats", "seats", { min: 1, max: 20 });
    text("driveType", "drive_type", 80);
    text("vin", "vin", 30);
    text("description", "description", 4000);
    if (b.availability !== undefined && ["In stock", "Reserved", "Sold"].includes(b.availability)) {
      patch.availability = b.availability;
    }
    if (Array.isArray(b.images)) {
      patch.images = b.images.filter((u: unknown) => typeof u === "string" && isHttpUrl(u)).slice(0, 20);
    }
    if (Array.isArray(b.features)) {
      patch.features = b.features.map((f: unknown) => cleanText(f, 120)).filter(Boolean).slice(0, 40);
    }
    if (b.isFeatured !== undefined) patch.is_featured = Boolean(b.isFeatured);
    if (b.isNewArrival !== undefined) patch.is_new_arrival = Boolean(b.isNewArrival);

    if (Object.keys(patch).length === 0) {
      return NextResponse.json({ success: false, error: "No valid fields to update" }, { status: 400 });
    }

    const { data, error } = await getAdminClient().from("vehicles").update(patch).eq("slug", slug).select("*").maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ success: false, error: "Vehicle not found to update" }, { status: 404 });

    return NextResponse.json({ success: true, vehicle: mapVehicle(data as VehicleRow) });
  } catch (err) {
    return serverError(err, "Failed to update vehicle");
  }
}

export async function DELETE(request: Request, ctx: Ctx) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const { slug } = await ctx.params;
    const { data, error } = await getAdminClient().from("vehicles").delete().eq("slug", slug).select("id");
    if (error) throw error;
    if (!data || data.length === 0) {
      return NextResponse.json({ success: false, error: "Vehicle not found to delete" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Vehicle deleted successfully" });
  } catch (err) {
    return serverError(err, "Failed to delete vehicle");
  }
}
