"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import { Dumbbell, Music, Code, Camera, BookOpen, Sword, Heart, Globe, Clock } from "lucide-react";

const activities = [
  { icon: Code,     name: "Programming Club",       desc: "Pengembangan aplikasi, web, dan competitive programming bersama mentor berpengalaman.", schedule: "Selasa & Kamis · 15.00–17.00", category: "Teknologi",    bg: "#e8f0f8", ic: "#1e3a55" },
  { icon: Camera,   name: "Fotografi & Videografi",  desc: "Belajar teknik pengambilan gambar, editing video, dan produksi konten kreatif.",        schedule: "Rabu · 14.00–16.00",           category: "Seni",         bg: "#fdf0f3", ic: "#c05c6a" },
  { icon: Music,    name: "Paduan Suara",             desc: "Mengembangkan kemampuan vokal dan kerja sama tim melalui seni musik paduan suara.",     schedule: "Senin · 14.00–16.00",          category: "Seni",         bg: "#f3e8f8", ic: "#7a3a8e" },
  { icon: Dumbbell, name: "Futsal",                  desc: "Olahraga tim yang melatih kerjasama, stamina, dan sportivitas antar siswa.",             schedule: "Sabtu · 07.00–09.00",          category: "Olahraga",     bg: "#e0f5f3", ic: "#1a7872" },
  { icon: Sword,    name: "Pramuka",                 desc: "Pembentukan karakter, kepemimpinan, dan keterampilan bertahan hidup.",                   schedule: "Jumat · 14.00–16.00",          category: "Kepemimpinan", bg: "#fdf3dc", ic: "#c5892a" },
  { icon: Heart,    name: "PMR (Palang Merah)",       desc: "Pelatihan pertolongan pertama, donor darah, dan kepedulian sosial remaja.",             schedule: "Sabtu · 09.00–11.00",          category: "Sosial",       bg: "#f8ece8", ic: "#c05c3a" },
  { icon: Globe,    name: "English Club",             desc: "Meningkatkan kemampuan bahasa Inggris melalui diskusi, debate, dan presentasi.",        schedule: "Rabu · 13.00–15.00",           category: "Bahasa",       bg: "#eaf8e8", ic: "#1a7255" },
  { icon: BookOpen, name: "Karya Ilmiah",             desc: "Penelitian, penulisan ilmiah, dan persiapan lomba sains tingkat nasional.",             schedule: "Kamis · 13.00–15.00",          category: "Akademik",     bg: "#e8eef8", ic: "#3a5ea8" },
];

export default function ExtracurricularPage() {
  return (
    <main className="min-h-screen" style={{ background: "#f4f7fb" }}>
      <Navbar />
      <PageHeader
        title="Ekstrakurikuler"
        subtitle="Kembangkan bakat dan minat Anda di luar jam pelajaran bersama komunitas aktif SMK Nusantara Jaya."
        accent="Program & Kegiatan"
        breadcrumbs={[{ label: "Program" }, { label: "Ekstrakurikuler" }]}
        variant="teal"
      />

      {/* Activities Grid */}
      <section className="py-16" style={{ background: "#f4f7fb" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl md:text-3xl font-black" style={{ color: "#1a2535" }}>
              Pilihan Ekstrakurikuler
            </h2>
            <p className="text-sm mt-2" style={{ color: "#8295a8" }}>
              Tersedia {activities.length} kegiatan aktif yang bisa diikuti seluruh siswa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 stagger animate-slide-up">
            {activities.map((act, i) => {
              const Icon = act.icon;
              return (
                <div
                  key={i}
                  className="card overflow-hidden group"
                  style={{ background: "#fff" }}
                >
                  {/* Card header */}
                  <div
                    className="p-5 flex items-center gap-3 transition-all duration-300"
                    style={{ background: act.bg }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                      style={{ background: act.ic }}
                    >
                      <Icon size={19} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[13px] leading-snug" style={{ color: "#1a2535" }}>{act.name}</h3>
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: act.ic }}
                      >
                        {act.category}
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5">
                    <p className="text-xs leading-relaxed mb-4" style={{ color: "#5a6a7a" }}>{act.desc}</p>
                    <div
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5"
                      style={{ background: "#f4f7fb" }}
                    >
                      <Clock size={12} style={{ color: "#8295a8" }} />
                      <p className="text-[11.5px] font-semibold" style={{ color: "#364558" }}>{act.schedule}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-14 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1e3a55, #1a7872)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        />
        <div className="relative z-10 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black text-white mb-2">Tertarik Bergabung?</h2>
          <p className="text-sm mb-7" style={{ color: "rgba(255,255,255,0.6)" }}>
            Daftarkan diri sebagai siswa SMK Nusantara Jaya dan ikuti berbagai kegiatan seru ini.
          </p>
          <a
            href="/register"
            className="inline-flex items-center gap-2 px-7 py-3.5 font-bold text-sm rounded-xl transition-opacity"
            style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
          >
            Daftar Sekarang
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
