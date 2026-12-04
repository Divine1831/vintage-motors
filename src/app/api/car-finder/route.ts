import { NextResponse } from "next/server";
import { db } from "@/db";
import { carFindRequests } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db
      .select()
      .from(carFindRequests)
      .orderBy(desc(carFindRequests.createdAt));
    return NextResponse.json({ success: true, count: list.length, requests: list });
  } catch (error) {
    console.error("Error fetching car find requests:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch car find requests" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.fullName || !body.phone || !body.desiredBrand || !body.desiredModel) {
      return NextResponse.json(
        {
          success: false,
          error: "Full name, phone number, desired brand, and desired model are required."
        },
        { status: 400 }
      );
    }

    const created = await db
      .insert(carFindRequests)
      .values({
        fullName: body.fullName.trim(),
        phone: body.phone.trim(),
        email: body.email ? body.email.trim() : null,
        desiredBrand: body.desiredBrand.trim(),
        desiredModel: body.desiredModel.trim(),
        yearPreference: body.yearPreference ? body.yearPreference.trim() : null,
        budget: body.budget ? body.budget.trim() : null,
        notes: body.notes ? body.notes.trim() : null,
        status: "New"
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Your vehicle sourcing request has been lodged. Our procurement team will scan trusted international and local channels.",
      request: created[0]
    });
  } catch (error) {
    console.error("Error saving car find request:", error);
    return NextResponse.json({ success: false, error: "Failed to save car find request" }, { status: 500 });
  }
}
