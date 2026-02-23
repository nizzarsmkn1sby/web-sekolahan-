"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Bell, X, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NotificationToast() {
  const [notifications, setNotifications] = useState<any[]>([]);

  // Function to add a demo notification
  const addNotification = (title: string, desc: string, type: 'success' | 'info') => {
    const id = Date.now();
    setNotifications(prev => [{ id, title, desc, type }, ...prev]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 6000);
  };

  useEffect(() => {
    // Simulate initial notifications when entering dashboard
    const timer = setTimeout(() => {
      addNotification(
        "Status Diperbarui!", 
        "Pembayaran Anda telah diverifikasi oleh tim keuangan.", 
        "success"
      );
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed top-24 right-8 z-[60] flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto w-80 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-4xl p-6 shadow-2xl flex items-start gap-4 relative overflow-hidden"
          >
            {n.type === 'success' ? (
              <div className="w-10 h-10 bg-green-50 dark:bg-green-950 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                <CheckCircle2 size={24} />
              </div>
            ) : (
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <Info size={24} />
              </div>
            )}
            
            <div className="flex-1 pr-4">
              <h4 className="text-sm font-black text-zinc-900 dark:text-white mb-1 uppercase tracking-wider">{n.title}</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-bold">{n.desc}</p>
            </div>

            <button 
              onClick={() => setNotifications(prev => prev.filter(item => item.id !== n.id))}
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
            
            <motion.div 
               initial={{ scaleX: 1 }}
               animate={{ scaleX: 0 }}
               transition={{ duration: 6, ease: "linear" }}
               className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-100 dark:bg-zinc-800 origin-left"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
