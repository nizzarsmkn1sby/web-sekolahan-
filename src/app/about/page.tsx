"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import type { Tenant, SchoolProfile } from "@/types";
import { Target, Eye, Users, Building2, Award, BookOpen, Layers } from "lucide-react";

const teachers = [
  { name: "Drs. Budi Santoso, M.Pd.", role: "Kepala Sekolah", subject: "Manajemen Pendidikan" },
  { name: "Siti Rahayu, S.Kom.", role: "Waka Kurikulum", subject: "Pemrograman Web" },
  { name: "Andi Prasetyo, S.T.", role: "Waka Kesiswaan", subject: "Jaringan Komputer" },
  { name: "Dewi Kusuma, S.Pd.", role: "Guru Produktif", subject: "Multimedia & Desain" },
  { name: "Rudi Hermawan, S.T.", role: "Guru Produktif", subject: "Teknik Jaringan" },
  { name: "Fitri Handayani, S.Pd.", role: "Guru Normatif", subject: "Bahasa Indonesia" },
];

const structure = [
  { level: "Kepala Sekolah", name: "Drs. Budi Santoso, M.Pd." },
  { level: "Waka Kurikulum", name: "Siti Rahayu, S.Kom." },
  { level: "Waka Kesiswaan", name: "Andi Prasetyo, S.T." },
  { level: "Waka Humas", name: "Eko Widodo, S.E." },
  { level: "Waka Sarana", name: "Wahyu Nugroho, S.T." },
];

