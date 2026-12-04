import { NextResponse } from "next/server";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdmin, notConfiguredResponse, serverError } from "@/lib/supabase/auth";
import { camelizeRow } from "@/lib/supabase/mappers";
import { cleanInt, cleanText, isValidEmail, isValidPhone, rateLimit } from "@/lib/validation";

export const dynamic = "force-dynamic";

const STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const { data, error } = await getAdminClient()
      .from("viewing_requests")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const viewings = (data ?? []).map(camelizeRow);
    return NextResponse.json({ success: true, count: viewings.length, viewings });
  } catch (err) {
    return serverError(err, "Failed to fetch viewing requests");
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return notConfiguredResponse();
  if (!rateLimit(request, "viewings", 5)) {
    return NextResponse.json({ success: false, error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  try {
    const body = await request.json();
    const fullName = cleanText(body.fullName, 120);
    const phone = cleanText(body.phone, 30);
    const email = cleanText(body.email, 160);
    const preferredDate = cleanText(body.preferredDate, 20);
    const preferredTime = cleanText(body.preferredTime, 20);

    if (!fullName || !phone || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { success: false, error: "Full name, phone number, preferred date, and preferred time are required." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ success: false, error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      return NextResponse.json({ success: false, error: "Invalid preferred date." }, { status: 400 });
    }

    const { data, error } = await getAdminClient()
      .from("viewing_requests")
      .insert({
        vehicle_id: cleanInt(body.vehicleId, { min: 1 }),
        vehicle_title: cleanText(body.vehicleTitle, 160) || "General Showroom Inspection",
        full_name: fullName,
        phone,
        email,
        preferred_date: preferredDate,
        preferred_time: preferredTime,
        message: cleanText(body.message, 1500),
        status: "Pending"
      })
      .select("*")
      .single();
    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Viewing request submitted. A showroom advisor will contact you to confirm availability.",
      request: camelizeRow(data)
    });
  } catch (err) {
    return serverError(err, "Failed to submit viewing appointment");
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;
  try {
    const body = await request.json();
    const id = cleanInt(body.id, { min: 1 });
    if (!id) return NextResponse.json({ success: false, error: "Viewing ID required" }, { status: 400 });

    const patch: Record<string, unknown> = {};
    if (STATUSES.includes(body.status)) patch.status = body.status;
    if (body.adminNotes !== undefined) patch.admin_notes = cleanText(body.adminNotes, 2000);
    if (!Object.keys(patch).length) {
      return NextResponse.json({ success: false, error: "Nothing to update" }, { status: 400 });
    }

    const { data, error } = await getAdminClient().from("viewing_requests").update(patch).eq("id", id).select("*").maybeSingle();
    if (error) throw error;
    if (!data) return NextResponse.json({ success: false, error: "Viewing not found" }, { status: 404 });
    return NextResponse.json({ success: true, viewing: camelizeRow(data) });
  } catch (err) {
    return serverError(err, "Failed to update viewing");
  }
}
