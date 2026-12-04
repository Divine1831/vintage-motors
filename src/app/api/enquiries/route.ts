import { NextResponse } from "next/server";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, notConfiguredResponse, serverError } from "@/lib/supabase/auth";
import { camelizeRow } from "@/lib/supabase/mappers";
import { cleanInt, cleanText, isValidEmail, isValidPhone, rateLimit } from "@/lib/validation";

export const dynamic = "force-dynamic";

const STATUSES = ["New", "Replied", "Resolved"];

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const { data, error } = await getAdminClient()
      .from("general_enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const enquiries = (data ?? []).map(camelizeRow);
    return NextResponse.json({ success: true, count: enquiries.length, enquiries });
  } catch (err) {
    return serverError(err, "Failed to fetch enquiries");
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return notConfiguredResponse();
  if (!rateLimit(request, "enquiries", 5)) {
    return NextResponse.json({ success: false, error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  try {
    const b = await request.json();
    const fullName = cleanText(b.fullName, 120);
    const phone = cleanText(b.phone, 30);
    const email = cleanText(b.email, 160);
    const message = cleanText(b.message, 3000);

    if (!fullName || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "Full name, phone number, and message are required." },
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
      .from("general_enquiries")
      .insert({
        vehicle_id: cleanInt(b.vehicleId, { min: 1 }),
        vehicle_title: cleanText(b.vehicleTitle, 160),
        full_name: fullName,
        phone,
        email,
        subject: cleanText(b.subject, 120) || "General Showroom Enquiry",
        message,
        status: "New"
      })
      .select("*")
      .single();
    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out. A Vintage Luxury Motors advisor will contact you.",
      enquiry: camelizeRow(data)
    });
  } catch (err) {
    return serverError(err, "Failed to submit enquiry");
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
      .from("general_enquiries")
      .update({ status: b.status })
      .eq("id", id)
      .select("*")
      .maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ success: false, error: "Enquiry not found" }, { status: 404 });
    return NextResponse.json({ success: true, enquiry: camelizeRow(data) });
  } catch (err) {
    return serverError(err, "Failed to update enquiry");
  }
}
