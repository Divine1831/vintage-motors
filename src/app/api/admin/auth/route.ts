import { ensureSupabaseConfigured, jsonError, jsonOk, sanitizeEmail, sanitizeText } from "@/lib/api/http";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { ensureAdminRecord, getCurrentAdmin } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

/** Reports the current dealership admin session state. */
export async function GET() {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  const admin = await getCurrentAdmin();
  return jsonOk({
    authenticated: Boolean(admin),
    email: admin?.email ?? null
  });
}

/** Signs a dealership administrator in with Supabase Auth credentials. */
export async function POST(request: Request) {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const body = await request.json();
    const email = sanitizeEmail(body.email);
    const password = sanitizeText(body.password, 200);

    if (!email || !password) {
      return jsonError("A valid email address and password are required.", 400);
    }

    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.user?.email) {
      return jsonError("Invalid administrator credentials.", 401);
    }

    const identity = { id: data.user.id, email: data.user.email.toLowerCase() };
    await ensureAdminRecord(identity);

    const isAdmin = await getCurrentAdmin();

    return jsonOk({
      message: "Signed in.",
      authenticated: Boolean(isAdmin),
      email: identity.email
    });
  } catch (error) {
    console.error("POST /api/admin/auth failed:", error);
    return jsonError("Sign-in failed. Please try again.", 500);
  }
}

/** Terminates the current Supabase auth session. */
export async function DELETE() {
  const guard = ensureSupabaseConfigured();
  if (guard) return guard;

  try {
    const supabase = await getSupabaseServerClient();
    await supabase.auth.signOut();
    return jsonOk({ message: "Signed out.", authenticated: false });
  } catch (error) {
    console.error("DELETE /api/admin/auth failed:", error);
    return jsonError("Sign-out failed.", 500);
  }
}
