import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeText } from "@/lib/api/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

type BrandUpdate = {
  name?: string;
  slug?: string;
  origin?: string | null;
  description?: string;
  logo_url?: string | null;
  banner_url?: string | null;
  is_active?: boolean;
  display_order?: number;
};

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function GET() {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;
  try {
    const supabase = getSupabaseAdminClient();
    let query = supabase.from("brands").select("*");
    if (!(await getCurrentAdmin())) query = query.eq("is_active", true);
    const { data, error } = await query.order("display_order").order("name");
    if (error) throw error;
    return jsonOk({ brands: data ?? [] });
  } catch (error) {
    console.error("GET /api/brands failed:", error);
    return jsonError("Unable to load brands. Apply the latest Supabase migrations.", 500);
  }
}

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;
  try {
    const body = await request.json();
    const name = sanitizeText(body.name, 80);
    if (!name) return jsonError("Brand name is required.", 400);
    const slug = slugify(sanitizeText(body.slug, 100) || name);
    if (!slug) return jsonError("A valid brand slug is required.", 400);
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.from("brands").insert({
      name, slug,
      origin: sanitizeText(body.origin, 80) || null,
      description: sanitizeText(body.description, 1000),
      logo_url: sanitizeText(body.logo_url, 1000) || null,
      banner_url: sanitizeText(body.banner_url, 1000) || null,
      is_active: body.is_active !== false,
      display_order: Number.isFinite(Number(body.display_order)) ? Number(body.display_order) : 0
    }).select("*").single();
    if (error) return jsonError(error.code === "23505" ? "A brand with this name or slug already exists." : "Could not create brand.", 400);
    return jsonOk({ brand: data }, 201);
  } catch (error) {
    console.error("POST /api/brands failed:", error);
    return jsonError("Could not create brand.", 500);
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;
  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) return jsonError("A valid brand ID is required.", 400);
    const patch: BrandUpdate = {};
    if (body.name !== undefined) patch.name = sanitizeText(body.name, 80);
    if (body.origin !== undefined) patch.origin = sanitizeText(body.origin, 80) || null;
    if (body.description !== undefined) patch.description = sanitizeText(body.description, 1000);
    if (body.logo_url !== undefined) patch.logo_url = sanitizeText(body.logo_url, 1000) || null;
    if (body.banner_url !== undefined) patch.banner_url = sanitizeText(body.banner_url, 1000) || null;
    if (body.slug !== undefined) patch.slug = slugify(sanitizeText(body.slug, 100));
    if (body.is_active !== undefined) patch.is_active = Boolean(body.is_active);
    if (body.display_order !== undefined) patch.display_order = Number(body.display_order) || 0;
    if (!Object.keys(patch).length) return jsonError("No changes supplied.", 400);
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.from("brands").update(patch).eq("id", id).select("*").single();
    if (error) return jsonError("Could not update brand.", 400);
    return jsonOk({ brand: data });
  } catch (error) {
    console.error("PATCH /api/brands failed:", error);
    return jsonError("Could not update brand.", 500);
  }
}

export async function DELETE(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) return jsonError("A valid brand ID is required.", 400);
  const supabase = getSupabaseAdminClient();
  const { error } = await supabase.from("brands").delete().eq("id", id);
  if (error) return jsonError("Could not delete brand. Check whether vehicles still use it.", 409);
  return jsonOk({ deleted: true });
}
