"use client";

import { useState, useCallback } from "react";
import api from "./api";
import { openSnap, type SnapResult } from "./midtrans";

export type PaymentStatus =
  | "idle"
  | "loading"      // fetching snap token from backend
  | "open"         // snap popup open
  | "success"
  | "pending"
  | "error"
  | "closed";

export interface PaymentOptions {
  /** Called after successful payment. Use this to refresh status. */
  onSuccess?: (result: SnapResult) => void;
  onPending?: (result: SnapResult) => void;
  onError?:   (result: SnapResult) => void;
  onClose?:   () => void;
}

/**
 * usePayment — hook for triggering Midtrans Snap payment
 *
 * Usage:
 *   const { pay, status, error } = usePayment();
 *   await pay("registration-123", { onSuccess: (r) => router.push("/dashboard") });
 */
export function usePayment(options: PaymentOptions = {}) {
  const [status, setStatus] = useState<PaymentStatus>("idle");
  const [error,  setError]  = useState<string | null>(null);
  const [result, setResult] = useState<SnapResult | null>(null);
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";

  const pay = useCallback(
    async (registrationId: string) => {
      setStatus("loading");
      setError(null);
      setResult(null);

      try {
        // 1. Ask backend to create a Midtrans transaction & return snap_token
        const { data } = await api.post<{ snap_token: string; order_id: string }>(
          `/${tenantId}/payments/create-transaction`,
          { registration_id: registrationId }
        );

        if (!data.snap_token) {
          throw new Error("Snap token tidak diterima dari server.");
        }

        setStatus("open");

        // 2. Open Midtrans popup
        await openSnap(data.snap_token, {
          onSuccess: (r) => {
            setStatus("success");
            setResult(r);
            options.onSuccess?.(r);
          },
          onPending: (r) => {
            setStatus("pending");
            setResult(r);
            options.onPending?.(r);
          },
          onError: (r) => {
            setStatus("error");
            setError(r.status_message || "Pembayaran gagal.");
            options.onError?.(r);
          },
          onClose: () => {
            // User closed popup without completing
            setStatus("closed");
            options.onClose?.();
          },
        });
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : "Gagal memproses pembayaran. Silakan coba lagi.";
        setStatus("error");
        setError(message);
      }
    },
    [tenantId, options]
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
    setResult(null);
  }, []);

  return { pay, reset, status, error, result };
}
