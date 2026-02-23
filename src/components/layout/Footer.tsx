import Link from "next/link";
import { Mail, Phone, MapPin, GraduationCap, Instagram, Facebook, Youtube, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      {/* ── CTA Strip ─────────────────────────── */}
      <div style={{ background: "linear-gradient(135deg, #1a7872 0%, #1e3a55 100%)" }}>
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-white font-black text-xl mb-1">Siap bergabung dengan kami?</p>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>Pendaftaran PPDB 2024/2025 sudah dibuka. Kuota terbatas!</p>
          </div>
          <Link
            href="/register"
            className="flex items-center gap-2 px-7 py-3.5 font-bold text-sm rounded-xl transition-all"
            style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
          >
            Daftar Sekarang <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* ── Main Footer ──────────────────────── */}
      <div style={{ background: "#0f1e2e", color: "#8295a8" }}>
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #1e3a55, #1a7872)" }}
                >
                  <GraduationCap size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-black text-white text-sm leading-tight">SMK Nusantara Jaya</p>
                  <p className="text-[10px]" style={{ color: "#5a6a7a" }}>PPDB Online</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-5">
                Sistem pendaftaran siswa baru online yang terpercaya, transparan, dan dapat dipantau kapan saja dari mana saja.
              </p>
              <div className="flex gap-2">
                {[Instagram, Facebook, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(197,137,42,0.25)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                  >
                    <Icon size={15} style={{ color: "#8295a8" }} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-white font-bold text-sm mb-5 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>Navigasi</h4>
              <ul className="space-y-3">
                {[
                  { name: "Beranda",          href: "/" },
                  { name: "Tentang Sekolah",  href: "/about" },
                  { name: "Program Keahlian", href: "/majors" },
                  { name: "Berita & Kegiatan",href: "/news" },
                  { name: "Hubungi Kami",     href: "/contact" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm transition-colors"
                      style={{ color: "#8295a8" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#c5892a")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#8295a8")}
                    >
                      → {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-sm mb-5 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>Layanan PPDB</h4>
              <ul className="space-y-3">
                {[
                  "Pendaftaran Siswa Baru",
                  "Cek Status Berkas",
                  "Pengumuman Kelulusan",
                  "Jadwal Ujian Seleksi",
                  "Panduan Pembayaran",
                  "Bantuan Teknis",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm transition-colors"
                      style={{ color: "#8295a8" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#c5892a")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#8295a8")}
                    >
                      → {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-sm mb-5 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>Kontak Kami</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: "#c5892a" }} />
                  <span className="text-sm">Jl. Pendidikan No. 1, Jakarta Selatan, DKI Jakarta 12240</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Phone size={15} className="shrink-0" style={{ color: "#c5892a" }} />
                  <span className="text-sm">(021) 1234-5678</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Mail size={15} className="shrink-0" style={{ color: "#c5892a" }} />
                  <span className="text-sm">info@smknusantara.sch.id</span>
                </li>
              </ul>
              <div
                className="mt-5 p-4 rounded-lg"
                style={{ background: "rgba(197,137,42,0.10)", borderLeft: "3px solid #c5892a" }}
              >
                <p className="text-xs leading-relaxed">
                  <span className="text-white font-bold">Jam Layanan PPDB</span><br />
                  Senin – Jumat: 08.00 – 16.00 WIB
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs" style={{ color: "#4a5a6a" }}>
              © {currentYear} SMK Nusantara Jaya. Hak Cipta Dilindungi Undang-Undang.
            </p>
            <div className="flex gap-5">
              <Link href="#" className="text-xs transition-colors" style={{ color: "#4a5a6a" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#8295a8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4a5a6a")}
              >Kebijakan Privasi</Link>
              <Link href="#" className="text-xs transition-colors" style={{ color: "#4a5a6a" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#8295a8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4a5a6a")}
              >Syarat & Ketentuan</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
