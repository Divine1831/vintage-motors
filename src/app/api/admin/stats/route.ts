import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/supabase/server";
import { requireAdmin, serverError } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) return auth.error;

  try {
    const sb = getAdminClient();
    const count = async (table: string, filter?: [string, string]) => {
      let q = sb.from(table).select("id", { count: "exact", head: true });
      if (filter) q = q.eq(filter[0], filter[1]);
      const { count: c, error } = await q;
      if (error) throw error;
      return c ?? 0;
    };

    const [totalVehicles, inStock, reserved, sold, totalViewings, pendingViewings, sellSubmissions, carFindRequests, enquiries] =
      await Promise.all([
        count("vehicles"),
        count("vehicles", ["availability", "In stock"]),
        count("vehicles", ["availability", "Reserved"]),
        count("vehicles", ["availability", "Sold"]),
        count("viewing_requests"),
        count("viewing_requests", ["status", "Pending"]),
        count("sell_car_submissions"),
        count("car_find_requests"),
        count("general_enquiries")
      ]);

    return NextResponse.json({
      success: true,
      stats: { totalVehicles, inStock, reserved, sold, totalViewings, pendingViewings, sellSubmissions, carFindRequests, enquiries }
    });
  } catch (err) {
    return serverError(err, "Failed to fetch stats");
  }
}
