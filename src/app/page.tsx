"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Majors from "@/components/home/Majors";
import Steps from "@/components/home/Steps";
import type { Tenant, Major, SchoolProfile } from "@/types";
import {
  Target, Eye, Users, Award, Building2,
  BookOpen, ArrowRight, Quote, Newspaper, Laptop,
  CheckCircle, TrendingUp, Handshake,
} from "lucide-react";

/* ── Placeholder data ────────────────────────────────── */
const newsPlaceholder = [
  { id: 1, date: "20 Feb 2025", category: "Prestasi",   title: "Siswa SMK Nusantara Raih Juara 1 LKS IT Software Solution Tingkat Nasional" },
  { id: 2, date: "15 Feb 2025", category: "Kegiatan",   title: "PPDB Gelombang 1 Tahun Ajaran 2025/2026 Resmi Dibuka" },
  { id: 3, date: "10 Feb 2025", category: "Informasi",  title: "Jadwal UKK Semester Genap 2024/2025 Telah Ditetapkan" },
  { id: 4, date: "05 Feb 2025", category: "Kerjasama",  title: "MoU SMK Nusantara & PT Telkom Indonesia: Perluas Kerjasama Industri" },
];

const catColor: Record<string, { bg: string; text: string }> = {
  Prestasi:  { bg: "#fdf3dc", text: "#c5892a" },
  Kegiatan:  { bg: "#e8f0f8", text: "#1e3a55" },
  Informasi: { bg: "#e0f5f3", text: "#1a7872" },
  Kerjasama: { bg: "#f3e8f8", text: "#7a3a8e" },
};

const stats = [
  { icon: Users,     value: "1.200+", label: "Siswa Aktif"     },
  { icon: Award,     value: "Akreditasi A", label: "BAN-S/M"  },
  { icon: Handshake, value: "45+",   label: "Mitra Industri"   },
  { icon: TrendingUp,value: "95%",   label: "Lulusan Terserap" },
];

/* ── Helper button component ─────────────────────────── */
function NavyBtn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-6 py-3 font-bold text-sm text-white rounded-xl transition-opacity"
      style={{ background: "linear-gradient(135deg, #1e3a55, #2a5073)" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
    >
      {children}
    </Link>
  );
}

