"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import type { Major } from "@/types";
import { Cpu, Code, Camera, Calculator, Monitor, BookOpen, Clock, Briefcase, ArrowRight } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  TKJ: Cpu, RPL: Code, MM: Camera, AKL: Calculator, OTKP: Monitor,
};

export default function MajorsPage() {
  const [majors, setMajors] = useState<Major[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";
        const res = await api.get(`/${tenantId}/public/majors`);
        setMajors(res.data.data);
      } catch { /* backend offline — show with placeholder data */ }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-10 h-10 border-4 border-[#1a3a6b] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        title="Profil Jurusan"
        subtitle="Temukan program keahlian yang sesuai dengan minat dan bakatmu. Kurikulum berbasis industri dengan fasilitas lab modern."
        accent="Program Keahlian"
        breadcrumbs={[{ label: "Program" }, { label: "Profil Jurusan" }]}
      />

      {/* Majors Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl md:text-3xl font-black text-gray-900">Program Keahlian Kami</h2>
            <p className="text-gray-500 text-sm mt-1">Semua jurusan telah terakreditasi dan bermitra dengan industri nasional.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(majors.length > 0 ? majors : [
              { id: 1, code: "TKJ", name: "Teknik Komputer & Jaringan", description: "Mempelajari infrastruktur jaringan, keamanan sistem, dan cloud computing untuk mempersiapkan teknisi jaringan handal." },
              { id: 2, code: "RPL", name: "Rekayasa Perangkat Lunak", description: "Mengembangkan kemampuan pemrograman, desain sistem, dan pengembangan aplikasi mobile & web." },
              { id: 3, code: "MM",  name: "Multimedia",                description: "Kompetensi di bidang desain grafis, animasi, produksi video, dan fotografi profesional." },
            ] as Major[]).map((major) => {
              const Icon = iconMap[major.code] || BookOpen;
              return (
                <div key={major.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
                  {/* Card Header */}
                  <div className="bg-[#1a3a6b] p-5 flex items-center justify-between group-hover:bg-[#0d2650] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/15 rounded-md flex items-center justify-center">
                        <Icon size={20} className="text-white" />
                      </div>
                      <h3 className="font-bold text-white text-sm leading-snug">{major.name}</h3>
                    </div>
                    <span className="shrink-0 text-[11px] font-black bg-amber-400 text-amber-900 px-2.5 py-1 rounded">{major.code}</span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {major.description || `Program keahlian ${major.name} membekali siswa dengan keterampilan teknis dan soft skills yang dibutuhkan di dunia kerja saat ini.`}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="flex items-center gap-2 bg-gray-50 rounded px-3 py-2 border border-gray-100">
                        <Clock size={13} className="text-[#1a3a6b] shrink-0" />
                        <span className="text-[11.5px] font-semibold text-gray-600">3 Tahun</span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-50 rounded px-3 py-2 border border-gray-100">
                        <Briefcase size={13} className="text-[#1a3a6b] shrink-0" />
                        <span className="text-[11.5px] font-semibold text-gray-600">PKL Industri</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                      <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded">98% Terserap Industri</span>
                      <Link href="/register" className="flex items-center gap-1 text-xs font-bold text-[#1a3a6b] hover:text-amber-600 transition-colors">
                        Daftar <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 text-center">
            <div className="section-divider mx-auto" />
            <h2 className="text-2xl font-black text-gray-900">Standar Pendidikan Kami</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Kurikulum Industri", desc: "Materi pembelajaran disusun bersama praktisi dari perusahaan-perusahaan teknologi ternama." },
              { title: "Lab Modern",         desc: "Fasilitas praktikum lengkap dan terus diperbarui mengikuti perkembangan teknologi terkini." },
              { title: "Sertifikasi Resmi",  desc: "Lulusan dibekali sertifikat BNSP dan sertifikat vendor internasional (Cisco, Microsoft, Google)." },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-6 flex gap-4 hover:border-[#1a3a6b]/30 hover:shadow-sm transition-all">
                <div className="w-9 h-9 bg-[#1a3a6b] rounded-md flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1.5">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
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
