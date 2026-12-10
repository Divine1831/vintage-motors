import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeText } from "@/lib/api/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type CategoryUpdate = {
  name?: string;
  slug?: string;
  description?: string;
  image_url?: string | null;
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
    const { data, error } = await getSupabaseAdminClient()
      .from("categories")
      .select("*")
      .order("display_order")
      .order("name");

    if (error) throw error;
    return jsonOk({ categories: data ?? [] });
  } catch (error) {
    console.error("GET categories failed:", error);
    return jsonError("Unable to load categories. Apply the latest catalogue migration.", 500);
  }
}

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const name = sanitizeText(body.name, 80);
    if (!name) return jsonError("Category name is required.", 400);

    const slug = slugify(sanitizeText(body.slug, 100) || name);
    if (!slug) return jsonError("A valid category slug is required.", 400);

    const { data, error } = await getSupabaseAdminClient()
      .from("categories")
      .insert({
        name,
        slug,
        description: sanitizeText(body.description, 1000),
        image_url: sanitizeText(body.image_url, 1000) || null,
        is_active: body.is_active !== false,
        display_order: Number.isFinite(Number(body.display_order)) ? Number(body.display_order) : 0
      })
      .select("*")
      .single();

    if (error) return jsonError("Could not create category. Check for duplicate names or slugs.", 400);
    return jsonOk({ category: data }, 201);
  } catch (error) {
    console.error("POST categories failed:", error);
    return jsonError("Could not create category.", 500);
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) return jsonError("A valid category ID is required.", 400);

    const patch: CategoryUpdate = {};
    if (body.name !== undefined) patch.name = sanitizeText(body.name, 80);
    if (body.description !== undefined) patch.description = sanitizeText(body.description, 1000);
    if (body.image_url !== undefined) patch.image_url = sanitizeText(body.image_url, 1000) || null;
    if (body.slug !== undefined) patch.slug = slugify(sanitizeText(body.slug, 100));
    if (body.is_active !== undefined) patch.is_active = Boolean(body.is_active);
    if (body.display_order !== undefined) patch.display_order = Number(body.display_order) || 0;

    if (!Object.keys(patch).length) return jsonError("No changes supplied.", 400);

    const { data, error } = await getSupabaseAdminClient()
      .from("categories")
      .update(patch)
      .eq("id", id)
      .select("*")
      .single();

    if (error) return jsonError("Could not update category.", 400);
    return jsonOk({ category: data });
  } catch (error) {
    console.error("PATCH categories failed:", error);
    return jsonError("Could not update category.", 500);
  }
}

export async function DELETE(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id) || id <= 0) return jsonError("A valid category ID is required.", 400);

  const supabase = getSupabaseAdminClient();
  const { data: category, error: lookupError } = await supabase
    .from("categories")
    .select("name")
    .eq("id", id)
    .maybeSingle();

  if (lookupError) return jsonError("Could not find category.", 500);
  if (!category) return jsonError("Category not found.", 404);

  const { count, error: vehicleError } = await supabase
    .from("vehicles")
    .select("id", { count: "exact", head: true })
    .ilike("category", category.name);

  if (vehicleError) return jsonError("Could not check vehicles using this category.", 500);
  if ((count ?? 0) > 0) {
    return jsonError("This category is assigned to existing vehicles. Deactivate it instead of deleting it.", 409);
  }

  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return jsonError("Could not delete category.", 409);
  return jsonOk({ deleted: true });
}
