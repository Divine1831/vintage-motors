import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase clients.
 *
 * - `getPublicServerClient()` uses the anon key and respects Row Level Security.
 *   Use it for public reads (showroom inventory).
 * - `getAdminClient()` uses SUPABASE_SECRET_KEY and bypasses RLS. It must only be
 *   used inside route handlers / server components after validating input or
 *   verifying an admin session. This module imports "server-only", so any attempt
 *   to bundle it into client code fails the build — the secret never reaches the browser.
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

const serverOptions = {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
};

let adminClient: SupabaseClient | null = null;
let publicClient: SupabaseClient | null = null;

export class SupabaseNotConfiguredError extends Error {
  constructor(missing: string[]) {
    super(`Supabase is not configured. Missing environment variables: ${missing.join(", ")}`);
    this.name = "SupabaseNotConfiguredError";
  }
}

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_SECRET_KEY);
}

export function getAdminClient(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    throw new SupabaseNotConfiguredError(
      [!SUPABASE_URL && "NEXT_PUBLIC_SUPABASE_URL", !SUPABASE_SECRET_KEY && "SUPABASE_SECRET_KEY"].filter(
        Boolean
      ) as string[]
    );
  }
  if (!adminClient) adminClient = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, serverOptions);
  return adminClient;
}

export function getPublicServerClient(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new SupabaseNotConfiguredError(
      [!SUPABASE_URL && "NEXT_PUBLIC_SUPABASE_URL", !SUPABASE_ANON_KEY && "NEXT_PUBLIC_SUPABASE_ANON_KEY"].filter(
        Boolean
      ) as string[]
    );
  }
  if (!publicClient) publicClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, serverOptions);
  return publicClient;
}
