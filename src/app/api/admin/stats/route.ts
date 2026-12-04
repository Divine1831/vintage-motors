import { NextResponse } from "next/server";
import { db } from "@/db";
import { vehicles, viewingRequests, sellCarSubmissions, carFindRequests, generalEnquiries } from "@/db/schema";
import { sql, eq } from "drizzle-orm";

export async function GET() {
  try {
    const totalCarsResult = await db.execute(sql`SELECT count(*) FROM vehicles`);
    const inStockResult = await db.execute(sql`SELECT count(*) FROM vehicles WHERE availability = 'In stock'`);
    const reservedResult = await db.execute(sql`SELECT count(*) FROM vehicles WHERE availability = 'Reserved'`);
    const soldResult = await db.execute(sql`SELECT count(*) FROM vehicles WHERE availability = 'Sold'`);

    const viewingsResult = await db.execute(sql`SELECT count(*) FROM viewing_requests`);
    const pendingViewingsResult = await db.execute(sql`SELECT count(*) FROM viewing_requests WHERE status = 'Pending'`);

    const sellSubmissionsResult = await db.execute(sql`SELECT count(*) FROM sell_car_submissions`);
    const carFinderResult = await db.execute(sql`SELECT count(*) FROM car_find_requests`);
    const enquiriesResult = await db.execute(sql`SELECT count(*) FROM general_enquiries`);

    return NextResponse.json({
      success: true,
      stats: {
        totalVehicles: Number(totalCarsResult.rows[0]?.count || 0),
        inStock: Number(inStockResult.rows[0]?.count || 0),
        reserved: Number(reservedResult.rows[0]?.count || 0),
        sold: Number(soldResult.rows[0]?.count || 0),
        totalViewings: Number(viewingsResult.rows[0]?.count || 0),
        pendingViewings: Number(pendingViewingsResult.rows[0]?.count || 0),
        sellSubmissions: Number(sellSubmissionsResult.rows[0]?.count || 0),
        carFindRequests: Number(carFinderResult.rows[0]?.count || 0),
        enquiries: Number(enquiriesResult.rows[0]?.count || 0)
      }
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 });
  }
}
