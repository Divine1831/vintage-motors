import "server-only";

/** Trim, strip control chars and angle brackets, cap length. Returns null if empty. */
export function cleanText(value: unknown, max = 500): string | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const s = String(value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, max);
  return s.length ? s : null;
}

export function cleanInt(value: unknown, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}): number | null {
  const n = typeof value === "number" ? value : parseInt(String(value ?? "").replace(/[^0-9-]/g, ""), 10);
  if (!Number.isFinite(n) || n < min || n > max) return null;
  return Math.trunc(n);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^0-9]/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isHttpUrl(u: string): boolean {
  try {
    const p = new URL(u);
    return p.protocol === "https:" || p.protocol === "http:";
  } catch {
    return false;
  }
}

/* Simple in-memory fixed-window rate limiter (per server instance). */
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(request: Request, key: string, limit = 5, windowMs = 60_000): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const id = `${key}:${ip}`;
  const now = Date.now();
  const b = buckets.get(id);
  if (!b || b.reset < now) {
    buckets.set(id, { count: 1, reset: now + windowMs });
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}
