"use client";

import { Cpu, Code2, Camera, Calculator, Briefcase, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Major } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  TKJ: Cpu,
  RPL: Code2,
  MM: Camera,
  AKL: Calculator,
  OTKP: Briefcase,
};

const fallbackMajors = [
  { id: 1, name: "Teknik Komputer & Jaringan", code: "TKJ", description: "Mempelajari instalasi jaringan, konfigurasi server, dan pemeliharaan perangkat komputer.", quota: 36 },
  { id: 2, name: "Rekayasa Perangkat Lunak", code: "RPL", description: "Mengembangkan aplikasi web, mobile, dan desktop untuk kebutuhan bisnis modern.", quota: 36 },
  { id: 3, name: "Multimedia", code: "MM", description: "Berkarya di bidang desain grafis, animasi, videografi, dan konten digital.", quota: 36 },
];

export default function Majors({ majors }: { majors: Major[] }) {
  const displayMajors = majors.length > 0 ? majors : fallbackMajors;

  return (
    <section id="majors" className="py-20 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="section-divider" />
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">Program Keahlian</h2>
            <p className="text-gray-600 mt-2 max-w-xl text-base">
              Pilih jurusan yang sesuai dengan minat dan bakat Anda. Semua program didukung fasilitas lengkap dan guru berpengalaman.
            </p>
          </div>
          <Link
            href="/majors"
            className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800 border border-blue-200 hover:border-blue-400 px-5 py-2.5 rounded-md transition-colors"
          >
            Lihat Semua Jurusan <ChevronRight size={16} />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayMajors.map((major) => {
            const Icon = iconMap[major.code] || Cpu;
            return (
              <div
                key={major.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Card Header */}
                <div className="bg-blue-700 p-6 group-hover:bg-blue-800 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-white">
                      <Icon size={26} />
                    </div>
                    <span className="bg-amber-400 text-amber-900 text-xs font-black px-3 py-1 rounded">
                      {major.code}
                    </span>
                  </div>
                  <h3 className="text-white font-black text-xl leading-snug">{major.name}</h3>
                </div>

                {/* Card Body */}
                <div className="p-6 bg-white">
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {major.description || `Program keahlian ${major.name} membekali siswa dengan kompetensi teknis dan soft skills yang selaras dengan kebutuhan industri saat ini.`}
                  </p>
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/majors/${major.code?.toLowerCase()}`}
                      className="text-sm font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
                    >
                      Selengkapnya <ChevronRight size={15} />
                    </Link>
                    {(major as any).quota && (
                      <span className="text-xs text-gray-400 font-medium">Kuota: {(major as any).quota} siswa</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
