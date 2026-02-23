"use client";

import { useState } from "react";
import { 
  FileCheck, 
  Search, 
  CheckCircle2, 
  XCircle, 
  ExternalLink,
  ShieldAlert,
  Calendar,
  Eye,
  Check
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminVerificationPage() {
  const [selectedTab, setSelectedTab] = useState("pending");

  const submissions = [
    { id: "REG-001", name: "Ahmad Rifai", documents: ["KK", "Akta", "Ijazah", "Foto"], date: "1 jam lalu" },
    { id: "REG-004", name: "Dewi Lestari", documents: ["KK", "Akta", "Pas Foto"], date: "4 jam lalu" },
    { id: "REG-009", name: "Bambang Pamungkas", documents: ["KK", "Akta", "SKL"], date: "Kemarin" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Verifikasi Berkas</h1>
        <p className="text-slate-500 mt-1">Lakukan validasi dokumen digital dan persetujuan ujian offline.</p>
      </div>

      <div className="flex gap-4 border-b border-slate-200 dark:border-zinc-800">
        <button 
          onClick={() => setSelectedTab("pending")}
          className={cn(
            "pb-4 px-2 text-sm font-black uppercase tracking-widest transition-all relative",
            selectedTab === "pending" ? "text-indigo-600" : "text-slate-400"
          )}
        >
          Pending Verifikasi
          {selectedTab === "pending" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full" />}
        </button>
        <button 
          onClick={() => setSelectedTab("approved")}
          className={cn(
            "pb-4 px-2 text-sm font-black uppercase tracking-widest transition-all relative",
            selectedTab === "approved" ? "text-indigo-600" : "text-slate-400"
          )}
        >
          Sudah Verifikasi
          {selectedTab === "approved" && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full" />}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {submissions.map((sub, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-[2.5rem] border border-slate-100 p-8 flex flex-col lg:flex-row items-center gap-10 shadow-sm dark:bg-zinc-900 dark:border-zinc-800"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full dark:bg-indigo-950">ID: {sub.id}</span>
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1"><Calendar size={12}/>{sub.date}</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 underline decoration-slate-200 decoration-4 underline-offset-8">{sub.name}</h3>
              
              <div className="flex flex-wrap gap-3">
                {sub.documents.map((doc, j) => (
                  <div key={j} className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 dark:bg-zinc-800 dark:border-zinc-700 dark:text-slate-400">
                    <FileCheck size={14} className="text-indigo-500" />
                    {doc}
                    <Eye size={14} className="ml-2 cursor-pointer hover:text-indigo-600" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <button className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all dark:bg-red-900/10">
                <XCircle size={20} />
                Tolak & Revisi
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all">
                <Check size={20} />
                Setujui (Siap Ujian)
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
