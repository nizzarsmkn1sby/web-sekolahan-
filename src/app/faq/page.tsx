"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import { HelpCircle, ChevronDown, MessageSquare, ArrowRight } from "lucide-react";

const faqs = [
  { q: "Apa saja syarat untuk mendaftar PPDB?",             a: "Calon siswa harus memiliki ijazah/SKHUN SMP/MTs atau sederajat, usia maksimal 21 tahun per 1 Juli tahun ajaran baru, dan mengisi formulir pendaftaran online secara lengkap." },
  { q: "Bagaimana cara mendaftar secara online?",           a: "Kunjungi halaman Daftar PPDB, buat akun dengan email aktif, lalu isi formulir biodata, data orang tua, dan pilih jurusan. Unggah berkas yang diperlukan dan selesaikan pembayaran biaya pendaftaran." },
  { q: "Berapa biaya pendaftaran PPDB?",                    a: "Biaya pendaftaran PPDB adalah Rp 150.000 (tidak dapat dikembalikan). Pembayaran dapat dilakukan melalui transfer bank atau virtual account yang tertera di dashboard pendaftaran." },
  { q: "Kapan pengumuman hasil seleksi?",                   a: "Pengumuman hasil seleksi akan disampaikan melalui dashboard akun pendaftaran dan website sekolah. Jadwal pengumuman mengikuti kalender PPDB yang ditetapkan." },
  { q: "Apakah ada jalur beasiswa atau keringanan biaya?",  a: "Ya, sekolah menyediakan jalur prestasi dengan keringanan biaya pendidikan bagi calon siswa berprestasi. Hubungi bagian TU sekolah untuk informasi lebih lanjut." },
  { q: "Jurusan apa saja yang tersedia?",                   a: "SMK Nusantara menyediakan beberapa program keahlian seperti TKJ, RPL, Multimedia, Akuntansi, dan Administrasi Perkantoran. Lihat halaman Profil Jurusan untuk detail lengkap." },
  { q: "Apakah ada asrama untuk siswa luar daerah?",        a: "Sekolah tidak menyediakan asrama resmi, namun bekerja sama dengan beberapa penyedia kost terdekat. Informasi lebih lanjut dapat dikonfirmasi ke bagian kesiswaan." },
  { q: "Bagaimana prosedur daftar ulang setelah diterima?", a: "Siswa yang dinyatakan diterima wajib melakukan daftar ulang dalam 3x24 jam setelah pengumuman dengan menyerahkan berkas asli dan membayar biaya daftar ulang." },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--c-bg)" }}>
      <Navbar />
      
      <PageHeader
        title="Pertanyaan Umum (FAQ)"
        subtitle="Temukan jawaban atas pertanyaan yang sering diajukan seputar PPDB dan kegiatan sekolah SMK Nusantara Jaya."
        accent="Bantuan & Informasi"
        breadcrumbs={[
          { label: "Hubungi Kami", href: "/contact" }, 
          { label: "FAQ Online" }
        ]}
        variant="teal"
      />

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          {/* Section Header */}
          <div className="mb-12 animate-slide-up">
            <div className="section-divider" />
            <h2 className="text-2xl md:text-3xl font-black mb-2" style={{ color: "var(--c-slate-900)" }}>
              FAQ PPDB & Sekolah
            </h2>
            <p className="text-sm md:text-base" style={{ color: "var(--c-slate-500)" }}>
              Klik pada pertanyaan untuk melihat jawaban detail yang Anda butuhkan.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3.5 stagger">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group overflow-hidden animate-slide-up"
                style={{
                  background: "var(--c-surface)",
                  border: "1px solid var(--c-border)",
                  borderRadius: "12px",
                  transition: "all 0.3s ease"
                }}
              >
                <summary
                  className="flex items-center justify-between px-6 py-5 cursor-pointer select-none list-none group-hover:bg-[#f8fafc] transition-colors"
                  style={{ color: "var(--c-slate-900)" }}
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "var(--c-teal-pale)" }}
                    >
                      <HelpCircle size={14} style={{ color: "var(--c-teal)" }} />
                    </div>
                    <span className="font-bold text-[14.5px] leading-snug md:text-base">
                      {faq.q}
                    </span>
                  </div>
                  <div 
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 ml-4 transition-all duration-300 group-open:rotate-180 group-open:bg-teal-50"
                    style={{ background: "#f4f7fb" }}
                  >
                    <ChevronDown size={14} style={{ color: "var(--c-slate-400)" }} />
                  </div>
                </summary>
                
                <div
                  className="px-6 pb-6 pt-2"
                  style={{ 
                    borderTop: "1px solid var(--c-border-soft)", 
                    background: "linear-gradient(to bottom, #fafcfe, #ffffff)" 
                  }}
                >
                  <div className="pl-10">
                    <p className="text-sm md:text-[14.5px] leading-relaxed" style={{ color: "var(--c-slate-700)" }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>

          {/* Contact CTA */}
          <div
            className="mt-16 p-8 md:p-10 rounded-2xl text-center relative overflow-hidden shadow-xl animate-fade-in"
            style={{ 
              background: "linear-gradient(135deg, var(--c-navy), #0d2a42)",
              animationDelay: "0.5s" 
            }}
          >
            {/* Animated Pattern Decor */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{ 
                backgroundImage: "radial-gradient(var(--c-gold) 1px, transparent 1px)", 
                backgroundSize: "24px 24px" 
              }}
            />
            
            <div className="relative z-10 max-w-lg mx-auto">
              <div 
                className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm"
                style={{ border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <MessageSquare size={32} className="text-white" />
              </div>
              
              <h3 className="text-xl md:text-2xl font-black text-white mb-3">
                Masih ada pertanyaan lain?
              </h3>
              <p className="text-sm md:text-base mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                Tim Customer Service kami siap membantu Anda memberikan informasi lebih lanjut mengenai pendaftaran.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact#message"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-sm rounded-xl transition-all hover:scale-105 active:scale-95"
                  style={{ background: "linear-gradient(135deg, var(--c-gold), var(--c-gold-mid))", color: "#fff" }}
                >
                  Kirim Pesan <ArrowRight size={16} />
                </a>
                <a
                  href="https://wa.me/628123456789"
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-sm rounded-xl transition-all hover:bg-white/10 border border-white/20 text-white"
                >
                  WhatsApp Kami
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
