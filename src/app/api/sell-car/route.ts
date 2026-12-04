import { NextResponse } from "next/server";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, notConfiguredResponse, serverError } from "@/lib/supabase/auth";
import { camelizeRow } from "@/lib/supabase/mappers";
import { cleanInt, cleanText, isHttpUrl, isValidEmail, isValidPhone, rateLimit } from "@/lib/validation";

export const dynamic = "force-dynamic";

const STATUSES = ["Pending", "In Review", "Inspected", "Purchased", "Declined"];

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const { data, error } = await getAdminClient()
      .from("sell_car_submissions")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const submissions = (data ?? []).map(camelizeRow);
    return NextResponse.json({ success: true, count: submissions.length, submissions });
  } catch (err) {
    return serverError(err, "Failed to fetch submissions");
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return notConfiguredResponse();
  if (!rateLimit(request, "sell-car", 3)) {
    return NextResponse.json({ success: false, error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  try {
    const b = await request.json();
    const fullName = cleanText(b.fullName, 120);
    const phone = cleanText(b.phone, 30);
    const email = cleanText(b.email, 160);
    const brand = cleanText(b.brand, 60);
    const model = cleanText(b.model, 80);
    const year = cleanInt(b.year, { min: 1950, max: new Date().getFullYear() + 1 });
    const expectedPrice = cleanInt(b.expectedPrice, { min: 1 });

    if (!fullName || !phone || !brand || !model || !year || !expectedPrice) {
      return NextResponse.json(
        { success: false, error: "Full name, phone, vehicle brand, model, year, and expected price are required." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ success: false, error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    const photoUrls = (Array.isArray(b.photoUrls) ? b.photoUrls : [])
      .filter((u: unknown): u is string => typeof u === "string" && isHttpUrl(u))
      .slice(0, 10);

    const { data, error } = await getAdminClient()
      .from("sell_car_submissions")
      .insert({
        full_name: fullName,
        phone,
        email,
        brand,
        model,
        year,
        mileage: cleanInt(b.mileage, { min: 0 }) ?? 0,
        transmission: cleanText(b.transmission, 30) || "Automatic",
        fuel_type: cleanText(b.fuelType, 30) || "Petrol",
        condition: cleanText(b.condition, 40) || "Foreign used",
        expected_price: expectedPrice,
        description: cleanText(b.description, 3000),
        photo_urls: photoUrls,
        status: "Pending"
      })
      .select("*")
      .single();
    if (error) throw error;

    return NextResponse.json({
      success: true,
      message:
        "Your vehicle details have been received. Submission does not guarantee acceptance; an inspection specialist will contact you.",
      submission: camelizeRow(data)
    });
  } catch (err) {
    return serverError(err, "Failed to submit vehicle");
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const b = await request.json();
    const id = cleanInt(b.id, { min: 1 });
    if (!id) return NextResponse.json({ success: false, error: "Submission ID required" }, { status: 400 });

    const patch: Record<string, unknown> = {};
    if (STATUSES.includes(b.status)) patch.status = b.status;
    if (b.adminNotes !== undefined) patch.admin_notes = cleanText(b.adminNotes, 2000);
    if (!Object.keys(patch).length) {
      return NextResponse.json({ success: false, error: "Nothing to update" }, { status: 400 });
    }

    const { data, error } = await getAdminClient().from("sell_car_submissions").update(patch).eq("id", id).select("*").maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ success: false, error: "Submission not found" }, { status: 404 });
    return NextResponse.json({ success: true, submission: camelizeRow(data) });
  } catch (err) {
    return serverError(err, "Failed to update submission");
  }
}
