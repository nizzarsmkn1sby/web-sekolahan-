/**
 * Midtrans Payment Gateway — Client Integration
 * ─────────────────────────────────────────────────────────────
 * Docs: https://docs.midtrans.com/reference/snap-js
 *
 * Flow:
 *   Frontend calls backend → backend creates Snap token via Midtrans API
 *   → backend returns { snap_token, order_id }
 *   → frontend calls openSnap(snap_token)
 *   → Midtrans popup handles payment
 *   → backend webhook confirms payment
 */

declare global {
  interface Window {
    snap?: {
      pay: (token: string, options: SnapOptions) => void;
      hide: () => void;
    };
  }
}

export interface SnapOptions {
  onSuccess?: (result: SnapResult) => void;
  onPending?: (result: SnapResult) => void;
  onError?:   (result: SnapResult) => void;
  onClose?:   () => void;
}

export interface SnapResult {
  order_id:         string;
  transaction_status: string;
  fraud_status?:    string;
  payment_type?:    string;
  gross_amount?:    string;
  status_code:      string;
  status_message:   string;
}

// ── Environment ───────────────────────────────────────────────
const MIDTRANS_ENV    = process.env.NEXT_PUBLIC_MIDTRANS_ENV || "sandbox";
const MIDTRANS_CLIENT = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "";

const SNAP_URL =
  MIDTRANS_ENV === "production"
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js";

// ── Load Snap.js script dynamically (once) ────────────────────
let snapLoadPromise: Promise<void> | null = null;

export function loadSnap(): Promise<void> {
  if (snapLoadPromise) return snapLoadPromise;

  snapLoadPromise = new Promise((resolve, reject) => {
    // Already loaded
    if (window.snap) { resolve(); return; }

    const script     = document.createElement("script");
    script.src       = SNAP_URL;
    script.setAttribute("data-client-key", MIDTRANS_CLIENT);
    script.async     = true;
    script.onload    = () => resolve();
    script.onerror   = () => reject(new Error("Gagal memuat Midtrans Snap.js"));
    document.head.appendChild(script);
  });

  return snapLoadPromise;
}

// ── Open Snap payment popup ────────────────────────────────────
export async function openSnap(
  snapToken: string,
  options: SnapOptions = {}
): Promise<void> {
  await loadSnap();

  if (!window.snap) {
    throw new Error("Midtrans Snap belum siap. Pastikan internet terhubung.");
  }

  window.snap.pay(snapToken, {
    onSuccess: (result) => {
      console.info("[Midtrans] Payment success:", result.order_id);
      options.onSuccess?.(result);
    },
    onPending: (result) => {
      console.info("[Midtrans] Payment pending:", result.order_id);
      options.onPending?.(result);
    },
    onError: (result) => {
      console.error("[Midtrans] Payment error:", result.status_message);
      options.onError?.(result);
    },
    onClose: () => {
      console.info("[Midtrans] Snap popup closed by user");
      options.onClose?.();
    },
  });
}

// ── Format Rupiah helper ───────────────────────────────────────
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style:    "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}
