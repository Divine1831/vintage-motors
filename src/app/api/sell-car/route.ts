import { NextResponse } from "next/server";
import { db } from "@/db";
import { sellCarSubmissions } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const submissions = await db
      .select()
      .from(sellCarSubmissions)
      .orderBy(desc(sellCarSubmissions.createdAt));
    return NextResponse.json({ success: true, count: submissions.length, submissions });
  } catch (error) {
    console.error("Error fetching sell car submissions:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch submissions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      !body.fullName ||
      !body.phone ||
      !body.brand ||
      !body.model ||
      !body.year ||
      !body.expectedPrice
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Full name, phone, vehicle brand, model, year, and expected price are required."
        },
        { status: 400 }
      );
    }

    const created = await db
      .insert(sellCarSubmissions)
      .values({
        fullName: body.fullName.trim(),
        phone: body.phone.trim(),
        email: body.email ? body.email.trim() : null,
        brand: body.brand.trim(),
        model: body.model.trim(),
        year: parseInt(body.year, 10),
        mileage: parseInt(body.mileage, 10) || 0,
        transmission: body.transmission || "Automatic",
        fuelType: body.fuelType || "Petrol",
        condition: body.condition || "Foreign used",
        expectedPrice: parseInt(body.expectedPrice, 10),
        description: body.description ? body.description.trim() : null,
        photoUrls: Array.isArray(body.photoUrls) ? body.photoUrls : [],
        status: "Pending"
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Your vehicle details have been received. An inspection specialist from Vintage Luxury Motors will contact you to discuss physical evaluation.",
      submission: created[0]
    });
  } catch (error) {
    console.error("Error submitting vehicle for sale:", error);
    return NextResponse.json({ success: false, error: "Failed to submit vehicle" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, adminNotes } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: "Submission ID required" }, { status: 400 });
    }

    const updated = await db
      .update(sellCarSubmissions)
      .set({
        status: status || undefined,
        adminNotes: adminNotes || undefined
      })
      .where(eq(sellCarSubmissions.id, parseInt(id, 10)))
      .returning();

    return NextResponse.json({ success: true, submission: updated[0] });
  } catch (error) {
    console.error("Error updating sell car submission:", error);
    return NextResponse.json({ success: false, error: "Failed to update submission" }, { status: 500 });
  }
}
