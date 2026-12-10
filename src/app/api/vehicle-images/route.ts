import { jsonError, jsonOk, requireAdmin } from "@/lib/api/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return jsonError("Choose an image to upload.", 400);
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) return jsonError("Only JPG, PNG and WebP images are allowed.", 400);
    if (file.size <= 0 || file.size > 10 * 1024 * 1024) return jsonError("Image must be smaller than 10 MB.", 400);
    const vehicleIdRaw = form.get("vehicle_id");
    const vehicleId = vehicleIdRaw ? Number(vehicleIdRaw) : null;
    if (vehicleIdRaw && (!Number.isInteger(vehicleId) || Number(vehicleId) <= 0)) return jsonError("Invalid vehicle ID.", 400);
    const category = String(form.get("category") || "Other").slice(0, 40);
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100);
    const path = `${vehicleId ?? "unassigned"}/${crypto.randomUUID()}-${safeName}`;
    const supabase = getSupabaseAdminClient();
    const { error: uploadError } = await supabase.storage.from("vehicle-photos").upload(path, file, { contentType: file.type, upsert: false });
    if (uploadError) return jsonError("Image upload failed. Check the vehicle-photos bucket and storage policies.", 400);
    const { data: publicData } = supabase.storage.from("vehicle-photos").getPublicUrl(path);
    if (vehicleId) {
      const { error } = await supabase.from("vehicle_images").insert({
        vehicle_id: vehicleId, storage_path: path, image_url: publicData.publicUrl,
        image_category: category, alt_text: String(form.get("alt_text") || "").slice(0, 250),
        caption: String(form.get("caption") || "").slice(0, 250),
        is_cover: form.get("is_cover") === "true", display_order: Number(form.get("display_order")) || 0
      });
      if (error) return jsonError("Image uploaded but its vehicle record could not be saved.", 500);
      const { data: vehicle, error: vehicleError } = await supabase.from("vehicles").select("images").eq("id", vehicleId).single();
      if (vehicleError) return jsonError("Image uploaded, but vehicle gallery could not be updated.", 500);
      const existing = Array.isArray(vehicle.images) ? vehicle.images : [];
      const { error: updateError } = await supabase.from("vehicles").update({ images: [...existing, publicData.publicUrl] }).eq("id", vehicleId);
      if (updateError) return jsonError("Image uploaded, but vehicle gallery could not be updated.", 500);
    }
    return jsonOk({ path, url: publicData.publicUrl });
  } catch (error) {
    console.error("Vehicle image upload failed:", error);
    return jsonError("Unable to upload image.", 500);
  }
}
