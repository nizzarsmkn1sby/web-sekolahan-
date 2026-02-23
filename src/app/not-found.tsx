import Link from "next/link";
import { FileQuestion, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "#f4f7fb" }}
    >
      <div className="max-w-lg w-full text-center">
        {/* Big "404" */}
        <p
          className="text-[120px] font-black leading-none select-none"
          style={{
            background: "linear-gradient(135deg, #1e3a55, #1a7872)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            opacity: 0.12,
          }}
        >
          404
        </p>

        {/* Icon */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto -mt-10 mb-6"
          style={{ background: "linear-gradient(135deg, #e8f0f8, #e0f5f3)" }}
        >
          <FileQuestion size={36} style={{ color: "#1e3a55" }} />
        </div>

        <h1 className="text-2xl font-black mb-3" style={{ color: "#1a2535" }}>
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm leading-relaxed mb-8" style={{ color: "#8295a8" }}>
          Halaman yang Anda cari tidak tersedia, sudah dipindahkan, atau memang belum ada. Silakan kembali ke beranda.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white"
            style={{ background: "linear-gradient(135deg, #1e3a55, #2a5073)" }}
          >
            <Home size={15} /> Kembali ke Beranda
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm"
            style={{ background: "#fff", color: "#1e3a55", border: "1px solid #dde6ef" }}
          >
            <Search size={15} /> Hubungi Kami
          </Link>
        </div>
      </div>
    </div>
  );
}