/* ── Main Page ───────────────────────────────────────── */
export default function Home() {
  const [data, setData] = useState<{
    tenant: Tenant | null;
    majors: Major[];
    profile: SchoolProfile | null;
  }>({ tenant: null, majors: [], profile: null });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";
        const [tenantRes, majorsRes] = await Promise.all([
          api.get(`/${tenantId}/public/school-profile`),
          api.get(`/${tenantId}/public/majors`),
        ]);
        setData({
          tenant:  tenantRes.data.tenant,
          profile: tenantRes.data.profile,
          majors:  majorsRes.data.data || [],
        });
      } catch {
        // Backend offline or unreachable — page shows with placeholder data
        // (not an app error, don't show dev overlay)
      }
    };
    fetchData();
  }, []);

  return (
    <main className="min-h-screen" style={{ background: "#f4f7fb" }}>
      <Navbar />
      <Hero tenantName={data.tenant?.name} />

      {/* ══ Stats Strip ══════════════════════════════════ */}
      <div style={{ background: "linear-gradient(90deg, #1e3a55 0%, #1a3d52 50%, #1a7872 100%)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="py-8 px-6 text-center group">
                  <Icon size={22} className="mx-auto mb-2.5 transition-transform group-hover:scale-110" style={{ color: "#d9a44a" }} />
                  <p className="text-xl font-black text-white">{s.value}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ══ Sambutan Kepala Sekolah ═══════════════════════ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* Image side */}
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-xl" style={{ aspectRatio: "4/3" }}>
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg, #1e3a55 0%, #1a7872 100%)" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Building2 size={64} style={{ color: "rgba(255,255,255,0.15)" }} />
                </div>
                {/* Overlay text */}
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: "linear-gradient(to top, rgba(15,30,46,0.9), transparent)" }}>
                  <p className="text-white font-black text-lg">SMK Nusantara Jaya</p>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>Pusat Keunggulan Teknologi</p>
                </div>
              </div>
              {/* Floating badge */}
              <div
                className="absolute -top-4 -right-4 px-4 py-2.5 rounded-xl shadow-xl"
                style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}
              >
                <p className="text-xs font-black">🏆 Akreditasi A</p>
              </div>
              <div
                className="absolute -bottom-4 -left-4 px-5 py-3 rounded-xl shadow-xl"
                style={{ background: "#fff", border: "1px solid #dde6ef" }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#8295a8" }}>Berdiri Sejak</p>
                <p className="font-black text-lg" style={{ color: "#1e3a55" }}>Tahun 2002</p>
              </div>
            </div>

            {/* Text side */}
            <div className="order-1 lg:order-2">
              <div className="section-divider" />
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#1a7872" }}>Sambutan Kepala Sekolah</p>
              <h2 className="text-3xl md:text-4xl font-black leading-tight mb-6" style={{ color: "#1a2535" }}>
                Mencetak Generasi<br />
                <span className="text-gradient-navy">Kompeten & Berdaya Saing</span>
              </h2>

              {/* Quote */}
              <div className="relative pl-5 mb-7 border-l-4 rounded-r-lg py-4 pr-4" style={{ borderColor: "#c5892a", background: "#fdf9f0" }}>
                <Quote size={20} className="absolute -top-2 -left-2" style={{ color: "#c5892a", background: "#fdf9f0" }} />
                <p className="text-sm leading-relaxed italic" style={{ color: "#5a6a7a" }}>
                  "{data.profile?.vision || "Kami berkomitmen menghadirkan pendidikan vokasi terbaik yang mampu menjawab tantangan industri masa kini dan masa depan. Setiap siswa adalah investasi bangsa yang kami jaga dengan penuh dedikasi."}"
                </p>
                <p className="text-xs font-bold mt-3" style={{ color: "#364558" }}>— Drs. Budi Santoso, M.Pd. · Kepala Sekolah</p>
              </div>

              {/* Visi Misi cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  {
                    icon: Eye,    color: "#e8f0f8", iconColor: "#1e3a55",
                    title: "Visi",
                    body: data.profile?.vision || "Menjadi SMK unggulan yang menghasilkan lulusan berkarakter, kompeten, dan berdaya saing global.",
                  },
                  {
                    icon: Target, color: "#e0f5f3", iconColor: "#1a7872",
                    title: "Misi",
                    body: "Menyelenggarakan pendidikan kejuruan berkualitas berbasis kompetensi dan karakter.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-xl p-4" style={{ background: item.color }}>
                      <div className="flex items-center gap-2 mb-2">
                        <Icon size={16} style={{ color: item.iconColor }} />
                        <p className="font-bold text-sm" style={{ color: item.iconColor }}>{item.title}</p>
                      </div>
                      <p className="text-xs leading-relaxed line-clamp-3" style={{ color: "#5a6a7a" }}>{item.body}</p>
                    </div>
                  );
                })}
              </div>

              <NavyBtn href="/about">Profil Lengkap Sekolah <ArrowRight size={16} /></NavyBtn>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Keunggulan ════════════════════════════════════ */}
      <section className="py-16" style={{ background: "#f4f7fb" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-divider mx-auto" />
            <h2 className="text-2xl md:text-3xl font-black" style={{ color: "#1a2535" }}>Mengapa Memilih Kami?</h2>
            <p className="text-sm mt-2" style={{ color: "#8295a8" }}>Keunggulan nyata yang membedakan kami dari sekolah lainnya</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger animate-slide-up">
            {[
              { icon: BookOpen,    color: "#e8f0f8", icolor: "#1e3a55", title: "Kurikulum Industri",    body: "Dirancang bersama 45+ mitra industri terkemuka. Relevan, mutakhir, dan siap kerja." },
              { icon: Award,       color: "#fdf3dc", icolor: "#c5892a", title: "Akreditasi A (Unggul)", body: "Pengakuan resmi dari BAN-S/M sebagai sekolah dengan standar mutu tertinggi." },
              { icon: Laptop,      color: "#e0f5f3", icolor: "#1a7872", title: "Lab Modern",            body: "Fasilitas laboratorium teknologi terkini yang diperbarui setiap tahun ajaran baru." },
              { icon: Users,       color: "#f3e8f8", icolor: "#7a3a8e", title: "Guru Bersertifikasi",   body: "Tenaga pengajar berpengalaman dengan sertifikasi nasional & internasional." },
              { icon: CheckCircle, color: "#e8f8e8", icolor: "#167a55", title: "Sertifikasi Siswa",    body: "Lulusan mendapat sertifikat BNSP, Cisco, Microsoft, dan Google yang diakui industri." },
              { icon: TrendingUp,  color: "#f8ece8", icolor: "#c05c3a", title: "95% Terserap Industri",body: "Rekam jejak lulusan yang terserap di perusahaan nasional dan multinasional." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="card p-6 flex gap-4" style={{ background: "#fff" }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.color }}>
                    <Icon size={20} style={{ color: item.icolor }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1.5" style={{ color: "#1a2535" }}>{item.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "#8295a8" }}>{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ Majors ════════════════════════════════════════ */}
      <section style={{ background: "#ffffff" }}>
        <Majors majors={data.majors} />
      </section>

      {/* ══ Steps ═════════════════════════════════════════ */}
      <section style={{ background: "#f4f7fb" }}>
        <Steps />
      </section>

      {/* ══ Berita Terbaru ════════════════════════════════ */}
      <section className="py-20" style={{ background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="section-divider" />
              <h2 className="text-2xl md:text-3xl font-black" style={{ color: "#1a2535" }}>Berita Terbaru</h2>
              <p className="text-sm mt-1" style={{ color: "#8295a8" }}>Informasi terkini seputar kegiatan dan prestasi sekolah</p>
            </div>
            <Link
              href="/news"
              className="shrink-0 inline-flex items-center gap-2 text-sm font-bold transition-colors"
              style={{ color: "#1e3a55" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c5892a")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#1e3a55")}
            >
              <Newspaper size={15} /> Semua Berita
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 stagger animate-slide-up">
            {newsPlaceholder.map((item) => {
              const cc = catColor[item.category] || { bg: "#f4f7fb", text: "#5a6a7a" };
              return (
                <article key={item.id} className="card overflow-hidden group" style={{ background: "#fff" }}>
                  {/* Thumbnail */}
                  <div
                    className="h-40 flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #1e3a55, #2a5073)" }}
                  >
                    <Newspaper size={32} style={{ color: "rgba(255,255,255,0.18)" }} />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ background: cc.bg, color: cc.text }}
                      >
                        {item.category}
                      </span>
                      <span className="text-[11px]" style={{ color: "#8295a8" }}>{item.date}</span>
                    </div>
                    <h3
                      className="font-bold text-[13.5px] leading-snug mb-4 line-clamp-3 transition-colors"
                      style={{ color: "#1a2535" }}
                    >
                      {item.title}
                    </h3>
                    <Link
                      href="/news"
                      className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors"
                      style={{ color: "#1e3a55" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#c5892a")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#1e3a55")}
                    >
                      Baca Selengkapnya <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ CTA Banner ════════════════════════════════════ */}
      <section className="relative overflow-hidden py-20" style={{ background: "linear-gradient(135deg, #1e3a55 0%, #0d2a42 60%, #1a3a55 100%)" }}>
        {/* Dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />
        {/* Glow */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(197,137,42,0.15) 0%, transparent 70%)" }} />
        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: "linear-gradient(90deg, #c5892a, #e8b84a, #1a7872)" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#c5892a" }}>PPDB 2024/2025</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
            Daftarkan Dirimu Sekarang<br />
            <span style={{ color: "#d9a44a" }}>Sebelum Kuota Penuh!</span>
          </h2>
          <p className="text-sm md:text-base mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
            Bergabunglah bersama ribuan siswa berprestasi di SMK Nusantara Jaya dan raih masa depan karier yang cerah di industri teknologi.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 font-bold text-sm rounded-xl transition-opacity"
              style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              <ArrowRight size={16} /> Mulai Pendaftaran
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-4 font-bold text-sm rounded-xl transition-all"
              style={{ background: "rgba(255,255,255,0.10)", color: "#fff", border: "1.5px solid rgba(255,255,255,0.2)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.18)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.10)"; }}
            >
              <BookOpen size={16} /> Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
