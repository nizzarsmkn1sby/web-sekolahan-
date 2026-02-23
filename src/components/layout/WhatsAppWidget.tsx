"use client";

import { MessageCircle, X, Send, Phone } from "lucide-react";
import { useState, useEffect } from "react";

const WA_PHONE   = "6281234567890"; // Ganti dengan nomor WhatsApp Admin
const WA_MESSAGE = "Halo Admin, saya ingin bertanya tentang pendaftaran PPDB...";

export default function WhatsAppWidget() {
  const [isOpen,       setIsOpen]       = useState(false);
  const [showTooltip,  setShowTooltip]  = useState(false);
  const [tooltipHidden, setTooltipHidden] = useState(false);

  // Show tooltip after 3 seconds, auto-hide after 8 seconds
  useEffect(() => {
    const show = setTimeout(() => setShowTooltip(true), 3000);
    const hide = setTimeout(() => { setShowTooltip(false); setTooltipHidden(true); }, 8000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  const openWA = () => {
    window.open(
      `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(WA_MESSAGE)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* Tooltip bubble */}
      {showTooltip && !isOpen && !tooltipHidden && (
        <div
          className="animate-scale-in"
          style={{
            background: "#fff",
            border: "1px solid #dde6ef",
            padding: "8px 14px",
            borderRadius: "20px",
            boxShadow: "0 4px 20px rgba(30,58,85,0.12)",
            fontSize: "12.5px",
            fontWeight: 700,
            color: "#364558",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          Butuh bantuan? Chat kami! 👋
        </div>
      )}

      {/* Chat panel */}
      {isOpen && (
        <div
          className="animate-scale-in"
          style={{
            width: "300px",
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 12px 48px rgba(30,58,85,0.18)",
            overflow: "hidden",
            border: "1px solid #dde6ef",
          }}
        >
          {/* Header */}
          <div
            className="relative overflow-hidden p-5 text-white"
            style={{ background: "linear-gradient(135deg, #128c7e, #25d366)" }}
          >
            <div
              className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-20"
              style={{ background: "#fff" }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "#a7f3d0" }}
                />
                <p className="text-xs font-bold opacity-80 uppercase tracking-wider">Online Sekarang</p>
              </div>
              <h3 className="font-black text-base">PPDB Helpdesk</h3>
              <p className="text-xs opacity-75">Tim kami siap membantu Anda</p>
            </div>
          </div>

          {/* Message bubble */}
          <div className="p-4" style={{ background: "#f4f7fb" }}>
            <div
              className="p-3 rounded-xl rounded-tl-none text-sm leading-relaxed mb-4"
              style={{ background: "#fff", border: "1px solid #dde6ef", color: "#364558" }}
            >
              <p className="text-[11px] font-bold mb-1" style={{ color: "#128c7e" }}>Admin PPDB</p>
              Halo! Ada yang bisa kami bantu mengenai proses pendaftaran?
            </div>

            <button
              onClick={openWA}
              className="w-full py-3 font-bold text-sm text-white rounded-xl flex items-center justify-center gap-2 transition-opacity"
              style={{ background: "linear-gradient(135deg, #128c7e, #25d366)" }}
              onMouseEnter={(e) => { (e.currentTarget).style.opacity = "0.9"; }}
              onMouseLeave={(e) => { (e.currentTarget).style.opacity = "1"; }}
            >
              <Send size={15} />
              Mulai Chat WhatsApp
            </button>

            <a
              href={`tel:+${WA_PHONE}`}
              className="mt-2 w-full py-2.5 font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              style={{ background: "#e8f0f8", color: "#1e3a55" }}
            >
              <Phone size={13} />
              Atau Telepon Langsung
            </a>
          </div>
        </div>
      )}

      {/* FAB Button */}
      <button
        onClick={() => { setIsOpen((o) => !o); setShowTooltip(false); }}
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300"
        style={{
          background: isOpen
            ? "linear-gradient(135deg, #1e3a55, #2a5073)"
            : "linear-gradient(135deg, #128c7e, #25d366)",
          transform: isOpen ? "rotate(0deg)" : "rotate(0deg)",
        }}
        aria-label={isOpen ? "Tutup chat" : "Buka chat WhatsApp"}
      >
        {isOpen
          ? <X size={22} className="text-white" />
          : <MessageCircle size={22} className="text-white" />
        }
        {/* Notification dot */}
        {!isOpen && (
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white animate-pulse"
            style={{ background: "#ef4444" }}
          />
        )}
      </button>
    </div>
  );
}
