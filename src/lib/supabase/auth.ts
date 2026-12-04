import { getSupabaseAdminClient, getSupabaseServerClient } from "./server";
import { ADMIN_EMAILS } from "./config";

export interface AdminIdentity {
  id: string;
  email: string;
}

/**
 * Reads the signed-in user from the encrypted auth cookie session.
 * Returns null when nobody is signed in.
 */
export async function getSessionUser(): Promise<AdminIdentity | null> {
  try {
    const supabase = await getSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user?.email) return null;

    return {
      id: data.user.id,
      email: data.user.email.toLowerCase()
    };
  } catch {
    return null;
  }
}

/**
 * Confirms the signed-in user is a dealership admin.
 * A user qualifies when a row exists in the `admin_users` table (id or email match)
 * or their email is present in the server-side ADMIN_EMAILS allowlist.
 */
export async function isAdmin(user: AdminIdentity | null): Promise<boolean> {
  if (!user) return false;

  if (ADMIN_EMAILS.includes(user.email)) return true;

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("admin_users")
      .select("id")
      .or(`id.eq.${user.id},email.eq.${user.email}`)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Admin lookup failed:", error.message);
      return false;
    }

    return Boolean(data);
  } catch {
    return false;
  }
}

/** Full guard used by protected routes and pages. */
export async function getCurrentAdmin(): Promise<AdminIdentity | null> {
  const user = await getSessionUser();
  return (await isAdmin(user)) ? user : null;
}

/**
 * On sign-in, promote an allowlisted email into admin_users.
 * Keeps admin management declarative through configuration.
 */
export async function ensureAdminRecord(user: AdminIdentity): Promise<void> {
  if (!ADMIN_EMAILS.includes(user.email)) return;

  try {
    const supabase = getSupabaseAdminClient();
    const { data } = await supabase
      .from("admin_users")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (!data) {
      await supabase.from("admin_users").insert({
        id: user.id,
        email: user.email,
        role: "admin"
      });
    }
  } catch (error) {
    console.error("Failed to record admin:", error);
  }
}
