"use client";

import { useState } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Download,
  UserPlus
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminStudentsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const students = [
    { id: "REG-001", name: "Ahmad Rifai", major: "TKJ", wave: "1", status: "Sudah Bayar", date: "18 Feb 2024" },
    { id: "REG-002", name: "Siti Aminah", major: "RPL", wave: "1", status: "Draft", date: "17 Feb 2024" },
    { id: "REG-003", name: "Budi Santoso", major: "Multimedia", wave: "1", status: "Tunggu Verifikasi", date: "16 Feb 2024" },
    { id: "REG-004", name: "Dewi Lestari", major: "TKJ", wave: "2", status: "Sudah Bayar", date: "15 Feb 2024" },
    { id: "REG-005", name: "Rizky Fauzi", major: "Akuntansi", wave: "1", status: "Lulus Seleksi", date: "14 Feb 2024" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Data Siswa Pendaftar</h1>
          <p className="text-slate-500 mt-1">Kelola dan lihat seluruh daftar calon siswa baru.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
          <UserPlus size={20} />
          Tambah Pendaftar Manual
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 md:p-6 rounded-4xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center dark:bg-zinc-900 dark:border-zinc-800">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari berdasarkan nama atau ID pendaftaran..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-slate-400">
            <Filter size={18} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-slate-400">
            <Download size={18} />
            Export Excel
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-xs font-black text-slate-400 uppercase tracking-widest dark:bg-zinc-800/50">
                <th className="px-8 py-5">ID & Nama</th>
                <th className="px-8 py-5">Jurusan</th>
                <th className="px-8 py-5">Gelombang</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Tanggal Daftar</th>
                <th className="px-8 py-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-zinc-800">
              {students.map((student, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors dark:hover:bg-zinc-800/30">
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 dark:text-white">{student.name}</span>
                      <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{student.id}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-slate-600 dark:text-slate-400">{student.major}</td>
                  <td className="px-8 py-5 text-sm font-bold text-slate-600 dark:text-slate-400">{student.wave}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider",
                      student.status === "Sudah Bayar" ? "bg-green-100 text-green-600" :
                      student.status === "Draft" ? "bg-orange-100 text-orange-600" :
                      "bg-blue-100 text-blue-600"
                    )}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm font-medium text-slate-400">{student.date}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2">
                       <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                         <Eye size={18} />
                       </button>
                       <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                         <MoreVertical size={18} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
