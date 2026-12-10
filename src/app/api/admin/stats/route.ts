import { ensureSupabaseConfigured, jsonError, requireAdmin } from "@/lib/api/http";
import { getDashboardStats } from "@/lib/data/requests";

export const dynamic = "force-dynamic";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const stats = await getDashboardStats();
    return Response.json({ success: true, stats });
  } catch (error) {
    console.error("GET /api/admin/stats failed:", error);
    return jsonError("Failed to fetch dealership statistics.", 500);
  }
}