export default function AboutPage() {
  const [data, setData] = useState<{ tenant: Tenant | null; profile: SchoolProfile | null }>({ tenant: null, profile: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";
        const res = await api.get(`/${tenantId}/public/school-profile`);
        setData({ tenant: res.data.tenant, profile: res.data.profile });
      } catch { /* backend offline — show with placeholder data */ }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#f4f7fb" }}>
      <div className="w-9 h-9 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: "#1e3a55", borderTopColor: "transparent" }} />
    </div>
  );

  return (
    <main className="min-h-screen" style={{ background: "#f4f7fb" }}>
      <Navbar />
      <PageHeader
        title={`Tentang ${data.tenant?.name || "SMK Nusantara Jaya"}`}
        subtitle="Mengenal lebih dekat sejarah, visi, misi, dan keunggulan sekolah kami dalam mencetak generasi unggul."
        accent="Profil Sekolah"
        breadcrumbs={[{ label: "Tentang Kami" }, { label: "Profil Sekolah" }]}
      />

      {/* Sejarah & Foto */}
      <section className="py-16" style={{ background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-divider" />
              <h2 className="text-2xl md:text-3xl font-black mb-5" style={{ color: "#1a2535" }}>Sejarah Singkat</h2>
              <div className="space-y-4 text-sm leading-relaxed" style={{ color: "#5a6a7a" }}>
                <p>{data.tenant?.description || "Didirikan pada tahun 2002, SMK Nusantara Jaya hadir untuk memberikan pendidikan vokasi berkualitas di bidang teknologi informasi dan komunikasi."}</p>
                <p>Selama lebih dari dua dekade, kami telah meluluskan ribuan siswa yang kini telah sukses bekerja di berbagai industri teknologi ternama maupun melanjutkan pendidikan ke perguruan tinggi.</p>
                <p>Dengan dukungan fasilitas modern, tenaga pengajar bersertifikasi, dan kemitraan dengan 45+ perusahaan industri, SMK Nusantara Jaya terus berkomitmen untuk mencetak SDM unggul dan kompetitif.</p>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-xl overflow-hidden shadow-xl">
                <div className="w-full h-80 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1e3a55, #1a7872)" }}>
                  <Building2 size={56} style={{ color: "rgba(255,255,255,0.15)" }} />
                </div>
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg text-xs font-black shadow" style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}>🏆 Akreditasi A</div>
                <div className="absolute -bottom-5 left-5 bg-white rounded-lg shadow-xl px-5 py-3" style={{ borderLeft: "3px solid #1a7872" }}>
                  <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: "#8295a8" }}>Berdiri sejak</p>
                  <p className="font-black text-lg" style={{ color: "#1e3a55" }}>Tahun 2002</p>
                </div>
              </div>{/* inner rounded div */}
            </div>{/* relative outer */}
          </div>{/* grid */}
        </div>{/* container */}
      </section>

      {/* Stats */}
      <div style={{ background: "linear-gradient(90deg, #1e3a55 0%, #1a3d52 50%, #1a7872 100%)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {[
              { icon: Users,     value: "50+",  label: "Tenaga Pendidik" },
              { icon: Building2, value: "30+",  label: "Ruang Kelas" },
              { icon: Award,     value: "95%",  label: "Lulusan Terserap" },
              { icon: BookOpen,  value: "10+",  label: "Laboratorium" },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="py-7 px-6 text-center">
                  <Icon size={20} className="mx-auto mb-2" style={{ color: "#d9a44a" }} />
                  <p className="text-2xl font-black text-white">{s.value}</p>
                  <p className="text-[10px] font-semibold mt-1 uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Visi Misi */}
      <section id="vision" className="py-16" style={{ background: "#f4f7fb" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 text-center">
            <div className="section-divider mx-auto" />
            <h2 className="text-2xl md:text-3xl font-black" style={{ color: "#1a2535" }}>Visi & Misi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-7" style={{ border: "1px solid #dde6ef", boxShadow: "0 4px 24px rgba(30,58,85,0.07)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "#e8f0f8" }}>
                <Eye size={20} style={{ color: "#1e3a55" }} />
              </div>
              <h3 className="font-black text-lg mb-3" style={{ color: "#1a2535" }}>Visi</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#5a6a7a" }}>{data.profile?.vision || "Menjadi SMK unggulan yang menghasilkan lulusan berkarakter, kompeten, dan berdaya saing global di era industri 4.0."}</p>
            </div>
            <div className="rounded-xl p-7" style={{ background: "linear-gradient(135deg, #1e3a55, #1a7872)", border: "1px solid #1e3a55", boxShadow: "0 4px 24px rgba(30,58,85,0.2)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(255,255,255,0.15)" }}>
                <Target size={20} className="text-white" />
              </div>
              <h3 className="font-black text-white text-lg mb-3">Misi</h3>
              <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "rgba(255,255,255,0.7)" }}>{data.profile?.mission || "1. Menyelenggarakan pendidikan kejuruan berkualitas\n2. Mengembangkan kompetensi teknis dan karakter siswa\n3. Membangun kerjasama strategis dengan dunia industri\n4. Mewujudkan lulusan siap kerja dan berjiwa wirausaha"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur */}
      <section id="structure" className="py-16" style={{ background: "#ffffff" }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl font-black" style={{ color: "#1a2535" }}>Struktur Sekolah</h2>
          </div>
          <div className="space-y-2.5">
            {structure.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-xl transition-all"
                style={{ border: "1px solid #dde6ef", background: "#fff" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#f4f7fb"; (e.currentTarget as HTMLElement).style.borderColor = "#1e3a55"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#fff"; (e.currentTarget as HTMLElement).style.borderColor = "#dde6ef"; }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: i === 0 ? "linear-gradient(135deg, #1e3a55, #1a7872)" : "#e8f0f8" }}>
                  <Layers size={16} style={{ color: i === 0 ? "#fff" : "#1e3a55" }} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#8295a8" }}>{s.level}</p>
                  <p className="font-bold text-sm" style={{ color: "#1a2535" }}>{s.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profil Guru */}
      <section id="teachers" className="py-16" style={{ background: "#f4f7fb" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl font-black" style={{ color: "#1a2535" }}>Profil Guru</h2>
            <p className="text-sm mt-1" style={{ color: "#8295a8" }}>Tenaga pengajar berpengalaman dan bersertifikasi di bidangnya.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 stagger animate-slide-up">
            {teachers.map((t, i) => (
              <div key={i} className="card bg-white p-5 text-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 text-white font-black text-lg"
                  style={{ background: i % 2 === 0 ? "linear-gradient(135deg, #1e3a55, #2a5073)" : "linear-gradient(135deg, #1a7872, #2a9589)" }}
                >
                  {t.name.charAt(0)}
                </div>
                <p className="font-bold text-xs leading-snug mb-1" style={{ color: "#1a2535" }}>{t.name}</p>
                <p className="text-[11px] font-bold mb-1" style={{ color: "#c5892a" }}>{t.role}</p>
                <p className="text-[10.5px]" style={{ color: "#8295a8" }}>{t.subject}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prestasi */}
      <section id="achievement" className="py-16" style={{ background: "#ffffff" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl font-black" style={{ color: "#1a2535" }}>Prestasi Unggulan</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger animate-slide-up">
            {[
              { year: "2024", title: "Juara 1 LKS IT Software Solution", level: "Tingkat Nasional",      bg: "linear-gradient(135deg, #c5892a, #d9a44a)" },
              { year: "2024", title: "Juara 2 Olimpiade Matematika SMK",  level: "Tingkat Provinsi",      bg: "linear-gradient(135deg, #1e3a55, #2a5073)" },
              { year: "2023", title: "Juara 1 Futsal Antar SMK",           level: "Tingkat Kabupaten",    bg: "linear-gradient(135deg, #1a7872, #2a9589)" },
              { year: "2023", title: "Sekolah Adiwiyata Mandiri",          level: "Penghargaan Nasional", bg: "linear-gradient(135deg, #167a55, #2a9889)" },
              { year: "2023", title: "Juara 1 Desain Grafis LKS",          level: "Tingkat Provinsi",      bg: "linear-gradient(135deg, #7a3a8e, #9a5aae)" },
              { year: "2022", title: "Akreditasi A (Unggul) BAN-S/M",      level: "Nasional",             bg: "linear-gradient(135deg, #c05c3a, #d97a5a)" },
            ].map((p, i) => (
              <div key={i} className="card flex gap-4 p-5">
                <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-xs text-center leading-tight" style={{ background: p.bg }}>
                  {p.year}
                </div>
                <div>
                  <p className="font-bold text-sm leading-snug" style={{ color: "#1a2535" }}>{p.title}</p>
                  <p className="text-xs font-semibold mt-1" style={{ color: "#1a7872" }}>{p.level}</p>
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
