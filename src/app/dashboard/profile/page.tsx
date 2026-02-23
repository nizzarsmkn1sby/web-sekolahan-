"use client";

import { useState, useEffect } from "react";
import { User, Mail, Phone, MapPin, Save, Loader2, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Profil Saya</h1>
        <p className="text-zinc-500">Kelola informasi pribadi dan pengaturan akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Avatar Card */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-xl shadow-zinc-500/5 text-center dark:bg-zinc-900 dark:border-zinc-800">
            <div className="w-32 h-32 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center text-blue-600 dark:bg-blue-900/20">
              <User size={64} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{user.name}</h3>
            <p className="text-sm text-zinc-500 mb-6 uppercase tracking-widest font-bold">Calon Siswa</p>
            <button className="w-full py-3 bg-zinc-50 text-zinc-900 rounded-2xl text-sm font-bold hover:bg-zinc-100 transition-all dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700">
              Ganti Foto
            </button>
          </div>

          <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-blue-500/20">
            <h4 className="font-bold mb-4">Status Akun</h4>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-bold">Terverifikasi</span>
            </div>
            <p className="text-xs text-blue-100 opacity-80">Akun Anda aktif dan dapat digunakan untuk pendaftaran.</p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSave} className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800 space-y-8">
            {success && (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="p-4 bg-green-50 text-green-700 rounded-2xl border border-green-100 flex items-center gap-3 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400"
               >
                 <CheckCircle2 size={20} />
                 <span className="font-bold text-sm">Profil berhasil diperbarui!</span>
               </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-2">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text" 
                    defaultValue={user.name}
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="email" 
                    defaultValue={user.email}
                    disabled
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-4 opacity-60 cursor-not-allowed dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-2">Telepon</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text" 
                    defaultValue={user.phone || "081234567xxx"}
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-2">Alamat</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Alamat Lengkap"
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
