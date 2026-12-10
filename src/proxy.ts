
function requiresAdmin(request: NextRequest): boolean {
  const { pathname } = request.nextUrl;

  // Allow the login page and authentication API.
  if (pathname === "/admin/login") return false;
  if (pathname === "/api/admin/auth") return false;

  if (pathname.startsWith("/admin")) return true;
  if (pathname.startsWith("/api/admin")) return true;

  if (pathname.startsWith("/api/vehicles") && request.method !== "GET") {
    return true;
  }

  return false;
}
