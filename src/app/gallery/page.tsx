"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import { ImageIcon } from "lucide-react";

const categories = ["Semua", "Kegiatan Belajar", "Prestasi", "Fasilitas", "Olahraga", "Seni"];

const gallery = [
  { id: 1, category: "Kegiatan Belajar", title: "Praktikum Jaringan Komputer",  aspect: "aspect-square", grad: "linear-gradient(135deg, #1e3a55, #2a5073)" },
  { id: 2, category: "Prestasi",         title: "Juara LKS Tingkat Provinsi",   aspect: "aspect-video",  grad: "linear-gradient(135deg, #c5892a, #d9a44a)" },
  { id: 3, category: "Fasilitas",        title: "Laboratorium Komputer Modern", aspect: "aspect-square", grad: "linear-gradient(135deg, #1a7872, #2a9589)" },
  { id: 4, category: "Olahraga",         title: "Turnamen Futsal Antar Kelas",  aspect: "aspect-video",  grad: "linear-gradient(135deg, #167a55, #2a9889)" },
  { id: 5, category: "Seni",             title: "Pentas Seni Akhir Tahun",      aspect: "aspect-square", grad: "linear-gradient(135deg, #7a3a8e, #9a5aae)" },
  { id: 6, category: "Kegiatan Belajar", title: "Seminar Kewirausahaan",        aspect: "aspect-square", grad: "linear-gradient(135deg, #1e3a55, #1a7872)" },
  { id: 7, category: "Fasilitas",        title: "Perpustakaan Digital",         aspect: "aspect-video",  grad: "linear-gradient(135deg, #c05c3a, #d97a5a)" },
  { id: 8, category: "Prestasi",         title: "Wisuda Angkatan 2024",         aspect: "aspect-square", grad: "linear-gradient(135deg, #0d2a42, #1e3a55)" },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen" style={{ background: "#f4f7fb" }}>
      <Navbar />
      <PageHeader
        title="Galeri Sekolah"
        subtitle="Dokumentasi kegiatan, fasilitas, dan momen berharga SMK Nusantara Jaya."
        accent="Foto & Dokumentasi"
        breadcrumbs={[{ label: "Informasi" }, { label: "Galeri" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10 animate-fade-in">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 text-sm font-semibold rounded-lg border transition-all"
                style={
                  cat === "Semua"
                    ? { background: "#1e3a55", color: "#fff", borderColor: "#1e3a55" }
                    : { background: "#fff", color: "#5a6a7a", borderColor: "#dde6ef" }
                }
                onMouseEnter={(e) => {
                  if (cat !== "Semua") {
                    (e.currentTarget as HTMLElement).style.borderColor = "#1e3a55";
                    (e.currentTarget as HTMLElement).style.color = "#1e3a55";
                  }
                }}
                onMouseLeave={(e) => {
                  if (cat !== "Semua") {
                    (e.currentTarget as HTMLElement).style.borderColor = "#dde6ef";
                    (e.currentTarget as HTMLElement).style.color = "#5a6a7a";
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 stagger animate-fade-in">
            {gallery.map((item, i) => (
              <div
                key={item.id}
                className={`${item.aspect} group relative rounded-xl overflow-hidden cursor-pointer`}
                style={{ boxShadow: "0 2px 12px rgba(30,58,85,0.10)" }}
              >
                {/* Background */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
                  style={{ background: item.grad }}
                >
                  <ImageIcon size={32} style={{ color: "rgba(255,255,255,0.2)" }} />
                </div>

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-end p-4 transition-all duration-300"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)";
                  }}
                >
                  <div
                    className="translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#d9a44a" }}>
                      {item.category}
                    </span>
                    <p className="text-white font-bold text-sm leading-snug mt-0.5">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
