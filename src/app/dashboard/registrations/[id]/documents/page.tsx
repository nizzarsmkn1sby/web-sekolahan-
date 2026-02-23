"use client";

import { useState } from "react";
import { 
  FileUp, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  ArrowRight,
  FileText,
  Trash2,
  Loader2,
  Image as ImageIcon
} from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";

export default function DocumentUpload() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [uploads, setUploads] = useState<any>({
    foto: { status: "empty" },
    kk: { status: "empty" },
    akta: { status: "empty" },
    raport: { status: "empty" },
  });

  const handleUpload = (type: string) => {
    setLoading(true);
    // Simulate upload
    setTimeout(() => {
      setUploads({
        ...uploads,
        [type]: { status: "uploaded", fileName: `${type}_scanned.pdf` }
      });
      setLoading(false);
    }, 1500);
  };

  const docs = [
    { key: "foto", title: "Pas Foto Terbaru", desc: "Ukuran 3x4, latar belakang biru/merah, format JPG/PNG." },
    { key: "kk", title: "Kartu Keluarga (KK)", desc: "Scan KK asli yang masih berlaku, format PDF/JPG." },
    { key: "akta", title: "Akta Kelahiran", desc: "Scan akta kelahiran asli siswa, format PDF/JPG." },
    { key: "raport", title: "Raport Semester Terakhir", desc: "Halaman identitas dan nilai semester 5, format PDF." },
  ];

  return (
    <div className="max-w-4xl mx-auto">
       <div className="mb-12">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Kembali
        </button>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Unggah Berkas Pendaftaran</h1>
        <p className="text-zinc-500 text-lg">Pastikan scan dokumen terlihat jelas dan tidak terpotong.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {docs.map((doc, idx) => (
          <motion.div 
            key={doc.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-[2.5rem] border border-zinc-100 p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 dark:bg-blue-900/10">
              {doc.key === 'foto' ? <ImageIcon size={32} /> : <FileText size={32} />}
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{doc.title}</h3>
              <p className="text-sm text-zinc-500">{doc.desc}</p>
              
              {uploads[doc.key].status === 'uploaded' && (
                <div className="mt-3 flex items-center justify-center md:justify-start gap-2 text-green-600 font-bold text-sm">
                  <CheckCircle2 size={16} />
                  <span>{uploads[doc.key].fileName}</span>
                </div>
              )}
            </div>

            <div className="shrink-0 w-full md:w-auto">
              {uploads[doc.key].status === 'empty' ? (
                <button 
                  onClick={() => handleUpload(doc.key)}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <FileUp size={20} />
                  Unggah File
                </button>
              ) : (
                <button 
                  onClick={() => setUploads({...uploads, [doc.key]: { status: 'empty' }})}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all dark:bg-red-900/10 dark:text-red-400"
                >
                  <Trash2 size={20} />
                  Hapus
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 flex justify-end">
        <button 
          onClick={() => router.push("/dashboard/registrations")}
          className="flex items-center gap-3 px-10 py-5 bg-blue-600 text-white rounded-4xl font-black text-lg shadow-2xl shadow-blue-600/20 hover:scale-105 transition-all"
        >
          Selesai Unggah Berkas
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
