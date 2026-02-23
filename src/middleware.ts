// ─── Middleware (Edge Runtime) ───────────────────────────────────
// Runs before every request — no Node.js APIs, keep lightweight
// ─────────────────────────────────────────────────────────────────
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ── Route configuration ────────────────────────────────────────
const PROTECTED_ROUTES   = ["/dashboard", "/admin"];
const AUTH_ROUTES        = ["/login", "/register"];   // redirect away if already logged in
const PUBLIC_ROUTES      = ["/", "/about", "/contact", "/faq", "/gallery",
                             "/announcement", "/news", "/majors", "/extracurricular"];

// ── Simple in-memory rate-limit (per IP, Edge-compatible) ──────
// NOTE: For production scale use Upstash Redis or Vercel KV
const rateLimitMap = new Map<string, { count: number; ts: number }>();
const RATE_LIMIT   = 120;   // max requests
const RATE_WINDOW  = 60000; // per 60 seconds

function checkRateLimit(ip: string): boolean {
  const now  = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.ts > RATE_WINDOW) {
    rateLimitMap.set(ip, { count: 1, ts: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;

  entry.count++;
  return true;
}

// ── Token helpers ──────────────────────────────────────────────
function getToken(request: NextRequest): string | null {
  // 1. Prefer httpOnly cookie (most secure)
  const cookieToken = request.cookies.get("auth_token")?.value;
  if (cookieToken) return cookieToken;

  // 2. Fallback: Authorization header (for API clients)
  const authHeader = request.headers.get("Authorization");
  if (authHeader?.startsWith("Bearer ")) return authHeader.slice(7);

  return null;
}

// ── Middleware function ────────────────────────────────────────
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── 1. Rate limiting ────────────────────────────────────────
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";

  if (!checkRateLimit(ip)) {
    return new NextResponse("Too Many Requests", {
      status: 429,
      headers: {
        "Content-Type": "text/plain",
        "Retry-After":  "60",
        "X-RateLimit-Limit":     String(RATE_LIMIT),
        "X-RateLimit-Remaining": "0",
      },
    });
  }

  // ── 2. Security: block common attack paths ───────────────────
  const BLOCKED_PATTERNS = [
    /\.(php|asp|aspx|jsp|cgi|env|git|htaccess|htpasswd)$/i,
    /wp-(admin|login|content|json)/i,
    /\/(etc|proc|sys)\//i,
    /\.\.\//,                        // path traversal
    /<script/i,                      // XSS in URL
  ];

  if (BLOCKED_PATTERNS.some((p) => p.test(pathname))) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const token = getToken(request);

  // ── 3. Protected routes → redirect to login ─────────────────
  const isProtected = PROTECTED_ROUTES.some((p) => pathname.startsWith(p));
  if (isProtected && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // ── 4. Auth routes → redirect to dashboard if already logged in
  const isAuthRoute = AUTH_ROUTES.some((p) => pathname === p);
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // ── 5. Pass through with security headers ───────────────────
  const response = NextResponse.next();

  // Add security headers not easily set in next.config.ts
  response.headers.set("X-Request-Id", crypto.randomUUID());
  response.headers.set("X-Response-Time", String(Date.now()));

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all paths EXCEPT:
     * - _next/static (static files)
     * - _next/image  (image optimization)
     * - favicon.ico
     * - public files with extensions
     */
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|woff2|css|js)$).*)",
  ],
};
