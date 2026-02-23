"use client";

import { useState } from "react";
import { 
  CreditCard, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  Search,
  Receipt
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminFinancePage() {
  const transactions = [
    { id: "TX-9021", student: "Ahmad Rifai", amount: "Rp 250.000", method: "Virtual Account", status: "Berhasil", date: "18 Feb 2024, 14:20" },
    { id: "TX-9020", student: "Doni Pratama", amount: "Rp 250.000", method: "Transfer Bank", status: "Pending", date: "18 Feb 2024, 13:45" },
    { id: "TX-9019", student: "Lestari Putri", amount: "Rp 250.000", method: "Virtual Account", status: "Berhasil", date: "18 Feb 2024, 11:10" },
    { id: "TX-9018", student: "Rizky Fauzi", amount: "Rp 250.000", method: "Gopay", status: "Gagal", date: "17 Feb 2024, 21:05" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Laporan Keuangan</h1>
          <p className="text-slate-500 mt-1">Pantau arus kas masuk dari pendaftaran siswa baru.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold shadow-sm hover:bg-slate-50 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white">
            <Download size={18} />
            Laporan Bulanan
          </button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "Omzet Hari Ini", value: "Rp 12.500.000", icon: TrendingUp, color: "text-green-600", sub: "+Rp 1.2jt vs kemarin" },
          { label: "Pembayaran Tertunda", value: "24 Transaksi", icon: Clock, color: "text-amber-600", sub: "Rp 6.000.000" },
          { label: "Target Gelombang 1", value: "85%", icon: CreditCard, color: "text-indigo-600", sub: "Rp 42.5jt / Rp 50jt" },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
            <div className={`w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center ${item.color} mb-6 dark:bg-zinc-800`}>
              <item.icon size={28} />
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{item.value}</h3>
            <p className="text-sm font-bold text-slate-500">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden dark:bg-zinc-900 dark:border-zinc-800">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 dark:border-zinc-800">
           <h3 className="text-xl font-black text-slate-900 dark:text-white">Transaksi Terbaru</h3>
           <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Cari ID transaksi..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-zinc-800">
                <th className="px-8 py-5">ID Transaksi</th>
                <th className="px-8 py-5">Siswa</th>
                <th className="px-8 py-5">Metode</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Waktu</th>
                <th className="px-8 py-5 text-right">Jumlah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-zinc-800">
              {transactions.map((tx, i) => (
                <tr key={i} className="hover:bg-slate-50/30 transition-colors dark:hover:bg-zinc-800/20">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                       <Receipt size={18} className="text-slate-300" />
                       <span className="font-bold text-slate-900 dark:text-white">{tx.id}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-600 dark:text-slate-400">{tx.student}</td>
                  <td className="px-8 py-6 text-xs font-black uppercase text-slate-400 dark:text-zinc-500">{tx.method}</td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider",
                      tx.status === "Berhasil" ? "bg-green-50 text-green-600" :
                      tx.status === "Pending" ? "bg-amber-50 text-amber-600" :
                      "bg-red-50 text-red-600"
                    )}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-xs text-slate-400">{tx.date}</td>
                  <td className="px-8 py-6 text-right font-black text-slate-900 dark:text-white">{tx.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
