"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import { Megaphone, CalendarDays } from "lucide-react";

const announcements = [
  { id: 1, date: "20 Feb 2025", category: "PPDB",     colorBg: "#fdf3dc", colorTxt: "#c5892a", title: "PPDB Gelombang 1 Tahun Ajaran 2025/2026 Resmi Dibuka",                    body: "Pendaftaran PPDB gelombang pertama resmi dibuka mulai tanggal 20 Februari 2025. Kuota terbatas, segera daftarkan diri Anda melalui sistem online." },
  { id: 2, date: "15 Feb 2025", category: "Akademik", colorBg: "#e8f0f8", colorTxt: "#1e3a55", title: "Jadwal Ujian Kompetensi Keahlian (UKK) Semester Genap 2024/2025",           body: "Ujian Kompetensi Keahlian akan dilaksanakan mulai 10 Maret 2025. Seluruh siswa kelas XII diwajibkan mengikuti UKK sesuai jadwal yang ditetapkan." },
  { id: 3, date: "10 Feb 2025", category: "Kegiatan", colorBg: "#e0f5f3", colorTxt: "#1a7872", title: "Libur Tahun Baru Islam 1447 H — Sekolah Diliburkan 1 Hari",                 body: "Dalam rangka peringatan Tahun Baru Islam 1447 H, sekolah akan diliburkan pada Senin, 10 Maret 2025. Aktivitas belajar kembali normal pada hari Selasa." },
  { id: 4, date: "05 Feb 2025", category: "Keuangan", colorBg: "#fdf0f3", colorTxt: "#c05c6a", title: "Batas Akhir Pembayaran SPP Bulan Februari 2025",                            body: "Mengingatkan seluruh orang tua/wali murid bahwa batas akhir pembayaran SPP bulan Februari adalah tanggal 15 Februari 2025." },
  { id: 5, date: "01 Feb 2025", category: "Prestasi", colorBg: "#f3e8f8", colorTxt: "#7a3a8e", title: "Selamat! Siswa SMK Nusantara Raih Juara 1 LKS Tingkat Provinsi",            body: "Tim siswa SMK Nusantara berhasil meraih Juara 1 dalam Lomba Kompetensi Siswa (LKS) bidang IT Software Solution tingkat Provinsi Jawa Timur." },
];

export default function AnnouncementPage() {
  return (
    <main className="min-h-screen" style={{ background: "#f4f7fb" }}>
      <Navbar />
      <PageHeader
        title="Pengumuman Sekolah"
        subtitle="Informasi resmi dan pengumuman terbaru dari SMK Nusantara Jaya."
        accent="Informasi Penting"
        breadcrumbs={[{ label: "Informasi" }, { label: "Pengumuman" }]}
      />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl font-black" style={{ color: "#1a2535" }}>Pengumuman Terbaru</h2>
            <p className="text-sm mt-1" style={{ color: "#8295a8" }}>{announcements.length} pengumuman aktif</p>
          </div>

          <div className="space-y-4 stagger animate-slide-up">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="card bg-white flex gap-0 overflow-hidden"
                style={{ background: "#fff" }}
              >
                {/* Left accent bar */}
                <div className="w-1.5 shrink-0 rounded-l-lg" style={{ background: a.colorTxt }} />

                <div className="flex-1 p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Megaphone size={13} style={{ color: a.colorTxt }} />
                      <span
                        className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                        style={{ background: a.colorBg, color: a.colorTxt }}
                      >
                        {a.category}
                      </span>
                    </div>
                    <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "#8295a8" }}>
                      <CalendarDays size={11} /> {a.date}
                    </span>
                  </div>
                  <h3 className="font-bold text-[14.5px] mb-2 leading-snug" style={{ color: "#1a2535" }}>{a.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#5a6a7a" }}>{a.body}</p>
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
