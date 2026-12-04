import { NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: Request,
  props: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await props.params;

    const car = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.slug, slug))
      .limit(1);

    if (!car || car.length === 0) {
      return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, vehicle: car[0] });
  } catch (error) {
    console.error("Error fetching vehicle:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch vehicle" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  props: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await props.params;
    const body = await request.json();

    const updated = await db
      .update(vehicles)
      .set({
        title: body.title,
        brand: body.brand,
        model: body.model,
        year: body.year ? parseInt(body.year, 10) : undefined,
        price: body.price ? parseInt(body.price, 10) : undefined,
        monthlyPayment: body.monthlyPayment ? parseInt(body.monthlyPayment, 10) : undefined,
        mileage: body.mileage !== undefined ? parseInt(body.mileage, 10) : undefined,
        condition: body.condition,
        availability: body.availability,
        bodyType: body.bodyType,
        transmission: body.transmission,
        fuelType: body.fuelType,
        engine: body.engine,
        exteriorColor: body.exteriorColor,
        interiorColor: body.interiorColor,
        seats: body.seats !== undefined ? parseInt(body.seats, 10) : undefined,
        driveType: body.driveType,
        vin: body.vin,
        description: body.description,
        features: body.features,
        images: body.images,
        cabinImages: body.cabinImages,
        isFeatured: body.isFeatured !== undefined ? Boolean(body.isFeatured) : undefined,
        isNewArrival: body.isNewArrival !== undefined ? Boolean(body.isNewArrival) : undefined,
        updatedAt: new Date()
      })
      .where(eq(vehicles.slug, slug))
      .returning();

    if (!updated || updated.length === 0) {
      return NextResponse.json({ success: false, error: "Vehicle not found to update" }, { status: 404 });
    }

    return NextResponse.json({ success: true, vehicle: updated[0] });
  } catch (error) {
    console.error("Error updating vehicle:", error);
    return NextResponse.json({ success: false, error: "Failed to update vehicle" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  props: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await props.params;

    const deleted = await db
      .delete(vehicles)
      .where(eq(vehicles.slug, slug))
      .returning();

    if (!deleted || deleted.length === 0) {
      return NextResponse.json({ success: false, error: "Vehicle not found to delete" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Vehicle deleted successfully" });
  } catch (error) {
    console.error("Error deleting vehicle:", error);
    return NextResponse.json({ success: false, error: "Failed to delete vehicle" }, { status: 500 });
  }
}
