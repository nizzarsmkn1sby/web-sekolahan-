"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

// Global error boundary — catches runtime errors in any route segment
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "#f4f7fb" }}
    >
      <div
        className="max-w-md w-full text-center p-10 rounded-2xl"
        style={{ background: "#fff", border: "1px solid #dde6ef", boxShadow: "0 8px 32px rgba(30,58,85,0.08)" }}
      >
        {/* Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{ background: "#fdf0f1" }}
        >
          <AlertTriangle size={28} style={{ color: "#c05c6a" }} />
        </div>

        <h1 className="text-xl font-black mb-2" style={{ color: "#1a2535" }}>
          Terjadi Kesalahan
        </h1>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "#8295a8" }}>
          Maaf, terjadi kesalahan pada halaman ini. Silakan coba lagi atau kembali ke beranda.
        </p>
        {process.env.NODE_ENV === "development" && (
          <pre
            className="text-left text-xs p-3 rounded-lg mb-5 mt-3 overflow-auto max-h-32"
            style={{ background: "#f4f7fb", color: "#c05c6a" }}
          >
            {error.message}
          </pre>
        )}

        <div className="flex gap-3 justify-center mt-6">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-opacity"
            style={{ background: "linear-gradient(135deg, #1e3a55, #2a5073)" }}
            onMouseEnter={(e) => { (e.currentTarget).style.opacity = "0.85"; }}
            onMouseLeave={(e) => { (e.currentTarget).style.opacity = "1"; }}
          >
            <RefreshCw size={14} /> Coba Lagi
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all"
            style={{ background: "#f4f7fb", color: "#1e3a55", border: "1px solid #dde6ef" }}
          >
            <Home size={14} /> Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
