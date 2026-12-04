import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeEmail, sanitizePhone, sanitizeText } from "@/lib/api/http";
import { createCarFindRequest, listCarFindRequests } from "@/lib/data/requests";

export const dynamic = "force-dynamic";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const requests = await listCarFindRequests();
    return jsonOk({ count: requests.length, requests });
  } catch (error) {
    console.error("GET /api/car-finder failed:", error);
    return jsonError("Failed to fetch sourcing requests.", 500);
  }
}

export async function POST(request: Request) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const body = await request.json();

    const fullName = sanitizeText(body.fullName, 120);
    const phone = sanitizePhone(body.phone);
    const desiredBrand = sanitizeText(body.desiredBrand, 60);
    const desiredModel = sanitizeText(body.desiredModel, 80);

    if (!fullName || !phone || !desiredBrand || !desiredModel) {
      return jsonError(
        "Full name, phone number, desired brand and desired model are required.",
        400
      );
    }

    const created = await createCarFindRequest({
      fullName,
      phone,
      email: sanitizeEmail(body.email),
      desiredBrand,
      desiredModel,
      yearPreference: sanitizeText(body.yearPreference, 40) || null,
      budget: sanitizeText(body.budget, 60) || null,
      notes: sanitizeText(body.notes, 1000) || null
    });

    return jsonOk(
      {
        message:
          "Your sourcing request has been lodged. Our procurement team will search trusted international and local channels.",
        request: created
      },
      201
    );
  } catch (error) {
    console.error("POST /api/car-finder failed:", error);
    return jsonError("Failed to submit sourcing request.", 500);
  }
}
