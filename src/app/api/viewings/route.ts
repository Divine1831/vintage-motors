import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeEmail, sanitizePhone, sanitizeText, toInt } from "@/lib/api/http";
import { createViewingRequest, listViewingRequests, updateViewingRequest } from "@/lib/data/requests";

export const dynamic = "force-dynamic";

const VALID_STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const viewings = await listViewingRequests();
    return jsonOk({ count: viewings.length, viewings });
  } catch (error) {
    console.error("GET /api/viewings failed:", error);
    return jsonError("Failed to fetch viewing requests.", 500);
  }
}

export async function POST(request: Request) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const body = await request.json();

    const fullName = sanitizeText(body.fullName, 120);
    const phone = sanitizePhone(body.phone);
    const preferredDate = sanitizeText(body.preferredDate, 20);
    const preferredTime = sanitizeText(body.preferredTime, 20);

    if (!fullName || !phone || !preferredDate || !preferredTime) {
      return jsonError(
        "Full name, phone number, preferred date and preferred time are required.",
        400
      );
    }

    if (!phone) {
      return jsonError("Please provide a valid phone number.", 400);
    }

    const created = await createViewingRequest({
      vehicleId: toInt(body.vehicleId),
      vehicleTitle: sanitizeText(body.vehicleTitle, 160) || "General Showroom Viewing",
      fullName,
      phone,
      email: sanitizeEmail(body.email),
      preferredDate,
      preferredTime,
      message: sanitizeText(body.message, 1000) || null
    });

    return jsonOk(
      {
        message:
          "Viewing request submitted successfully. A showroom advisor will confirm availability with you shortly.",
        request: created
      },
      201
    );
  } catch (error) {
    console.error("POST /api/viewings failed:", error);
    return jsonError("Failed to submit viewing request.", 500);
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const id = toInt(body.id);
    if (!id) return jsonError("Viewing request ID is required.", 400);

    const status = sanitizeText(body.status, 30);
    if (status && !VALID_STATUSES.includes(status)) {
      return jsonError(`Status must be one of: ${VALID_STATUSES.join(", ")}.`, 400);
    }

    const updated = await updateViewingRequest(id, {
      status: status || undefined,
      adminNotes: sanitizeText(body.adminNotes, 1000) || undefined
    });

    if (!updated) return jsonError("Viewing request not found.", 404);
    return jsonOk({ viewing: updated });
  } catch (error) {
    console.error("PATCH /api/viewings failed:", error);
    return jsonError("Failed to update viewing request.", 500);
  }
}
