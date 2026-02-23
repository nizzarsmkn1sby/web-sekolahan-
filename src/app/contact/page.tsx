"use client";

import { useState } from "react";
import api from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/layout/PageHeader";
import { Mail, Phone, MapPin, Send, MessageSquare, Instagram, Facebook, Youtube, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setFormError(null);
    try {
      const tenantId = process.env.NEXT_PUBLIC_TENANT_ID || "smk-nusantara";
      await api.post(`/${tenantId}/public/contact`, formData);
      setSuccess("Pesan Anda telah berhasil terkirim. Terima kasih!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg = apiErr.response?.data?.message ||
        "Gagal mengirim pesan. Periksa koneksi Anda dan coba lagi.";
      setFormError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHeader
        title="Hubungi Kami"
        subtitle="Punya pertanyaan seputar pendaftaran atau butuh informasi lebih lanjut? Tim kami siap membantu."
        accent="Kontak Sekolah"
        breadcrumbs={[{ label: "Hubungi Kami" }, { label: "Kontak Kami" }]}
      />

      {/* Contact Content */}
      <section id="message" className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Info (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#1a3a6b] p-7 rounded-lg text-white shadow-xl">
                <h3 className="text-lg font-black mb-7">Informasi Kontak</h3>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-9 h-9 bg-white/15 rounded-md flex items-center justify-center shrink-0">
                      <MapPin size={17} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-200 text-[10px] uppercase tracking-widest mb-1">Alamat</h4>
                      <p className="font-semibold text-sm">Jl. Pendidikan No. 1, Jakarta Selatan</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-9 h-9 bg-white/15 rounded-md flex items-center justify-center shrink-0">
                      <Phone size={17} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-200 text-[10px] uppercase tracking-widest mb-1">Telepon</h4>
                      <p className="font-semibold text-sm">(021) 1234-5678</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-9 h-9 bg-white/15 rounded-md flex items-center justify-center shrink-0">
                      <Mail size={17} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-200 text-[10px] uppercase tracking-widest mb-1">Email</h4>
                      <p className="font-semibold text-sm">info@smknusantara.id</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-white/20 flex gap-4">
                  <a href="#" className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-white/25 transition-all"><Instagram size={16} /></a>
                  <a href="#" className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-white/25 transition-all"><Facebook size={16} /></a>
                  <a href="#" className="w-9 h-9 bg-white/10 rounded flex items-center justify-center hover:bg-white/25 transition-all"><Youtube size={16} /></a>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-green-100 text-green-600 rounded-md flex items-center justify-center">
                    <MessageSquare size={17} />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Live WhatsApp</h4>
                </div>
                <p className="text-gray-500 text-sm mb-5">Butuh respon cepat? Hubungi admin melalui WhatsApp.</p>
                <a href="https://wa.me/628123456789" target="_blank" className="block w-full py-3 bg-green-500 text-white rounded text-center font-bold text-sm hover:bg-green-600 transition-all">
                  Chat di WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form (8 cols) */}
            <div className="lg:col-span-8">
              <div className="bg-white border border-gray-200 rounded-lg p-8">
                <div className="section-divider" />
                <h2 className="text-2xl font-black text-gray-900 mb-2">Kirim Pesan</h2>
                <p className="text-gray-500 text-sm mb-8">Isi formulir di bawah ini, kami akan merespon melalui email dalam 1x24 jam.</p>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {success && (
                    <div className="p-4 bg-green-50 text-green-700 rounded border border-green-200 flex items-center gap-3">
                      <CheckCircle2 size={20} />
                      <p className="font-semibold text-sm">{success}</p>
                    </div>
                  )}
                  {formError && (
                    <div className="p-4 bg-red-50 text-red-600 rounded border border-red-200 text-sm font-medium">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">Nama Lengkap</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20 focus:border-[#1a3a6b]"
                        placeholder="Contoh: Budi Santoso"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Aktif</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20 focus:border-[#1a3a6b]"
                        placeholder="nama@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Subjek Pesan</label>
                    <input 
                      type="text" 
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20 focus:border-[#1a3a6b]"
                      placeholder="Apa yang ingin Anda tanyakan?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Detail Pesan</label>
                    <textarea 
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20 focus:border-[#1a3a6b]"
                      placeholder="Tuliskan pesan Anda secara lengkap di sini..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#1a3a6b] text-white rounded font-bold text-sm hover:bg-[#0d2650] transition-all shadow-md disabled:opacity-50"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={18} />
                    ) : (
                      <>
                        Kirim Pesan
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-80 w-full bg-gray-100 relative overflow-hidden border-t border-gray-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="text-[#1a3a6b] mx-auto mb-3" size={36} />
            <h3 className="font-bold text-gray-900 mb-1">Lokasi Sekolah</h3>
            <p className="text-gray-500 text-sm">Jl. Pendidikan No. 1, Jakarta Selatan, 12345</p>
            <a href="https://maps.google.com" target="_blank" className="inline-block mt-4 px-5 py-2.5 bg-[#1a3a6b] text-white rounded text-sm font-bold hover:bg-[#0d2650] transition-colors">
              Buka di Google Maps
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
