"use client";

import { useState, useEffect } from "react";
import { 
  User, 
  Users, 
  MapPin, 
  FileText, 
  ArrowRight, 
  ArrowLeft, 
  Save, 
  Loader2,
  GraduationCap,
  Building2,
  Calendar,
  Phone
} from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function RegistrationWizard() {
  const router = useRouter();
  const params = useParams();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    // Step 1: Data Pribadi
    full_name: "",
    nik: "",
    birth_place: "",
    birth_date: "",
    gender: "",
    religion: "",
    // Step 2: Data Alamat
    address: "",
    city: "",
    province: "",
    postal_code: "",
    // Step 3: Data Sekolah Asal
    previous_school_name: "",
    graduation_year: "",
    // Step 4: Data Orang Tua
    father_name: "",
    mother_name: "",
    parent_phone: "",
  });

  useEffect(() => {
    // Populate with existing user data if available
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setFormData((prev: any) => ({ ...prev, full_name: u.name }));
    }
  }, []);

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call to save form
    setTimeout(() => {
      setLoading(false);
      // In a real app, we would update the registration status in the backend
      // and then redirect to the document upload step.
      alert("Formulir berhasil disimpan! Sekarang silakan unggah berkas pendukung.");
      router.push("/dashboard/registrations"); 
    }, 2000);
  };

  const steps = [
    { title: "Data Pribadi", icon: User },
    { title: "Alamat", icon: MapPin },
    { title: "Sekolah Asal", icon: Building2 },
    { title: "Data Orang Tua", icon: Users },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header Wizard */}
      <div className="mb-12">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Kembali
        </button>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Lengkapi Formulir Pendaftaran</h1>
        <p className="text-zinc-500 text-lg">Silakan isi data calon siswa dengan benar dan jujur.</p>
      </div>

      {/* Progress Stepper */}
      <div className="flex justify-between mb-12 relative px-4">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-zinc-100 dark:bg-zinc-800 -translate-y-1/2 z-0" />
        {steps.map((s, i) => (
          <div key={i} className="relative z-10 flex flex-col items-center gap-3">
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
              step > i + 1 ? "bg-green-500 text-white" :
              step === i + 1 ? "bg-blue-600 text-white shadow-xl shadow-blue-500/20 scale-110" :
              "bg-white border-2 border-zinc-100 text-zinc-400 dark:bg-zinc-900 dark:border-zinc-800"
            )}>
              <s.icon size={20} />
            </div>
            <span className={cn(
              "text-xs font-black uppercase tracking-widest",
              step === i + 1 ? "text-blue-600" : "text-zinc-400"
            )}>{s.title}</span>
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-[3rem] border border-zinc-100 shadow-2xl shadow-zinc-500/5 overflow-hidden dark:bg-zinc-900 dark:border-zinc-800">
        <form onSubmit={handleSubmit} className="p-10 md:p-12">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Nama Lengkap Sesuai Ijazah</label>
                    <input 
                      type="text" 
                      required
                      value={formData.full_name}
                      onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                      placeholder="Masukkan nama lengkap"
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">NIK (Nomor Induk Kependudukan)</label>
                    <input 
                      type="text" 
                      required
                      placeholder="16 Digit NIK"
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Tempat Lahir</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Tanggal Lahir</label>
                    <input 
                      type="date" 
                      required
                      className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Alamat Lengkap</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Nama Jalan, RT/RW, Kec, Kab"
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-8">
                   <input placeholder="Provinsi" className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                   <input placeholder="Kota / Kabupaten" className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Nama SMP / MTs Asal</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-4 focus:ring-blue-600/5 transition-all dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Tahun Lulus</label>
                  <select className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white">
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Nama Ayah Kandung</label>
                    <input type="text" required className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Nama Ibu Kandung</label>
                    <input type="text" required className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-black text-zinc-400 uppercase tracking-widest px-1">Nomor WA Orang Tua (Untuk Panggilan)</label>
                    <input type="text" required placeholder="08xxx" className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Wizard */}
          <div className="mt-16 flex justify-between items-center bg-zinc-50 -mx-12 -mb-12 p-8 dark:bg-zinc-800/50">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="px-8 py-4 text-zinc-500 font-bold hover:text-zinc-900 disabled:opacity-0 transition-all dark:hover:text-white"
            >
              Sebelumnya
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
              >
                Selanjutnya
                <ArrowRight size={20} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-10 py-4 bg-zinc-900 text-white rounded-2xl font-bold shadow-lg hover:bg-zinc-800 transition-all disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                Simpan Formulir
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
