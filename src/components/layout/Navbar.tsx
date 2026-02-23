"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ChevronDown, Phone, Mail,
  School, Eye, Layers, Users, Star,
  Laptop, Dumbbell, Newspaper, Megaphone, ImageIcon,
  HelpCircle, MessageSquare, HeadphonesIcon,
  UserPlus, LogIn,
} from "lucide-react";

type NavChild = { name: string; href: string; icon: React.ElementType; desc: string; };
type NavLink  = { name: string; href: string; children?: NavChild[]; };

const navLinks: NavLink[] = [
  { name: "Beranda", href: "/" },
  {
    name: "Tentang Kami", href: "#",
    children: [
      { name: "Profil Sekolah",   href: "/about",             icon: School,         desc: "Sejarah, nilai, dan identitas sekolah"      },
      { name: "Visi & Misi",      href: "/about#vision",      icon: Eye,            desc: "Arah dan tujuan pengembangan pendidikan"    },
      { name: "Struktur Sekolah", href: "/about#structure",   icon: Layers,         desc: "Kepala sekolah, wakil, dan staf pengajar"   },
      { name: "Profil Guru",      href: "/about#teachers",    icon: Users,          desc: "Tenaga pengajar bersertifikasi nasional"    },
      { name: "Prestasi",         href: "/about#achievement", icon: Star,           desc: "Penghargaan dan capaian terbaik sekolah"    },
    ],
  },
  {
    name: "Program", href: "#",
    children: [
      { name: "Profil Jurusan",  href: "/majors",          icon: Laptop,   desc: "Semua program keahlian yang tersedia"          },
      { name: "Ekstrakurikuler", href: "/extracurricular", icon: Dumbbell, desc: "Kegiatan pengembangan bakat & minat siswa"     },
    ],
  },
  {
    name: "Informasi", href: "#",
    children: [
      { name: "Berita Terbaru", href: "/news",         icon: Newspaper,      desc: "Kabar terkini dari sekolah"                 },
      { name: "Pengumuman",     href: "/announcement", icon: Megaphone,      desc: "Informasi resmi dan pengumuman penting"     },
      { name: "Galeri",         href: "/gallery",      icon: ImageIcon,      desc: "Dokumentasi kegiatan dan fasilitas"         },
    ],
  },
  {
    name: "Hubungi Kami", href: "#",
    children: [
      { name: "Kontak Kami",      href: "/contact",         icon: HeadphonesIcon, desc: "Alamat, telepon dan email resmi"           },
      { name: "Kotak Pertanyaan", href: "/faq",             icon: HelpCircle,     desc: "Jawaban atas pertanyaan umum PPDB"         },
      { name: "Kirim Pesan",      href: "/contact#message", icon: MessageSquare,  desc: "Sampaikan pesan atau pertanyaan Anda"      },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen]             = useState(false);
  const [scrolled, setScrolled]         = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobile, setOpenMobile]     = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu  = (name: string) => { if (timeoutRef.current) clearTimeout(timeoutRef.current); setOpenDropdown(name); };
  const closeMenu = () => { timeoutRef.current = setTimeout(() => setOpenDropdown(null), 200); };

  return (
    <header className="w-full z-50 sticky top-0">

      {/* ── Top Info Bar ─────────────── */}
      <div
        className="hidden md:block text-white text-xs transition-all duration-300"
        style={{ background: "linear-gradient(90deg, #1e3a55 0%, #1a7872 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:0211234567" className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors font-medium">
              <Phone size={11} strokeWidth={2.5} /> (021) 1234-5678
            </a>
            <a href="mailto:info@smknusantara.sch.id" className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors font-medium">
              <Mail size={11} strokeWidth={2.5} /> info@smknusantara.sch.id
            </a>
          </div>
          <span className="text-blue-200 font-medium">Senin – Jumat &nbsp;|&nbsp; 08.00 – 16.00 WIB</span>
        </div>
      </div>

      {/* ── Main Navbar ───────────────── */}
      <nav
        className="bg-white transition-all duration-300"
        style={{
          borderBottom: "1px solid #dde6ef",
          boxShadow: scrolled ? "0 4px 24px rgba(30,58,85,0.10)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm shrink-0 transition-transform group-hover:scale-105"
                style={{ background: "linear-gradient(135deg, #1e3a55, #1a7872)" }}
              >
                <School size={21} className="text-white" />
              </div>
              <div>
                <p className="font-extrabold text-[15px] leading-tight" style={{ color: "#1e3a55" }}>
                  SMK Nusantara Jaya
                </p>
                <p className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: "#8295a8" }}>
                  PPDB Online 2024/2025
                </p>
              </div>
            </Link>

            {/* ── Desktop Navigation ─── */}
            <div className="hidden md:flex items-center h-full">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.name}
                    className="relative h-full flex items-center"
                    onMouseEnter={() => openMenu(link.name)}
                    onMouseLeave={closeMenu}
                  >
                    <button
                      className="flex items-center gap-1 px-3.5 h-full text-[13.5px] font-semibold border-b-2 transition-all duration-200"
                      style={{
                        color: openDropdown === link.name ? "#1e3a55" : "#5a6a7a",
                        borderBottomColor: openDropdown === link.name ? "#c5892a" : "transparent",
                      }}
                    >
                      {link.name}
                      <ChevronDown size={13} className={`transition-transform duration-200 ${openDropdown === link.name ? "rotate-180" : ""}`} />
                    </button>

                    {/* Dropdown */}
                    {openDropdown === link.name && (
                      <div
                        className="absolute top-full left-0 w-[300px] bg-white z-50 overflow-hidden animate-scale-in"
                        style={{
                          borderTop: "3px solid #c5892a",
                          borderRadius: "0 0 12px 12px",
                          boxShadow: "0 20px 60px rgba(30,58,85,0.14), 0 4px 16px rgba(30,58,85,0.08)",
                          border: "1px solid #dde6ef",
                          borderTop: "3px solid #c5892a",
                        }}
                        onMouseEnter={() => openMenu(link.name)}
                        onMouseLeave={closeMenu}
                      >
                        {link.children.map((child, ci) => {
                          const Icon = child.icon;
                          return (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="flex items-start gap-3.5 px-5 py-3.5 group/item transition-colors border-b last:border-0"
                              style={{ borderColor: "#f4f7fb" }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "#f4f7fb"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = ""; }}
                            >
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all"
                                style={{ background: "#e8f0f8" }}
                                onMouseEnter={(e) => e.currentTarget.style.background = "#1e3a55"}
                                onMouseLeave={(e) => e.currentTarget.style.background = "#e8f0f8"}
                              >
                                <Icon size={15} style={{ color: "#1e3a55" }} />
                              </div>
                              <div>
                                <p className="text-[13px] font-semibold" style={{ color: "#1a2535" }}>{child.name}</p>
                                <p className="text-[11.5px] mt-0.5" style={{ color: "#8295a8" }}>{child.desc}</p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="flex items-center h-full px-3.5 text-[13.5px] font-semibold border-b-2 border-transparent transition-all duration-200"
                    style={{ color: "#5a6a7a" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#1e3a55";
                      e.currentTarget.style.borderBottomColor = "#c5892a";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#5a6a7a";
                      e.currentTarget.style.borderBottomColor = "transparent";
                    }}
                  >
                    {link.name}
                  </Link>
                )
              )}

              {/* Auth */}
              <div className="flex items-center gap-2 ml-4 pl-4 h-8" style={{ borderLeft: "1px solid #dde6ef" }}>
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold rounded-lg transition-all"
                  style={{ color: "#1e3a55", border: "1.5px solid #dde6ef" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "#e8f0f8";
                    (e.currentTarget as HTMLElement).style.borderColor = "#1e3a55";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "";
                    (e.currentTarget as HTMLElement).style.borderColor = "#dde6ef";
                  }}
                >
                  <LogIn size={14} /> Masuk
                </Link>
                <Link
                  href="/register"
                  className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold rounded-lg transition-all"
                  style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)", color: "#fff" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.9"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                >
                  <UserPlus size={14} /> Daftar PPDB
                </Link>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{ color: "#5a6a7a" }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f4f7fb")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "")}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ─────────────── */}
        {isOpen && (
          <div className="md:hidden bg-white max-h-[88vh] overflow-y-auto animate-fade-in" style={{ borderTop: "1px solid #eef2f7" }}>
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.children ? (
                  <>
                    <button
                      className="w-full flex items-center justify-between px-5 py-4 text-[13.5px] font-semibold transition-colors"
                      style={{ color: "#364558", borderBottom: "1px solid #eef2f7" }}
                      onClick={() => setOpenMobile(openMobile === link.name ? null : link.name)}
                    >
                      <span>{link.name}</span>
                      <ChevronDown size={15} style={{ color: "#8295a8" }} className={`transition-transform duration-200 ${openMobile === link.name ? "rotate-180" : ""}`} />
                    </button>
                    {openMobile === link.name && (
                      <div style={{ background: "#f8fafc", animation: "slideUp 0.25s ease" }}>
                        {link.children.map((child) => {
                          const Icon = child.icon;
                          return (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="flex items-center gap-3 px-6 py-3.5 transition-colors"
                              style={{ borderBottom: "1px solid #eef2f7" }}
                              onClick={() => setIsOpen(false)}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#e8f0f8")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "")}
                            >
                              <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0" style={{ background: "#fff", border: "1px solid #dde6ef" }}>
                                <Icon size={14} style={{ color: "#1e3a55" }} />
                              </div>
                              <span className="text-[13px] font-medium" style={{ color: "#364558" }}>{child.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="flex items-center px-5 py-4 text-[13.5px] font-semibold transition-colors"
                    style={{ color: "#364558", borderBottom: "1px solid #eef2f7" }}
                    onClick={() => setIsOpen(false)}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#1e3a55"; (e.currentTarget as HTMLElement).style.background = "#f8fafc"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#364558"; (e.currentTarget as HTMLElement).style.background = ""; }}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="p-4 grid grid-cols-2 gap-3" style={{ background: "#f4f7fb", borderTop: "1px solid #eef2f7" }}>
              <Link href="/login" className="flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-[13px] transition-colors" style={{ border: "1.5px solid #1e3a55", color: "#1e3a55" }} onClick={() => setIsOpen(false)}>
                <LogIn size={15} /> Masuk
              </Link>
              <Link href="/register" className="flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-[13px] text-white" style={{ background: "linear-gradient(135deg, #c5892a, #d9a44a)" }} onClick={() => setIsOpen(false)}>
                <UserPlus size={15} /> Daftar PPDB
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
