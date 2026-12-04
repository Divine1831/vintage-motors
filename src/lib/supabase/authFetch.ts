"use client";

import { getBrowserClient } from "./client";

/** fetch() wrapper that attaches the signed-in admin's Supabase access token. */
export async function authFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const sb = getBrowserClient();
  const token = sb ? (await sb.auth.getSession()).data.session?.access_token : undefined;
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(input, { ...init, headers });
}
