import { NextResponse } from "next/server";
import { db } from "@/db";
import { generalEnquiries } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db
      .select()
      .from(generalEnquiries)
      .orderBy(desc(generalEnquiries.createdAt));
    return NextResponse.json({ success: true, count: list.length, enquiries: list });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch enquiries" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.fullName || !body.phone || !body.message) {
      return NextResponse.json(
        { success: false, error: "Full name, phone number, and message are required." },
        { status: 400 }
      );
    }

    const created = await db
      .insert(generalEnquiries)
      .values({
        vehicleId: body.vehicleId ? parseInt(body.vehicleId, 10) : null,
        vehicleTitle: body.vehicleTitle || null,
        fullName: body.fullName.trim(),
        phone: body.phone.trim(),
        email: body.email ? body.email.trim() : null,
        subject: body.subject ? body.subject.trim() : "General Showroom Enquiry",
        message: body.message.trim(),
        status: "New"
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out. A Vintage Luxury Motors relationship manager will contact you promptly.",
      enquiry: created[0]
    });
  } catch (error) {
    console.error("Error creating enquiry:", error);
    return NextResponse.json({ success: false, error: "Failed to submit enquiry" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Enquiry ID required" }, { status: 400 });
    }

    const updated = await db
      .update(generalEnquiries)
      .set({ status: status || undefined })
      .where(eq(generalEnquiries.id, parseInt(id, 10)))
      .returning();

    return NextResponse.json({ success: true, enquiry: updated[0] });
  } catch (error) {
    console.error("Error updating enquiry:", error);
    return NextResponse.json({ success: false, error: "Failed to update enquiry" }, { status: 500 });
  }
}
