"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import type { News } from "@/types";
import { Calendar, ArrowRight, Search, ChevronRight, Newspaper } from "lucide-react";
import Link from "next/link";

export default function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";
        const res = await api.get(`/${tenantId}/public/news`);
        setNews(res.data.data || []);
      } catch (error) {
        console.warn("[News] Backend offline — showing placeholder data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Fallback news if API returns empty
  const displayNews = news.length > 0 ? news : [
    {
      id: 1,
      title: "Penerimaan Siswa Baru Tahun Ajaran 2024/2025 Dibuka",
      slug: "ppdb-2024-dibuka",
      summary: "Segera daftarkan diri Anda dan raih masa depan gemilang bersama SMK Nusantara Jaya.",
      published_at: "2024-01-02",
      image_path: null,
      content: "",
    },
    {
      id: 2,
      title: "Siswa RPL Berhasil Meraih Juara 1 Lomba Web Design Nasional",
      slug: "juara-web-design",
      summary: "Prestasi membanggakan kembali diraih oleh tim pengembang aplikasi SMK Nusantara Jaya.",
      published_at: "2023-12-15",
      image_path: null,
      content: "",
    },
    {
      id: 3,
      title: "Kunjungan Industri ke Jakarta Smart City dan Google Indonesia",
      slug: "kunjungan-industri",
      summary: "Mengenalkan dunia kerja digital sejak dini bagi siswa kelas XI program keahlian TKJ.",
      published_at: "2023-11-20",
      image_path: null,
      content: "",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[#1a3a6b] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        title="Berita Terbaru"
        subtitle="Update terbaru seputar kegiatan sekolah, prestasi siswa, dan informasi PPDB."
        accent="Informasi & Berita"
        breadcrumbs={[{ label: "Informasi" }, { label: "Berita Terbaru" }]}
      />

      {/* Blog Listing */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content: News Grid */}
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayNews.map((item, idx) => (
                  <article 
                    key={item.id}
                    className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="h-44 bg-linear-to-br from-[#1a3a6b] to-[#2a5298] flex items-center justify-center overflow-hidden">
                      <Newspaper size={36} className="text-white/30" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-blue-100 text-blue-700 text-[11px] font-bold px-2.5 py-0.5 rounded">Kegiatan</span>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Calendar size={12} />
                          <span>{item.published_at}</span>
                        </div>
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm leading-snug mb-3 group-hover:text-[#1a3a6b] transition-colors line-clamp-3">
                        <Link href={`/news/${item.slug}`}>{item.title}</Link>
                      </h3>
                      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.summary}</p>
                      <Link 
                        href={`/news/${item.slug}`} 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a3a6b] hover:text-amber-600 transition-colors"
                      >
                        Baca Selengkapnya <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 pt-8">
                {[1,2,3].map(n => (
                  <button key={n} className={`w-10 h-10 rounded border text-sm font-bold transition-colors ${n===1 ? 'bg-[#1a3a6b] text-white border-[#1a3a6b]' : 'border-gray-200 text-gray-500 hover:border-[#1a3a6b] hover:text-[#1a3a6b]'}`}>{n}</button>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Search */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-[#1a3a6b] px-5 py-3">
                  <h4 className="font-bold text-white text-sm">Cari Berita</h4>
                </div>
                <div className="p-4">
                  <div className="relative">
                    <input type="text" placeholder="Kata kunci..." className="w-full border border-gray-200 rounded py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20 focus:border-[#1a3a6b]" />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                  </div>
                </div>
              </div>

              {/* Recent */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-[#1a3a6b] px-5 py-3">
                  <h4 className="font-bold text-white text-sm">Berita Terbaru</h4>
                </div>
                <div className="divide-y divide-gray-100">
                  {displayNews.slice(0,3).map((item) => (
                    <Link key={item.id} href={`/news/${item.slug}`} className="flex gap-3 p-4 hover:bg-gray-50 transition-colors group">
                      <div className="w-14 h-14 bg-[#1a3a6b]/10 rounded shrink-0 flex items-center justify-center">
                        <Newspaper size={18} className="text-[#1a3a6b]" />
                      </div>
                      <div>
                        <p className="text-[12.5px] font-semibold text-gray-800 group-hover:text-[#1a3a6b] leading-snug line-clamp-2">{item.title}</p>
                        <p className="text-[11px] text-gray-400 mt-1">{item.published_at}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-[#1a3a6b] px-5 py-3">
                  <h4 className="font-bold text-white text-sm">Kategori</h4>
                </div>
                <div className="divide-y divide-gray-100">
                  {["Pengumuman","Kegiatan Sekolah","Prestasi Siswa","Info PPDB","Wawasan Jurusan"].map((cat) => (
                    <button key={cat} className="w-full flex items-center justify-between px-5 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#1a3a6b] transition-colors">
                      <span className="font-medium">{cat}</span>
                      <ChevronRight size={14} className="text-gray-300" />
                    </button>
                  ))}
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
