import { NextResponse } from "next/server";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, notConfiguredResponse, serverError } from "@/lib/supabase/auth";
import { camelizeRow } from "@/lib/supabase/mappers";
import { cleanInt, cleanText, isValidEmail, isValidPhone, rateLimit } from "@/lib/validation";

export const dynamic = "force-dynamic";

const STATUSES = ["New", "Contacted", "Sourcing", "Found", "Closed"];

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const { data, error } = await getAdminClient()
      .from("car_find_requests")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const requests = (data ?? []).map(camelizeRow);
    return NextResponse.json({ success: true, count: requests.length, requests });
  } catch (err) {
    return serverError(err, "Failed to fetch car find requests");
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return notConfiguredResponse();
  if (!rateLimit(request, "car-finder", 4)) {
    return NextResponse.json({ success: false, error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  try {
    const b = await request.json();
    const fullName = cleanText(b.fullName, 120);
    const phone = cleanText(b.phone, 30);
    const email = cleanText(b.email, 160);
    const desiredBrand = cleanText(b.desiredBrand, 60);
    const desiredModel = cleanText(b.desiredModel, 80);

    if (!fullName || !phone || !desiredBrand || !desiredModel) {
      return NextResponse.json(
        { success: false, error: "Full name, phone number, desired brand, and desired model are required." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ success: false, error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    const { data, error } = await getAdminClient()
      .from("car_find_requests")
      .insert({
        full_name: fullName,
        phone,
        email,
        desired_brand: desiredBrand,
        desired_model: desiredModel,
        year_preference: cleanText(b.yearPreference, 40),
        budget: cleanText(b.budget, 60),
        notes: cleanText(b.notes, 2000),
        status: "New"
      })
      .select("*")
      .single();
    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Your vehicle sourcing request has been received. Our team will be in touch.",
      request: camelizeRow(data)
    });
  } catch (err) {
    return serverError(err, "Failed to save car find request");
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const b = await request.json();
    const id = cleanInt(b.id, { min: 1 });
    if (!id || !STATUSES.includes(b.status)) {
      return NextResponse.json({ success: false, error: "Valid ID and status required" }, { status: 400 });
    }
    const { data, error } = await getAdminClient()
      .from("car_find_requests")
      .update({ status: b.status })
      .eq("id", id)
      .select("*")
      .maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ success: false, error: "Request not found" }, { status: 404 });
    return NextResponse.json({ success: true, request: camelizeRow(data) });
  } catch (err) {
    return serverError(err, "Failed to update request");
  }
}
