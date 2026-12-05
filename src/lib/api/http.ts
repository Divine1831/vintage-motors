import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCurrentAdmin, type AdminIdentity } from "@/lib/supabase/auth";

export const MISSING_SUPABASE_MESSAGE =
  "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SECRET_KEY, then run the SQL migrations in /supabase/migrations.";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status });
}

export function jsonOk<T extends Record<string, unknown>>(payload: T, status = 200) {
  return NextResponse.json({ success: true, ...payload }, { status });
}

/** Basic input sanitiser for free-text submitted by visitors. */
export function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, "").trim().slice(0, maxLength);
}

export function sanitizeEmail(value: unknown): string | null {
  const email = sanitizeText(value, 200);
  if (!email) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export function sanitizePhone(value: unknown): string {
  const phone = sanitizeText(value, 40);
  if (!phone) return "";
  return /^[+0-9()\-\s]{7,40}$/.test(phone) ? phone : "";
}

export function toInt(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return Math.trunc(value);
  if (typeof value !== "string") return null;
  const parsed = parseInt(value.replace(/[^0-9-]/g, ""), 10);
  return Number.isNaN(parsed) ? null : parsed;
}

/** Ensures the database layer is reachable before processing a request. */
export function ensureSupabaseConfigured(): NextResponse | null {
  if (!isSupabaseConfigured()) {
    return jsonError(MISSING_SUPABASE_MESSAGE, 503);
  }
  return null;
}

type AdminGuardResult =
  | { ok: true; admin: AdminIdentity }
  | { ok: false; response: NextResponse };

/** Verifies the caller holds a valid Supabase admin session. */
export async function requireAdmin(): Promise<AdminGuardResult> {
  const configured = ensureSupabaseConfigured();
  if (configured) return { ok: false, response: configured };

  const admin = await getCurrentAdmin();
  if (!admin) {
    return {
      ok: false,
      response: jsonError("Administrator authentication required.", 401)
    };
  }

  return { ok: true, admin };
}
