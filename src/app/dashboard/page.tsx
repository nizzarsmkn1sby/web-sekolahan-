"use client";

import { useState, useEffect } from "react";
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  ArrowRight,
  TrendingUp,
  CreditCard
} from "lucide-react";
import Link from "next/link";
import { getUser } from "@/lib/security";
import type { AuthUser } from "@/lib/security";

export default function DashboardHome() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    // Safe read from localStorage via security helper
    setUser(getUser());
  }, []);

  if (!user) return (
    <div className="flex items-center justify-center h-48">
      <div className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin"
           style={{ borderColor: "#dde6ef", borderTopColor: "#1e3a55" }} />
    </div>
  );

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white">Selamat Datang Kembali, {user.name}! 👋</h1>
        <p className="text-zinc-500 mt-2">Berikut adalah ringkasan status pendaftaran Anda hari ini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-blue-500/20 relative overflow-hidden">
          <TrendingUp className="absolute top-6 right-6 opacity-20" size={48} />
          <p className="text-blue-100 font-bold text-sm tracking-wider uppercase mb-2">Status Pendaftaran</p>
          <h3 className="text-2xl font-black mb-6">Belum Terkirim</h3>
          <Link href="/dashboard/registrations" className="inline-flex items-center gap-2 text-sm font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-all">
            Lanjutkan Sekarang
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800">
          <CreditCard className="text-blue-600 mb-6" size={32} />
          <p className="text-zinc-400 font-bold text-sm tracking-wider uppercase mb-2">Tagihan Pembayaran</p>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-6">Rp 0</h3>
          <span className="text-xs font-bold text-green-500 bg-green-50 px-3 py-1 rounded-full dark:bg-green-900/20">Semua Lunas</span>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800">
          <AlertCircle className="text-orange-500 mb-6" size={32} />
          <p className="text-zinc-400 font-bold text-sm tracking-wider uppercase mb-2">Dokumen Terunggah</p>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-6">0 / 5</h3>
          <p className="text-xs text-orange-500 font-bold">Lengkapi berkas segera</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Recent Timeline */}
        <div className="bg-white rounded-[2.5rem] border border-zinc-100 p-8 shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800">
          <h3 className="text-xl font-black text-zinc-900 mb-8 dark:text-white">Aktivitas Terakhir</h3>
          <div className="space-y-8">
            {[
              { title: "Akun Berhasil Dibuat", time: "10 Jam yang lalu", icon: CheckCircle2, color: "text-green-500" },
              { title: "Verifikasi Email", time: "10 Jam yang lalu", icon: CheckCircle2, color: "text-green-500" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center shrink-0 dark:bg-zinc-800 ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white">{item.title}</h4>
                  <p className="text-xs text-zinc-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Guide */}
        <div className="bg-zinc-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden dark:bg-zinc-950">
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600 rounded-full blur-3xl opacity-30" />
          <h3 className="text-xl font-black mb-6">Langkah Selanjutnya?</h3>
          <ul className="space-y-6">
            <li className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">1</div>
              <p className="text-sm text-zinc-300">Lengkapi profil biodata diri dan orang tua.</p>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold">2</div>
              <p className="text-sm text-zinc-300">Pilih jurusan prioritas utama dan cadangan.</p>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold">3</div>
              <p className="text-sm text-zinc-300">Lakukan pembayaran biaya pendaftaran.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
