"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import { HelpCircle, ChevronDown, MessageSquare } from "lucide-react";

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
    <main className="min-h-screen" style={{ background: "#f4f7fb" }}>
      <Navbar />
      <PageHeader
        title="Pertanyaan Umum (FAQ)"
        subtitle="Temukan jawaban atas pertanyaan yang sering diajukan seputar PPDB dan kegiatan sekolah."
        accent="Bantuan & Informasi"
        breadcrumbs={[{ label: "Hubungi Kami" }, { label: "Kotak Pertanyaan" }]}
        variant="teal"
      />

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-10">
            <div className="section-divider" />
            <h2 className="text-2xl font-black" style={{ color: "#1a2535" }}>FAQ PPDB & Sekolah</h2>
            <p className="text-sm mt-1" style={{ color: "#8295a8" }}>Klik pertanyaan untuk melihat jawaban</p>
          </div>

          <div className="space-y-2.5 animate-slide-up">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group overflow-hidden"
                style={{
                  background: "#fff",
                  border: "1px solid #dde6ef",
                  borderRadius: "10px",
                }}
              >
                <summary
                  className="flex items-center justify-between px-5 py-4 cursor-pointer select-none list-none transition-colors"
                  style={{ color: "#1a2535" }}
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle size={16} className="shrink-0 mt-0.5" style={{ color: "#1a7872" }} />
                    <span className="font-semibold text-[13.5px] leading-snug">{faq.q}</span>
                  </div>
                  <ChevronDown
                    size={16}
                    className="shrink-0 ml-4 transition-transform duration-300 group-open:rotate-180"
                    style={{ color: "#8295a8" }}
                  />
                </summary>
                <div
                  className="px-5 pb-5 pt-3"
                  style={{ borderTop: "1px solid #f4f7fb", background: "#fafcfe" }}
                >
                  <p className="text-sm leading-relaxed pl-7" style={{ color: "#5a6a7a" }}>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>

          {/* Contact CTA */}
          <div
            className="mt-12 p-7 rounded-xl text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #1e3a55, #1a7872)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
            />
            <div className="relative z-10">
              <MessageSquare size={28} className="mx-auto mb-3 text-white opacity-60" />
              <p className="text-white font-bold mb-1">Masih ada pertanyaan?</p>
              <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.6)" }}>
                Kirim pesan langsung dan kami akan segera merespons.
              </p>
              <a
                href="/contact#message"
                className="inline-block px-7 py-3 font-bold text-sm rounded-xl transition-opacity"
                style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}
              >
                Kirim Pesan
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
