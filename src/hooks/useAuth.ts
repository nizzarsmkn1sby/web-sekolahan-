"use client";

import { useState } from "react";
import api, { getCsrf } from "@/lib/api";
import { saveAuth, clearAuth, type AuthUser } from "@/lib/security";
import { useRouter } from "next/navigation";

// ── Role-based redirect map ───────────────────────────────────
const ROLE_REDIRECT: Record<string, string> = {
  super_admin: "/admin/dashboard",
  admin:       "/admin/dashboard",
  finance:     "/admin/dashboard",
  principal:   "/admin/dashboard",
  student:     "/dashboard",
};

// ── Hook ──────────────────────────────────────────────────────
export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);
  const router    = useRouter();
  const tenantId  = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";

  // ── Login ──────────────────────────────────────────────────
  const login = async (credentials: { email: string; password: string }) => {
    setLoading(true);
    setError(null);
    try {
      await getCsrf();
      const { data } = await api.post<{ token: string; user: AuthUser }>(
        `/${tenantId}/auth/login`,
        credentials
      );
      const { token, user } = data;

      // Save token to localStorage + SameSite cookie (for middleware)
      saveAuth(token, user);

      // Redirect based on role
      const role      = user.roles?.[0]?.name;
      const redirectTo = ROLE_REDIRECT[role] ?? "/dashboard";

      // Use replace to prevent going back to login page
      router.replace(redirectTo);
      return data;
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const message =
        apiErr.response?.data?.message ||
        "Login gagal. Periksa kembali email dan password Anda.";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ── Register ───────────────────────────────────────────────
  const register = async (formData: Record<string, string>) => {
    setLoading(true);
    setError(null);
    try {
      await getCsrf();
      const { data } = await api.post<{ token: string; user: AuthUser }>(
        `/${tenantId}/auth/register`,
        formData
      );
      const { token, user } = data;

      saveAuth(token, user);
      router.replace("/dashboard");
      return data;
    } catch (err: unknown) {
      const apiErr = err as {
        response?: { data?: { message?: string; errors?: Record<string, string[]> } };
      };
      const message =
        apiErr.response?.data?.message ||
        (apiErr.response?.data?.errors
          ? (Object.values(apiErr.response.data.errors).flat()[0] as string)
          : "Registrasi gagal. Silakan periksa data Anda.");
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ── Logout ─────────────────────────────────────────────────
  const logout = async () => {
    try {
      await api.post(`/${tenantId}/auth/logout`);
    } catch {
      // Ignore logout API errors — clear local state regardless
    } finally {
      clearAuth();
      router.replace("/login");
    }
  };

  return { login, register, logout, loading, error };
}
