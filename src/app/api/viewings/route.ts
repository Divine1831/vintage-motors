import { NextResponse } from "next/server";
import { db } from "@/db";
import { viewingRequests } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db
      .select()
      .from(viewingRequests)
      .orderBy(desc(viewingRequests.createdAt));
    return NextResponse.json({ success: true, count: list.length, viewings: list });
  } catch (error) {
    console.error("Error fetching viewings:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch viewing requests" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.fullName || !body.phone || !body.preferredDate || !body.preferredTime) {
      return NextResponse.json(
        { success: false, error: "Full name, phone number, preferred date, and preferred time are required." },
        { status: 400 }
      );
    }

    const newRequest = await db
      .insert(viewingRequests)
      .values({
        vehicleId: body.vehicleId ? parseInt(body.vehicleId, 10) : null,
        vehicleTitle: body.vehicleTitle || "General Showroom Inspection",
        fullName: body.fullName.trim(),
        phone: body.phone.trim(),
        email: body.email ? body.email.trim() : null,
        preferredDate: body.preferredDate,
        preferredTime: body.preferredTime,
        message: body.message ? body.message.trim() : null,
        status: "Pending"
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Viewing request submitted successfully. A showroom advisor will confirm with you shortly.",
      request: newRequest[0]
    });
  } catch (error) {
    console.error("Error submitting viewing:", error);
    return NextResponse.json({ success: false, error: "Failed to submit viewing appointment" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, adminNotes } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Viewing ID required" }, { status: 400 });
    }

    const updated = await db
      .update(viewingRequests)
      .set({
        status: status || undefined,
        adminNotes: adminNotes || undefined
      })
      .where(eq(viewingRequests.id, parseInt(id, 10)))
      .returning();

    return NextResponse.json({ success: true, viewing: updated[0] });
  } catch (error) {
    console.error("Error updating viewing:", error);
    return NextResponse.json({ success: false, error: "Failed to update viewing" }, { status: 500 });
  }
}
