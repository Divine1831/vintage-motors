import { NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles } from "@/db/schema";
import { and, eq, gte, lte, ilike, or, desc, asc } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get("brand");
    const bodyType = searchParams.get("bodyType");
    const condition = searchParams.get("condition");
    const fuelType = searchParams.get("fuelType");
    const transmission = searchParams.get("transmission");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";
    const q = searchParams.get("q");
    const featuredOnly = searchParams.get("featured") === "true";
    const newArrivalsOnly = searchParams.get("newArrivals") === "true";

    const conditions = [];

    if (brand && brand !== "all") {
      conditions.push(ilike(vehicles.brand, brand));
    }

    if (bodyType && bodyType !== "all") {
      conditions.push(ilike(vehicles.bodyType, `%${bodyType}%`));
    }

    if (condition && condition !== "all") {
      conditions.push(ilike(vehicles.condition, condition));
    }

    if (fuelType && fuelType !== "all") {
      conditions.push(ilike(vehicles.fuelType, fuelType));
    }

    if (transmission && transmission !== "all") {
      conditions.push(ilike(vehicles.transmission, transmission));
    }

    if (minPrice) {
      const minVal = parseInt(minPrice, 10);
      if (!isNaN(minVal)) conditions.push(gte(vehicles.price, minVal));
    }

    if (maxPrice) {
      const maxVal = parseInt(maxPrice, 10);
      if (!isNaN(maxVal)) conditions.push(lte(vehicles.price, maxVal));
    }

    if (featuredOnly) {
      conditions.push(eq(vehicles.isFeatured, true));
    }

    if (newArrivalsOnly) {
      conditions.push(eq(vehicles.isNewArrival, true));
    }

    if (q) {
      const searchWord = `%${q}%`;
      conditions.push(
        or(
          ilike(vehicles.title, searchWord),
          ilike(vehicles.brand, searchWord),
          ilike(vehicles.model, searchWord),
          ilike(vehicles.description, searchWord),
          ilike(vehicles.engine, searchWord),
          ilike(vehicles.exteriorColor, searchWord)
        )
      );
    }

    // Determine sort
    let orderByClause;
    switch (sort) {
      case "price-asc":
        orderByClause = asc(vehicles.price);
        break;
      case "price-desc":
        orderByClause = desc(vehicles.price);
        break;
      case "year-desc":
        orderByClause = desc(vehicles.year);
        break;
      case "mileage-asc":
        orderByClause = asc(vehicles.mileage);
        break;
      case "oldest":
        orderByClause = asc(vehicles.createdAt);
        break;
      case "newest":
      default:
        orderByClause = desc(vehicles.createdAt);
        break;
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const data = await db
      .select()
      .from(vehicles)
      .where(whereClause)
      .orderBy(orderByClause);

    return NextResponse.json({ success: true, count: data.length, vehicles: data });
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch vehicles" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title || !body.brand || !body.model || !body.year || !body.price) {
      return NextResponse.json(
        { success: false, error: "Missing required vehicle fields (title, brand, model, year, price)" },
        { status: 400 }
      );
    }

    const slug =
      body.slug ||
      `${body.brand}-${body.model}-${body.year}-${Date.now()}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    const newVehicle = await db
      .insert(vehicles)
      .values({
        slug,
        title: body.title,
        brand: body.brand,
        model: body.model,
        year: parseInt(body.year, 10),
        price: parseInt(body.price, 10),
        monthlyPayment: body.monthlyPayment ? parseInt(body.monthlyPayment, 10) : Math.round(parseInt(body.price, 10) / 24),
        mileage: parseInt(body.mileage, 10) || 0,
        condition: body.condition || "Foreign used",
        availability: body.availability || "In stock",
        bodyType: body.bodyType || "Sedan",
        transmission: body.transmission || "Automatic",
        fuelType: body.fuelType || "Petrol",
        engine: body.engine || "3.0L V6",
        exteriorColor: body.exteriorColor || "Obsidian Black",
        interiorColor: body.interiorColor || "Black Nappa Leather",
        seats: parseInt(body.seats, 10) || 5,
        driveType: body.driveType || "AWD",
        vin: body.vin || "",
        description: body.description || `${body.year} ${body.brand} ${body.model} in excellent condition.`,
        features: Array.isArray(body.features) ? body.features : [],
        images: Array.isArray(body.images) && body.images.length > 0 ? body.images : [
          "https://images.pexels.com/photos/6131009/pexels-photo-6131009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
        ],
        cabinImages: Array.isArray(body.cabinImages) ? body.cabinImages : [],
        isFeatured: Boolean(body.isFeatured),
        isNewArrival: Boolean(body.isNewArrival)
      })
      .returning();

    return NextResponse.json({ success: true, vehicle: newVehicle[0] }, { status: 201 });
  } catch (error) {
    console.error("Error creating vehicle:", error);
    return NextResponse.json({ success: false, error: "Failed to create vehicle" }, { status: 500 });
  }
}
