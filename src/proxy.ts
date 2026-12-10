
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/config";

const ADMIN_LOGIN_PATH = "/admin/login";
const ADMIN_AUTH_API_PATH = "/api/admin/auth";

/**
 * Checks which page routes require an authenticated administrator.
 * API routes perform their own authentication checks.
 */
function requiresAdmin(request: NextRequest): boolean {
  const { pathname } = request.nextUrl;

  if (pathname === ADMIN_LOGIN_PATH) return false;

  // Never block the endpoint responsible for signing in and out.
  if (pathname === ADMIN_AUTH_API_PATH) return false;

  if (pathname.startsWith("/admin")) return true;

  return false;
}

export async function proxy(request: NextRequest) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return NextResponse.next();
  }

  const response = NextResponse.next({ request });

  let user: { id?: string } | null = null;

  try {
    const supabase = createServerClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY,
      {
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
      }
    );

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
