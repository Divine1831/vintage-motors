import "server-only";
import { getPublicServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { mapVehicle, type Vehicle, type VehicleRow } from "@/lib/supabase/mappers";
import { FALLBACK_INVENTORY } from "@/lib/fallback-inventory";

/** Built-in showroom inventory (mirrors supabase/seed.sql) used until Supabase is configured. */
const builtIn = (): Vehicle[] =>
  FALLBACK_INVENTORY.map(mapVehicle).sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id);

/** Public showroom reads (anon key + RLS). Returns [] / null when Supabase is not configured. */

export async function getAllVehicles(): Promise<Vehicle[]> {
  if (!isSupabaseConfigured()) return builtIn();
  const { data, error } = await getPublicServerClient()
    .from("vehicles")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getAllVehicles:", error.message);
    return [];
  }
  return (data as VehicleRow[]).map(mapVehicle);
}

export async function getVehicleBySlug(slug: string): Promise<Vehicle | null> {
  if (!isSupabaseConfigured()) return builtIn().find((v) => v.slug === slug) ?? null;
  const { data, error } = await getPublicServerClient()
    .from("vehicles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("getVehicleBySlug:", error.message);
    return null;
  }
  return data ? mapVehicle(data as VehicleRow) : null;
}

export async function getSimilarVehicles(v: Vehicle, limit = 3): Promise<Vehicle[]> {
  if (!isSupabaseConfigured()) {
    const others = builtIn().filter((x) => x.id !== v.id);
    const close = others.filter((x) => x.bodyType === v.bodyType || x.brand === v.brand);
    return [...close, ...others.filter((x) => !close.includes(x))].slice(0, limit);
  }
  const client = getPublicServerClient();
  const { data } = await client
    .from("vehicles")
    .select("*")
    .neq("id", v.id)
    .or(`body_type.eq.${v.bodyType.replace(/[,()]/g, "")},brand.eq.${v.brand.replace(/[,()]/g, "")}`)
    .limit(limit);
  let rows = (data as VehicleRow[] | null) ?? [];
  if (rows.length < limit) {
    const { data: more } = await client
      .from("vehicles")
      .select("*")
      .neq("id", v.id)
      .order("created_at", { ascending: false })
      .limit(limit + rows.length);
    const seen = new Set(rows.map((r) => r.id));
    rows = rows.concat(((more as VehicleRow[] | null) ?? []).filter((r) => !seen.has(r.id))).slice(0, limit);
  }
  return rows.map(mapVehicle);
}
