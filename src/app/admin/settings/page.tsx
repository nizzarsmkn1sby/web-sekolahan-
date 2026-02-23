"use client";

import { useState } from "react";
import { 
  Building2, 
  Settings, 
  ShieldCheck, 
  Bell, 
  Globe, 
  Mail, 
  Phone,
  Save,
  Loader2,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-5xl space-y-10">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Pengaturan Sekolah</h1>
        <p className="text-slate-500 mt-1">Konfigurasi identitas sekolah dan sistem pendaftaran.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
         {/* Navigation Tabs */}
         <div className="lg:col-span-1 space-y-2">
            {[
              { label: "Profil Sekolah", icon: Building2, active: true },
              { label: "Sistem PPDB", icon: Settings },
              { label: "Hak Akses", icon: ShieldCheck },
              { label: "Notifikasi", icon: Bell },
              { label: "Website", icon: Globe },
            ].map((tab, i) => (
              <button key={i} className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${tab.active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800'}`}>
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
         </div>

         {/* Form Content */}
         <div className="lg:col-span-3">
            <form onSubmit={handleSave} className="bg-white rounded-[3rem] border border-slate-100 p-10 shadow-sm dark:bg-zinc-900 dark:border-zinc-800 space-y-10">
               {success && (
                  <div className="p-4 bg-green-50 text-green-700 rounded-2xl border border-green-100 flex items-center gap-3">
                    <CheckCircle2 size={18} />
                    <span className="text-sm font-bold">Pengaturan berhasil diperbarui!</span>
                  </div>
               )}

               <div className="space-y-8">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white border-b border-slate-50 pb-4 dark:border-zinc-800">Identitas Sekolah</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Nama Sekolah</label>
                        <input type="text" defaultValue="SMK Nusantara Jaya" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">NPSN</label>
                        <input type="text" defaultValue="20100001" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Email Sekolah</label>
                        <div className="relative">
                           <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                           <input type="email" defaultValue="info@smknusantara.sch.id" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Telepon</label>
                        <div className="relative">
                           <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                           <input type="text" defaultValue="021-12345678" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Alamat Lengkap</label>
                      <textarea rows={3} defaultValue="Jl. Pendidikan No. 1, Jakarta Selatan" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                  </div>
               </div>

               <div className="pt-6">
                  <button type="submit" disabled={loading} className="flex items-center gap-2 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all disabled:opacity-50">
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    Simpan Konfigurasi
                  </button>
               </div>
            </form>
         </div>
      </div>
    </div>
  );
}
