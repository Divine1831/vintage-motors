import { ensureSupabaseConfigured, jsonError, jsonOk, requireAdmin, sanitizeEmail, sanitizePhone, sanitizeText, toInt } from "@/lib/api/http";
import { createEnquiry, listEnquiries, updateEnquiryStatus } from "@/lib/data/requests";

export const dynamic = "force-dynamic";

const VALID_STATUSES = ["New", "Replied", "Resolved"];

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const enquiries = await listEnquiries();
    return jsonOk({ count: enquiries.length, enquiries });
  } catch (error) {
    console.error("GET /api/enquiries failed:", error);
    return jsonError("Failed to fetch enquiries.", 500);
  }
}

export async function POST(request: Request) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const body = await request.json();

    const fullName = sanitizeText(body.fullName, 120);
    const phone = sanitizePhone(body.phone);
    const message = sanitizeText(body.message, 3000);

    if (!fullName || !phone || !message) {
      return jsonError("Full name, phone number and message are required.", 400);
    }

    const created = await createEnquiry({
      vehicleId: toInt(body.vehicleId),
      vehicleTitle: sanitizeText(body.vehicleTitle, 160) || null,
      fullName,
      phone,
      email: sanitizeEmail(body.email),
      subject: sanitizeText(body.subject, 120) || "General Showroom Enquiry",
      message
    });

    return jsonOk(
      {
        message:
          "Thank you for reaching out. A Vintage Luxury Motors relationship manager will contact you promptly.",
        enquiry: created
      },
      201
    );
  } catch (error) {
    console.error("POST /api/enquiries failed:", error);
    return jsonError("Failed to submit enquiry.", 500);
  }
}

export async function PATCH(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const id = toInt(body.id);
    if (!id) return jsonError("Enquiry ID is required.", 400);

    const status = sanitizeText(body.status, 30);
    if (status && !VALID_STATUSES.includes(status)) {
      return jsonError(`Status must be one of: ${VALID_STATUSES.join(", ")}.`, 400);
    }

    const updated = await updateEnquiryStatus(id, status || "New");
    if (!updated) return jsonError("Enquiry not found.", 404);
    return jsonOk({ enquiry: updated });
  } catch (error) {
    console.error("PATCH /api/enquiries failed:", error);
    return jsonError("Failed to update enquiry.", 500);
  }
}
