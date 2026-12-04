import { getPublicServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Liveness check. The app process is healthy even if Supabase isn't configured yet;
 * database connectivity is reported separately in the `database` field.
 */
export async function GET() {
  if (!isSupabaseConfigured()) {
    return Response.json({ ok: true, database: "not_configured" });
  }
  try {
    const { error } = await getPublicServerClient().from("vehicles").select("id", { head: true, count: "exact" }).limit(1);
    return Response.json({ ok: true, database: error ? "error" : "connected" });
  } catch {
    return Response.json({ ok: true, database: "error" });
  }
}
