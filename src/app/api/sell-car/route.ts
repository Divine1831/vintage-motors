import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeEmail, sanitizePhone, sanitizeText, toInt } from "@/lib/api/http";
import { createSellSubmission, listSellSubmissions, updateSellSubmission } from "@/lib/data/requests";

export const dynamic = "force-dynamic";

const VALID_STATUSES = ["Pending", "In Review", "Inspected", "Purchased", "Declined"];
const CURRENT_YEAR = new Date().getFullYear();

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const submissions = await listSellSubmissions();
    return jsonOk({ count: submissions.length, submissions });
  } catch (error) {
    console.error("GET /api/sell-car failed:", error);
    return jsonError("Failed to fetch submissions.", 500);
  }
}

export async function POST(request: Request) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const body = await request.json();

    const fullName = sanitizeText(body.fullName, 120);
    const phone = sanitizePhone(body.phone);
    const brand = sanitizeText(body.brand, 60);
    const model = sanitizeText(body.model, 80);
    const year = toInt(body.year);
    const expectedPrice = toInt(body.expectedPrice);

    if (!fullName || !phone || !brand || !model || !year || !expectedPrice) {
      return jsonError(
        "Full name, phone number, vehicle brand, model, year and expected price are required.",
        400
      );
    }

    if (year < 1950 || year > CURRENT_YEAR + 1) {
      return jsonError("Vehicle year is outside the accepted range.", 400);
    }

    if (expectedPrice <= 0) {
      return jsonError("Expected price must be a positive amount.", 400);
    }

    const photos = Array.isArray(body.photoUrls)
      ? body.photoUrls
          .map((url: unknown) => sanitizeText(url, 600))
          .filter((url: string) => /^https?:\/\//i.test(url))
          .slice(0, 8)
      : [];

    const created = await createSellSubmission({
      fullName,
      phone,
      email: sanitizeEmail(body.email),
      brand,
      model,
      year,
      mileage: toInt(body.mileage) ?? 0,
      transmission: sanitizeText(body.transmission, 30) || "Automatic",
      fuelType: sanitizeText(body.fuelType, 30) || "Petrol",
      condition: sanitizeText(body.condition, 40) || "Foreign used",
      expectedPrice,
      description: sanitizeText(body.description, 2000) || null,
      photoUrls: photos
    });

    return jsonOk(
      {
        message:
          "Your vehicle details have been received. An appraisal specialist will contact you to arrange the physical evaluation.",
        submission: created
      },
      201
    );
  } catch (error) {
    console.error("POST /api/sell-car failed:", error);
    return jsonError("Failed to submit vehicle for appraisal.", 500);
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const id = toInt(body.id);
    if (!id) return jsonError("Submission ID is required.", 400);

    const status = sanitizeText(body.status, 30);
    if (status && !VALID_STATUSES.includes(status)) {
      return jsonError(`Status must be one of: ${VALID_STATUSES.join(", ")}.`, 400);
    }

    const updated = await updateSellSubmission(id, {
      status: status || undefined,
      adminNotes: sanitizeText(body.adminNotes, 1000) || undefined
    });

    if (!updated) return jsonError("Submission not found.", 404);
    return jsonOk({ submission: updated });
  } catch (error) {
    console.error("PATCH /api/sell-car failed:", error);
    return jsonError("Failed to update submission.", 500);
  }
}
