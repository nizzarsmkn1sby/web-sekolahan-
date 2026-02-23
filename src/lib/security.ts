/**
 * Security Utilities — Client & shared helpers
 * ─────────────────────────────────────────────────────────────
 * Includes: input sanitization, token management (httpOnly cookie
 * style via server route), XSS prevention, format validators.
 */

// ── Input Sanitization ────────────────────────────────────────

/** Strip HTML tags and dangerous characters from user input */
export function sanitize(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")           // strip HTML tags
    .replace(/[<>"'`]/g, "")           // strip angle brackets & quotes
    .replace(/javascript:/gi, "")      // strip JS protocol
    .replace(/on\w+\s*=/gi, "")        // strip event handlers (onclick=, onload= etc)
    .trim();
}

/** Sanitize an entire form data object */
export function sanitizeFormData<T extends Record<string, string>>(data: T): T {
  const result = {} as T;
  for (const key in data) {
    result[key] = sanitize(data[key]) as T[typeof key];
  }
  return result;
}

// ── Validators ────────────────────────────────────────────────

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhoneID(phone: string): boolean {
  // Indonesian phone: 08xx or +628xx, 10-15 digits
  return /^(\+62|62|0)[0-9]{9,13}$/.test(phone.replace(/[\s\-]/g, ""));
}

export function isValidNISN(nisn: string): boolean {
  return /^\d{10}$/.test(nisn.trim());
}

export function isValidNIK(nik: string): boolean {
  return /^\d{16}$/.test(nik.trim());
}

/** Minimum password strength: 8 chars, uppercase, lowercase, digit */
export function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password)
  );
}

export function passwordStrength(password: string): "weak" | "medium" | "strong" {
  let score = 0;
  if (password.length >= 8)               score++;
  if (password.length >= 12)              score++;
  if (/[A-Z]/.test(password))            score++;
  if (/[a-z]/.test(password))            score++;
  if (/\d/.test(password))               score++;
  if (/[^A-Za-z0-9]/.test(password))    score++;

  if (score <= 2) return "weak";
  if (score <= 4) return "medium";
  return "strong";
}

// ── Token Management (localStorage + cookie sync) ────────────

const TOKEN_KEY = "auth_token";
const USER_KEY  = "auth_user";

export interface AuthUser {
  id:     number;
  name:   string;
  email:  string;
  roles:  { name: string }[];
}

/** Save auth state: localStorage + set cookie for middleware */
export function saveAuth(token: string, user: AuthUser): void {
  if (typeof window === "undefined") return;

  // 1. localStorage (for api.ts interceptor)
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));

  // 2. Cookie (for middleware edge route protection)
  //    SameSite=Lax prevents CSRF on GET requests
  //    Note: httpOnly cannot be set from JS – use Next.js API route for full security
  const maxAge = 60 * 60 * 24 * 7; // 7 days
  document.cookie = `auth_token=${token}; path=/; max-age=${maxAge}; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
}

/** Clear all auth state */
export function clearAuth(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  // Expire the cookie
  document.cookie = "auth_token=; path=/; max-age=0; SameSite=Lax";
}

/** Get token from localStorage */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

/** Get current user from localStorage */
export function getUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

/** Get the user's primary role */
export function getUserRole(): string | null {
  const user = getUser();
  return user?.roles?.[0]?.name ?? null;
}

/** Check if user has one of the given roles */
export function hasRole(...roles: string[]): boolean {
  const role = getUserRole();
  return role !== null && roles.includes(role);
}

// ── CSRF (double-submit cookie pattern) ───────────────────────

/** Generate a random CSRF token */
export function generateCsrfToken(): string {
  const array = new Uint8Array(24);
  crypto.getRandomValues(array);
  return Array.from(array, (b) => b.toString(16).padStart(2, "0")).join("");
}

// ── Misc helpers ──────────────────────────────────────────────

/** Mask a string (e.g. email: jo*****@gmail.com) */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  return local.slice(0, 2) + "*".repeat(Math.max(local.length - 2, 3)) + "@" + domain;
}

/** Mask phone number for display */
export function maskPhone(phone: string): string {
  if (phone.length < 6) return phone;
  return phone.slice(0, 4) + "*".repeat(phone.length - 7) + phone.slice(-3);
}
