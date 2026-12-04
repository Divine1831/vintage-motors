import "server-only";
import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { getAdminClient, isSupabaseConfigured, SupabaseNotConfiguredError } from "./server";

/**
 * Verifies the Supabase Auth access token sent as `Authorization: Bearer <token>`
 * and checks that the user is an administrator.
 *
 * A user is an admin when app_metadata.role === "admin" (set server-side in Supabase,
 * cannot be changed by the user) OR their email is listed in the optional
 * server-only ADMIN_EMAILS env var (comma separated).
 */
export async function requireAdmin(
  request: Request
): Promise<{ user: User; error?: never } | { user?: never; error: NextResponse }> {
  if (!isSupabaseConfigured()) {
    return { error: notConfiguredResponse() };
  }

  const header = request.headers.get("authorization") || "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    return { error: NextResponse.json({ success: false, error: "Authentication required" }, { status: 401 }) };
  }

  const { data, error } = await getAdminClient().auth.getUser(token);
  if (error || !data.user) {
    return { error: NextResponse.json({ success: false, error: "Invalid or expired session" }, { status: 401 }) };
  }

  const user = data.user;
  const allowList = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const isAdmin =
    user.app_metadata?.role === "admin" || (!!user.email && allowList.includes(user.email.toLowerCase()));

  if (!isAdmin) {
    return { error: NextResponse.json({ success: false, error: "Administrator access required" }, { status: 403 }) };
  }
  return { user };
}

export function notConfiguredResponse() {
  return NextResponse.json(
    {
      success: false,
      error:
        "Database not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SECRET_KEY."
    },
    { status: 503 }
  );
}

/** Convert any thrown error into a safe JSON response (no internals leaked). */
export function serverError(err: unknown, fallback: string) {
  if (err instanceof SupabaseNotConfiguredError) return notConfiguredResponse();
  console.error(fallback, err);
  return NextResponse.json({ success: false, error: fallback }, { status: 500 });
}
