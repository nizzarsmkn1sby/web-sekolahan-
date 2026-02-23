"use client";

import { useState, useEffect } from "react";
import { 
  CreditCard, 
  ArrowRight, 
  Receipt, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Download,
  Calendar
} from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    // Mock data for payments
    setPayments([
      {
        id: "INV-2024-10042",
        type: "Biaya Pendaftaran",
        amount: "Rp 250.000",
        status: "pending", // pending, paid, expired
        date: "18 Feb 2024",
        expiry: "19 Feb 2024, 15:00",
      }
    ]);
  }, []);

  const [isPaying, setIsPaying] = useState(false);

  const handlePay = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      alert("Pembayaran berhasil disimulasikan! Status Anda akan segera diperbarui.");
      // In real app, we would refresh the data
    }, 2000);
  };

  return (
    <div className="max-w-5xl">
      <div className="mb-12">
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Riwayat Pembayaran</h1>
        <p className="text-zinc-500">Kelola tagihan pendaftaran dan unduh bukti pembayaran Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Main List (8 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {payments.map((p) => (
            <motion.div 
              key={p.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-[2.5rem] border border-zinc-100 p-8 shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800"
            >
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center text-zinc-400 dark:bg-zinc-800">
                    <Receipt size={28} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-zinc-900 dark:text-white">{p.type}</h3>
                    <p className="text-sm font-bold text-zinc-400 mt-1 uppercase tracking-widest">{p.id}</p>
                    <div className="flex items-center gap-3 mt-4 text-xs font-bold text-zinc-500">
                       <span className="flex items-center gap-1"><Calendar size={14} /> {p.date}</span>
                       <span className="w-1 h-1 bg-zinc-200 rounded-full" />
                       <span className="text-blue-600">Metode: Virtual Account</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right flex flex-col justify-between items-end">
                  <div className="text-2xl font-black text-zinc-900 dark:text-white">{p.amount}</div>
                  <span className={`mt-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    p.status === 'paid' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {p.status === 'paid' ? 'Dibayar' : 'Menunggu'}
                  </span>
                </div>
              </div>

              {p.status === 'pending' && (
                <div className="mt-8 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6 dark:border-zinc-800">
                  <div className="flex items-center gap-3 text-xs font-bold text-orange-600">
                    <Clock size={16} />
                    <span>Selesaikan sebelum {p.expiry}</span>
                  </div>
                  <button 
                    onClick={handlePay}
                    disabled={isPaying}
                    className="w-full md:w-auto px-8 py-3.5 bg-zinc-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-600 transition-all dark:bg-blue-600 disabled:opacity-50"
                  >
                    {isPaying ? "Memproses..." : "Bayar Sekarang"}
                    <ArrowRight size={20} />
                  </button>
                </div>
              )}

              {p.status === 'paid' && (
                <div className="mt-8 pt-8 border-t border-zinc-100 flex justify-end dark:border-zinc-800">
                  <button className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
                    <Download size={18} />
                    Unduh Kuitansi PDF
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Summary Card (4 cols) */}
        <div className="space-y-8">
           <div className="bg-zinc-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-blue-500/10 dark:bg-blue-950">
             <CreditCard size={40} className="text-blue-500 mb-8" />
             <h4 className="text-xl font-bold mb-2">Total Kewajiban</h4>
             <p className="text-3xl font-black mb-10">Rp 250.000</p>
             <div className="space-y-4 pt-10 border-t border-white/10 text-sm">
                <div className="flex justify-between">
                   <span className="opacity-60 font-bold">Terbayar</span>
                   <span className="font-bold">Rp 0</span>
                </div>
                <div className="flex justify-between">
                   <span className="opacity-60 font-bold">Belum Bayar</span>
                   <span className="font-black text-orange-400">Rp 250.000</span>
                </div>
             </div>
           </div>

           <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 dark:bg-blue-900/10 dark:border-blue-900/20">
              <h5 className="font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <AlertCircle size={18} className="text-blue-600" />
                Info Penting
              </h5>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Pembayaran yang dilakukan melalui Virtual Account akan diverifikasi secara otomatis oleh sistem dalam waktu 5-10 menit.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
}
