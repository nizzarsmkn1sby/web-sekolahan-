"use client";

import { ArrowRight, CheckCircle, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Hero({ tenantName }: { tenantName?: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-[#0d1f3c]">
      {/* Background Image */}
      {!imgError ? (
        <img
          src="/hero-school.png"
          alt="Gedung SMK Nusantara Jaya"
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d1f3c] to-[#1a3a6b]" />
      )}

      {/* Dark overlay gradient - more opaque at bottom */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/20" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20 pt-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-400 text-amber-900 px-4 py-1.5 rounded text-xs font-black uppercase tracking-widest mb-6">
            🎓 Penerimaan Siswa Baru 2024/2025
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6">
            School of <br />
            <span className="text-amber-400">Digital Era.</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
            {tenantName || "SMK Nusantara Jaya"} — sekolah kejuruan unggulan bidang teknologi informasi & komunikasi dengan fasilitas modern dan tenaga pengajar berpengalaman.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-400 text-amber-900 font-black text-base rounded hover:bg-amber-300 transition-colors shadow-lg"
            >
              Daftar Sekarang <ArrowRight size={18} />
            </Link>
            <Link
              href="#about"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-base rounded border border-white/30 hover:bg-white/20 transition-colors"
            >
              <Play size={16} className="fill-white" /> Lihat Video Profil
            </Link>
          </div>

          {/* Quick facts */}
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              "Akreditasi A",
              "Gedung Sendiri",
              "BKK Aktif",
              "Mitra Industri 45+",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle size={15} className="text-amber-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom decorative strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-400" />
    </section>
  );
}
