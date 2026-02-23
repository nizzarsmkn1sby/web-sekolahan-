import { UserPlus, Upload, CreditCard, ClipboardCheck, MonitorCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Isi Formulir Online",
    desc: "Lengkapi biodata calon siswa, data orang tua/wali, dan pilih program keahlian yang diminati melalui dashboard.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Unggah Dokumen",
    desc: "Upload scan/foto dokumen persyaratan: KK, Akte Kelahiran, dan nilai raport semester terakhir.",
    icon: Upload,
  },
  {
    number: "03",
    title: "Bayar Biaya Daftar",
    desc: "Selesaikan pembayaran biaya pendaftaran untuk mengaktifkan status pendaftaran Anda.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Verifikasi Berkas",
    desc: "Datang ke sekolah dengan membawa berkas fisik asli untuk proses verifikasi dan pengambilan kartu ujian.",
    icon: ClipboardCheck,
  },
  {
    number: "05",
    title: "Ujian Seleksi",
    desc: "Ikuti ujian seleksi berbasis komputer (CBT) atau wawancara yang dijadwalkan di lokasi sekolah.",
    icon: MonitorCheck,
  },
];

export default function Steps() {
  return (
    <section className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <div className="section-divider" />
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">Alur Pendaftaran Siswa Baru</h2>
          <p className="text-gray-600 mt-3 max-w-2xl text-base leading-relaxed">
            Proses pendaftaran kami dirancang simpel dan transparan. Ikuti langkah-langkah di bawah ini, dan Anda bisa mendaftar sepenuhnya dari rumah.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group">
                {/* Step number + icon */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-blue-700 rounded-md flex items-center justify-center text-white shrink-0 group-hover:bg-blue-800 transition-colors">
                    <Icon size={20} />
                  </div>
                  <span className="text-3xl font-black text-gray-100 group-hover:text-blue-100 transition-colors select-none">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 leading-snug">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
