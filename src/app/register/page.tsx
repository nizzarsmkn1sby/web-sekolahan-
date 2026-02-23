"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { GraduationCap, ArrowLeft, Mail, Lock, User, Phone, Loader2, CheckCircle2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function RegisterPage() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    password: "",
    password_confirmation: "" 
  });
  const { register, loading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(formData);
    } catch (err) {
      // Error handled by hook
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 md:p-8 dark:bg-black">
      <Link 
        href="/" 
        className={cn(
          "absolute top-8 left-8 flex items-center gap-2 text-zinc-600 hover:text-blue-600 transition-colors dark:text-zinc-400 dark:hover:text-blue-400",
          "hidden md:flex"
        )}
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Kembali ke Beranda</span>
      </Link>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800">
        {/* Left Side: Info */}
        <div className="bg-blue-600 p-12 text-white hidden lg:flex flex-col justify-between relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse" />
          
          <div>
            <div className="flex items-center gap-2 mb-12">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">PPDB <span className="text-blue-200">Online</span></span>
            </div>
            
            <h1 className="text-4xl font-black mb-6 leading-tight">Mulai Perjalanan<br />Pendidikanmu Di Sini!</h1>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              Dapatkan akses ke fitur pendaftaran online, monitor status berkas, dan pengumuman hasil seleksi secara real-time.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-blue-200 shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold">Akun Terverifikasi</h4>
                  <p className="text-sm text-blue-100">Proses pendaftaran aman dan terjaga kerahasiaannya.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-blue-200 shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="font-bold">Notifikasi Real-time</h4>
                  <p className="text-sm text-blue-100">Update berkas dan pembayaran via Dashboard & WhatsApp.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10">
            <p className="italic text-blue-100 mb-4 text-sm">"Sangat terbantu dengan sistem online ini. Tidak perlu antri berhari-hari di sekolah."</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-400 rounded-full" />
              <div>
                <p className="text-sm font-bold">Orang Tua Siswa</p>
                <p className="text-xs text-blue-200">Angkatan 2023</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-10 lg:p-14">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white">Pendaftaran Akun</h2>
            <p className="text-zinc-500 mt-2">Daftar sebagai calon siswa baru</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2 dark:text-zinc-300">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    placeholder="Contoh: Budi Santoso"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2 dark:text-zinc-300">Nomor WhatsApp</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    placeholder="0812xxxx"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-zinc-700 mb-2 dark:text-zinc-300">Email Utama</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  placeholder="nama@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2 dark:text-zinc-300">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2 dark:text-zinc-300">Konfirmasi Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                  <input
                    type="password"
                    required
                    value={formData.password_confirmation}
                    onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                    className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex gap-3 dark:bg-zinc-800/50 dark:border-zinc-700">
               <input type="checkbox" required className="mt-1 accent-blue-600" id="terms" />
               <label htmlFor="terms" className="text-sm text-zinc-600 dark:text-zinc-400">
                 Saya menyetujui semua <Link href="#" className="font-bold text-blue-600 underline">syarat dan ketentuan</Link> yang berlaku di {process.env.NEXT_PUBLIC_TENANT_ID === 'smk-nusantara' ? 'SMK Nusantara Jaya' : 'sekolah ini'}.
               </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : "Buat Akun Sekarang"}
            </button>
          </form>

          <p className="text-center mt-8 text-zinc-500 text-sm">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-blue-600 font-bold hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
