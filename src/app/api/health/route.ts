import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return Response.json({
      ok: true,
      service: "vintage-luxury-motors",
      database: "unconfigured",
      message:
        "Supabase environment variables are not set. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SECRET_KEY."
    });
  }

  try {
    const { SUPABASE_URL } = await import("@/lib/supabase/config");
    const { getSupabaseAdminClient } = await import("@/lib/supabase/server");

    const supabase = getSupabaseAdminClient();
    const { error } = await supabase.from("vehicles").select("id", { count: "exact", head: true });

    const schemaReady = !error;

    return Response.json({
      ok: true,
      service: "vintage-luxury-motors",
      database: "supabase",
      project: SUPABASE_URL.replace(/^https?:\/\//, "").split(".")[0],
      schemaReady,
      schemaMessage: schemaReady
        ? undefined
        : "Supabase reachable but the showroom schema is not applied. Run the SQL in /supabase/migrations.",
      error: schemaReady ? undefined : error?.message
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        service: "vintage-luxury-motors",
        database: "supabase",
        error: error instanceof Error ? error.message : "Unknown Supabase error"
      },
      { status: 500 }
    );
  }
}
