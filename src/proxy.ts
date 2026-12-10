import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/config";

const ADMIN_LOGIN_PATH = "/admin/login";

/**
 * Routes requiring an authenticated dealership administrator.
 * GET requests to /api/vehicles stay public (the catalogue is read-only),
 * while every mutation is protected here and re-verified in the route handler.
 */
function requiresAdmin(request: NextRequest): boolean {
  const { pathname } = request.nextUrl;

  if (pathname === ADMIN_LOGIN_PATH) return false;
  // Login, session-check and sign-out must be reachable without an existing session.
  if (pathname === "/api/admin/auth") return false;
  if (pathname.startsWith("/admin")) return true;
  if (pathname.startsWith("/api/admin")) return true;
  if (pathname.startsWith("/api/vehicles") && request.method !== "GET") return true;

  return false;
}

export async function proxy(request: NextRequest) {
  // Without credentials there is no session to refresh. Route handlers still
  // report a clear 503 rather than leaking a client construction error.
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return NextResponse.next();
  }

  const response = NextResponse.next({ request });

  let user: { id?: string } | null = null;

  try {
    const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        }
      }
    });

    // Refreshes the auth cookies so server components see a valid session.
    const { data } = await supabase.auth.getUser();
    user = data?.user ?? null;
  } catch (error) {
    console.error("Supabase session refresh failed in proxy:", error);
    return response;
  }

  if (requiresAdmin(request) && !user) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = ADMIN_LOGIN_PATH;
    redirect.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
    return NextResponse.redirect(redirect);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/api/vehicles/:path*"]
};
