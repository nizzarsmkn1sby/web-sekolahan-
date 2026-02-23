"use client";

import { motion } from "framer-motion";
import { 
  Download, 
  ArrowLeft, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  User, 
  ShieldCheck,
  QrCode,
  GraduationCap
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ExamCardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleDownload = () => {
    window.print();
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-10 no-print">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft size={16} /> Kembali
        </button>
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
        >
          <Download size={20} />
          Download PDF / Cetak
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[3rem] border-4 border-zinc-100 dark:border-zinc-800 shadow-2xl overflow-hidden print:border-zinc-400 print:shadow-none print:rounded-none"
      >
        {/* Header Kartu */}
        <div className="bg-zinc-900 dark:bg-zinc-950 p-10 text-white flex flex-col md:flex-row justify-between items-center gap-8 print:bg-black">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center">
              <GraduationCap size={40} />
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight">Kartu Peserta Ujian</h1>
              <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">PPDB Online TA 2024/2025</p>
            </div>
          </div>
          <div className="text-center md:text-right">
             <h2 className="text-xl font-black">SMK NUSANTARA JAYA</h2>
             <p className="text-xs text-zinc-500 font-bold uppercase">Terakreditasi A • NPSN: 20100001</p>
          </div>
        </div>

        <div className="p-10 md:p-12 bg-white flex flex-col md:flex-row gap-12">
          {/* Foto & QR */}
          <div className="flex flex-col items-center gap-8 shrink-0">
             <div className="w-48 h-64 bg-zinc-100 border-2 border-dashed border-zinc-200 rounded-2xl flex items-center justify-center text-zinc-400 overflow-hidden relative">
                <User size={80} className="opacity-20" />
                <span className="absolute bottom-4 text-[10px] font-black uppercase text-zinc-400">PAS FOTO 3X4</span>
             </div>
             <div className="p-4 border-2 border-zinc-100 rounded-3xl bg-zinc-50 flex flex-col items-center">
                <QrCode size={100} className="text-zinc-900" />
                <p className="text-[10px] font-black uppercase text-zinc-400 mt-2">VERIFIED PKV-901</p>
             </div>
          </div>

          {/* Data Peserta */}
          <div className="flex-1 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10">
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Nomor Pendaftaran</p>
                  <p className="text-xl font-black text-zinc-900">REG-2024-00001</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Nama Peserta</p>
                  <p className="text-xl font-black text-zinc-900 uppercase">{user.name}</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Pilihan Jurusan</p>
                  <p className="text-lg font-bold text-zinc-900">Teknik Komputer dan Jaringan</p>
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Gedung / Ruangan</p>
                  <p className="text-lg font-bold text-zinc-900">Lab Komputer Dasar 1</p>
               </div>
            </div>

            <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 space-y-6 print:bg-blue-50">
               <div className="flex items-center gap-3 text-blue-600 mb-2">
                  <Calendar size={24} />
                  <h3 className="font-black uppercase tracking-wider">Jadwal Ujian Offline</h3>
               </div>
               <div className="grid grid-cols-2 gap-8 text-sm">
                  <div>
                     <p className="text-zinc-500 font-bold mb-1">Tanggal & Waktu</p>
                     <p className="text-zinc-900 font-black">25 Februari 2024</p>
                     <p className="text-blue-600 font-bold">08:00 WIB - Selesai</p>
                  </div>
                  <div>
                     <p className="text-zinc-500 font-bold mb-1">Mata Ujian</p>
                     <p className="text-zinc-900 font-black">Tes Kompetensi Dasar</p>
                     <p className="text-zinc-900 font-black">Tes Wawancara</p>
                  </div>
               </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-zinc-100">
               <h4 className="text-xs font-black uppercase text-zinc-900 flex items-center gap-2">
                 <ShieldCheck size={16} className="text-green-600" />
                 Instruksi Peserta:
               </h4>
               <ul className="text-[11px] text-zinc-500 space-y-1.5 list-disc pl-4 font-bold">
                 <li>Membawa cetakan kartu ujian ini saat datang ke sekolah.</li>
                 <li>Membawa alat tulis lengkap (Pensil 2B, Penghapus).</li>
                 <li>Berpakaian seragam sekolah asal rapi dan bersepatu.</li>
                 <li>Hadir 30 menit sebelum ujian dimulai.</li>
               </ul>
            </div>
          </div>
        </div>

        {/* Footer Kartu */}
        <div className="bg-zinc-50 p-6 text-center border-t border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 print:bg-white">
           <p className="text-[10px] text-zinc-400 font-bold italic">Kartu ini dikeluarkan secara resmi melalui Sistem PPDB Online SMK Nusantara Jaya. Segala bentuk pemalsuan akan dikenakan sanksi.</p>
        </div>
      </motion.div>

      <style jsx global>{`
        @media print {
          body { background-color: white !important; }
          .no-print { display: none !important; }
          .print-p-0 { padding: 0 !important; }
        }
      `}</style>
    </div>
  );
}
