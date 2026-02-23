"use client";

import { useState, useEffect } from "react";
import { 
  Users, 
  FileCheck, 
  CreditCard, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalStudents: 1250,
    newRegistrations: 48,
    verifiedDocs: 842,
    income: "Rp 125.400.000",
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Admin Overview</h1>
        <p className="text-slate-500 mt-1">Selamat datang di pusat kendali PPDB Sekolah.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Pendaftar", value: stats.totalStudents, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Siswa Baru (Hari ini)", value: stats.newRegistrations, icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
          { label: "Berkas Terverikasi", value: stats.verifiedDocs, icon: FileCheck, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Total Pendapatan", value: stats.income, icon: CreditCard, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm dark:bg-zinc-900 dark:border-zinc-800"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color} dark:bg-zinc-800`}>
                <stat.icon size={24} />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-lg dark:bg-green-900/20">
                <ArrowUpRight size={14} /> +12%
              </div>
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity (2/3) */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-xl font-black text-slate-900 dark:text-white">Pendaftar Terbaru</h3>
             <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group">
               Lihat Semua <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
             </button>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-zinc-800">
                   <th className="pb-4 pt-2">Nama Siswa</th>
                   <th className="pb-4 pt-2">Jurusan</th>
                   <th className="pb-4 pt-2">Status</th>
                   <th className="pb-4 pt-2 text-right">Waktu</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50 dark:divide-zinc-800">
                 {[
                   { name: "Ahmad Rifai", major: "TKJ", status: "Sudah Bayar", time: "5 menit lalu" },
                   { name: "Siti Aminah", major: "Multimedia", status: "Tunggu Verifikasi", time: "12 menit lalu" },
                   { name: "Doni Pratama", major: "RPL", status: "Lengkapi Berkas", time: "25 menit lalu" },
                   { name: "Lestari Putri", major: "Akuntansi", status: "Sudah Bayar", time: "45 menit lalu" },
                   { name: "Rizky Fauzi", major: "TKJ", status: "Lulus Seleksi", time: "1 jam lalu" },
                 ].map((row, i) => (
                   <tr key={i} className="group hover:bg-slate-50/50 transition-colors dark:hover:bg-zinc-800/30">
                     <td className="py-4">
                       <p className="font-bold text-slate-900 dark:text-white">{row.name}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ID: REG-2024-00{i+42}</p>
                     </td>
                     <td className="py-4">
                       <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold dark:bg-zinc-800 dark:text-slate-400">
                         {row.major}
                       </span>
                     </td>
                     <td className="py-4">
                        <div className="flex items-center gap-2">
                           <div className={`w-1.5 h-1.5 rounded-full ${row.status === 'Sudah Bayar' ? 'bg-green-500' : 'bg-amber-500'}`} />
                           <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{row.status}</span>
                        </div>
                     </td>
                     <td className="py-4 text-right">
                        <span className="text-xs font-medium text-slate-400">{row.time}</span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>

        {/* Quick Actions (1/3) */}
        <div className="space-y-6">
           <div className="bg-[#0F172A] p-10 rounded-[2.5rem] text-white overflow-hidden relative shadow-xl shadow-indigo-900/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-3xl -translate-y-10 translate-x-10" />
              <h4 className="text-xl font-bold mb-4">Pengumuman Internal</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Rapat koordinasi verifikasi berkas gelombang 1 akan diadakan besok jam 09.00 di aula.
              </p>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all border border-white/10">
                Baca Selengkapnya
              </button>
           </div>

           <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
              <h4 className="font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <AlertCircle size={18} className="text-amber-500" />
                Task Mendatang
              </h4>
              <div className="space-y-4">
                 {[
                   { task: "Verifikasi Berkas TKJ", count: "12 Siswa", icon: Clock },
                   { task: "Upload Jadwal Ujian", count: "Belum", icon: Clock },
                   { task: "Review Keuangan", count: "Rp 50jt", icon: Clock },
                 ].map((t, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl dark:bg-zinc-800">
                      <div className="flex items-center gap-3">
                         <t.icon size={16} className="text-slate-400" />
                         <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.task}</span>
                      </div>
                      <span className="text-[10px] font-black uppercase text-indigo-600">{t.count}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
