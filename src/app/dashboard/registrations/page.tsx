"use client";

import { useState, useEffect } from "react";
import { 
  FileText, 
  ChevronRight, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Plus,
  ArrowRight,
  Calendar
} from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function RegistrationsPage() {
  const router = useRouter();
  const [registrations, setRegistrations] = useState<any[]>([]);

  useEffect(() => {
    // Mock data for registration
    setRegistrations([
      {
        id: "REG-2024-00002",
        major: "Teknik Komputer dan Jaringan",
        wave: "Gelombang 1",
        status: "verified", 
        progress: 100,
        date: "18 Feb 2024",
      },
      {
        id: "REG-2024-00001",
        major: "Rekayasa Perangkat Lunak",
        wave: "Gelombang 1",
        status: "draft", 
        progress: 25,
        date: "17 Feb 2024",
      }
    ]);
  }, []);

  const handleCreateRegistration = () => {
    const newReg = {
      id: `REG-2024-0000${registrations.length + 1}`,
      major: "Rekayasa Perangkat Lunak",
      wave: "Gelombang 1",
      status: "draft",
      progress: 0,
      date: new Date().toLocaleDateString('id-ID'),
    };
    setRegistrations([newReg, ...registrations]);
    alert("Pendaftaran baru berhasil dibuat! Silakan lengkapi formulir.");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "bg-orange-100 text-orange-600 dark:bg-orange-900/20";
      case "document_complete": return "bg-blue-100 text-blue-600 dark:bg-blue-900/20";
      case "ready_to_pay": return "bg-purple-100 text-purple-600 dark:bg-purple-900/20";
      case "paid": return "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20";
      case "verified": return "bg-green-100 text-green-600 dark:bg-green-900/20";
      case "graduated": return "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20";
      case "failed": return "bg-red-500 text-white shadow-lg shadow-red-500/20";
      default: return "bg-zinc-100 text-zinc-600 dark:bg-zinc-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "draft": return "Lengkapi Formulir";
      case "document_complete": return "Lengkapi Berkas Unggah";
      case "ready_to_pay": return "Menunggu Pembayaran";
      case "paid": return "Tunggu Panggilan Ujian / Verifikasi Fisik";
      case "verified": return "Siap Ujian Offline di Sekolah";
      case "graduated": return "🎉 Selamat! Anda Lulus Seleksi";
      case "failed": return "❌ Mohon Maaf, Belum Lulus";
      default: return "Status Tidak Diketahui";
    }
  };

  return (
    <div className="max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Pendaftaran Saya</h1>
          <p className="text-zinc-500">Pantau perkembangan status pendaftaran sekolah Anda.</p>
        </div>
        <button 
          onClick={handleCreateRegistration}
          className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
        >
          <Plus size={20} />
          Daftar Jurusan Baru
        </button>
      </div>

      <div className="space-y-6">
        {registrations.length > 0 ? (
          registrations.map((reg) => (
            <motion.div 
              key={reg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group bg-white rounded-[3rem] border border-zinc-100 p-8 md:p-10 shadow-xl shadow-zinc-500/5 hover:border-blue-200 transition-all dark:bg-zinc-900 dark:border-zinc-800 dark:hover:border-blue-900"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Info Utama */}
                <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-zinc-700 pb-8 lg:pb-0 lg:pr-10">
                  <div className="flex items-center gap-3 text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">
                    <FileText size={16} className="text-blue-600" />
                    <span>ID: {reg.id}</span>
                  </div>
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-2 leading-tight">
                    {reg.major}
                  </h3>
                  <p className="text-zinc-500 font-bold">{reg.wave}</p>
                </div>

                {/* Progress & Status */}
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-zinc-700 pb-8 lg:pb-0 lg:pr-10 h-full flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-4">
                    <span className={cn("px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider", getStatusColor(reg.status))}>
                      {getStatusLabel(reg.status)}
                    </span>
                    <span className="text-sm font-bold text-zinc-400">{reg.progress}% Selesai</span>
                  </div>
                  <div className="w-full h-3 bg-zinc-100 rounded-full overflow-hidden dark:bg-zinc-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${reg.progress}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-xs font-bold text-zinc-400">
                    <Clock size={14} />
                    <span>Terakhir update: {reg.date}</span>
                  </div>
                  {reg.status === 'verified' && (
                    <div className="mt-6 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 dark:bg-indigo-900/10 dark:border-indigo-900/20">
                      <div className="flex items-center gap-3 mb-3">
                         <Calendar size={18} className="text-indigo-600" />
                         <span className="font-bold text-indigo-900 dark:text-indigo-400">Jadwal Ujian Offline</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-zinc-500">Tanggal:</p>
                          <p className="font-bold text-zinc-900 dark:text-white">25 Februari 2024</p>
                        </div>
                        <div>
                          <p className="text-zinc-500">Ruangan:</p>
                          <p className="font-bold text-zinc-900 dark:text-white">Lab Komputer 1</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action */}
                <div className="lg:col-span-3 flex justify-end">
                  <button 
                    onClick={() => {
                      if (reg.status === 'draft') router.push(`/dashboard/registrations/${reg.id}/form`);
                      else if (reg.status === 'document_complete') router.push(`/dashboard/registrations/${reg.id}/documents`);
                      else if (reg.status === 'ready_to_pay') router.push(`/dashboard/payments`);
                      else if (reg.status === 'verified') router.push(`/dashboard/registrations/exam-card`);
                    }}
                    className={cn(
                      "flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all",
                      reg.status === 'graduated' ? "bg-emerald-600 text-white hover:bg-emerald-700" :
                      reg.status === 'failed' ? "bg-zinc-800 text-white opacity-50 cursor-not-allowed" :
                      "bg-zinc-900 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                    )}
                  >
                    {reg.status === 'draft' ? 'Lengkapi Formulir' : 
                     reg.status === 'document_complete' ? 'Unggah Berkas' :
                     reg.status === 'ready_to_pay' ? 'Bayar Sekarang' :
                     reg.status === 'paid' ? 'Lihat Progress' :
                     reg.status === 'verified' ? 'Cetak Kartu Ujian' : 
                     reg.status === 'graduated' ? 'Cetak SKL / Download' :
                     reg.status === 'failed' ? 'Pendaftaran Selesai' : 'Lihat Detail'}
                    <ArrowRight size={20} />
                  </button>
                </div>

              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
            <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-6 text-zinc-400 dark:bg-zinc-800">
              <FileText size={32} />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Belum Ada Pendaftaran</h3>
            <p className="text-zinc-500 mb-8 max-w-xs mx-auto">Anda belum membuat pendaftaran apapun. Klik tombol pendaftaran untuk memulai.</p>
            <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold">Mulai Pendaftaran</button>
          </div>
        )}
      </div>

      {/* Guide Card */}
      <div className="mt-16 bg-blue-50 p-10 rounded-[3rem] border border-blue-100 flex flex-col md:flex-row gap-8 items-center dark:bg-blue-900/10 dark:border-blue-900/20">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-lg shrink-0 dark:bg-zinc-900">
          <AlertCircle size={32} />
        </div>
        <div>
          <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Butuh Bantuan Pendaftaran?</h4>
          <p className="text-zinc-600 dark:text-zinc-400">Pastikan Anda telah menyiapkan dokumen pindaian (scan) KK, Akta, dan Ijazah dalam format PDF atau JPG sebelum melengkapi formulir.</p>
        </div>
        <button className="px-8 py-3 bg-white text-zinc-900 rounded-2xl font-bold shadow-sm hover:shadow-md transition-all shrink-0 dark:bg-zinc-800 dark:text-white">
          Baca Panduan
        </button>
      </div>
    </div>
  );
}

