import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { SUPABASE_ANON_KEY, SUPABASE_SECRET_KEY, SUPABASE_URL } from "./config";
import type { Database } from "./types";

/**
 * Server-only Supabase client bound to the request cookie jar.
 * Used for reading the authenticated admin session inside Server Components
 * and Route Handlers.
 */
export async function getSupabaseServerClient(): Promise<SupabaseClient<Database>> {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Called from a Server Component render pass — safe to ignore,
            // middleware refreshes the session cookies.
          }
        }
      }
    }
  );
}

/**
 * Privileged server client using SUPABASE_SECRET_KEY (service role).
 * Never import this file from a Client Component — the key must stay server-side.
 * Bypasses RLS for trusted dealership backoffice writes and public catalogue reads.
 */
export function getSupabaseAdminClient(): SupabaseClient<Database> {
  if (!SUPABASE_SECRET_KEY) {
    throw new Error(
      "SUPABASE_SECRET_KEY is not configured. Add it to your environment (server-only, never NEXT_PUBLIC_)."
    );
  }

  return createSupabaseClient<Database>(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}
