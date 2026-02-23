"use client";

import { useState, useEffect } from "react";
import { 
  Bell, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Trash2,
  MoreHorizontal,
  Info
} from "lucide-react";
import { motion } from "framer-motion";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    // Mock data for notifications
    setNotifications([
      {
        id: 1,
        title: "Selamat Datang di PPDB Online!",
        message: "Akun Anda telah berhasil dibuat. Silakan lengkapi profil Anda untuk mulai melakukan pendaftaran.",
        type: "info",
        date: "Baru saja",
        isRead: false,
      },
      {
        id: 2,
        title: "Tagihan Pendaftaran Terbit",
        message: "Tagihan pendaftaran Gelombang 1 untuk jurusan TKJ telah tersedia. Silakan lakukan pembayaran.",
        type: "warning",
        date: "2 jam yang lalu",
        isRead: true,
      },
    ]);
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "info": return <Info className="text-blue-600" size={24} />;
      case "success": return <CheckCircle2 className="text-green-600" size={24} />;
      case "warning": return <AlertCircle className="text-orange-600" size={24} />;
      default: return <Bell className="text-zinc-400" size={24} />;
    }
  };

  return (
    <div className="max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-white mb-2">Notifikasi</h1>
          <p className="text-zinc-500">Pantau aktivitas terbaru dan informasi penting untuk Anda.</p>
        </div>
        <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Tandai semua dibaca</button>
      </div>

      <div className="bg-white rounded-[3rem] border border-zinc-100 overflow-hidden shadow-xl shadow-zinc-500/5 dark:bg-zinc-900 dark:border-zinc-800">
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {notifications.map((n, idx) => (
            <motion.div 
              key={n.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-8 hover:bg-zinc-50 transition-all cursor-pointer relative group dark:hover:bg-zinc-800/50 ${!n.isRead ? 'bg-blue-50/30 dark:bg-blue-900/5' : ''}`}
            >
              {!n.isRead && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />
              )}
              
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-zinc-100 shrink-0 dark:bg-zinc-800 dark:border-zinc-700">
                  {getTypeIcon(n.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-black text-zinc-900 dark:text-white ${!n.isRead ? 'text-lg' : 'text-base opacity-80'}`}>
                      {n.title}
                    </h3>
                    <span className="text-xs font-bold text-zinc-400 whitespace-nowrap">{n.date}</span>
                  </div>
                  <p className="text-zinc-600 text-sm leading-relaxed dark:text-zinc-400 max-w-2xl">
                    {n.message}
                  </p>
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-2 text-zinc-400 hover:text-red-500">
                     <Trash2 size={20} />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="p-20 text-center">
            <Bell size={48} className="mx-auto text-zinc-300 mb-6" />
            <p className="text-zinc-500 font-bold">Tidak ada notifikasi baru.</p>
          </div>
        )}

        <div className="p-6 bg-zinc-50 text-center dark:bg-zinc-800/50">
           <button className="text-sm font-bold text-zinc-400 hover:text-zinc-900 dark:hover:text-white">Lihat notifikasi lama</button>
        </div>
      </div>
    </div>
  );
}
