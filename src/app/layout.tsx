import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/layout/WhatsAppWidget";
import NotificationToast from "@/components/layout/NotificationToast";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "PPDB Online — SMK Nusantara Jaya",
    template: "%s — SMK Nusantara Jaya",
  },
  description:
    "Sistem Penerimaan Peserta Didik Baru (PPDB) Online SMK Nusantara Jaya. Daftarkan diri Anda dengan mudah, cepat, dan transparan.",
  keywords:
    "PPDB, SMK Nusantara Jaya, pendaftaran siswa baru, sekolah menengah kejuruan, TKJ, RPL, multimedia",
  authors: [{ name: "SMK Nusantara Jaya" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SMK Nusantara Jaya",
    title: "PPDB Online — SMK Nusantara Jaya",
    description:
      "Daftarkan diri ke SMK Nusantara Jaya secara online. Proses cepat, mudah, dan transparan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${lora.variable}`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1e3a55" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className={`${plusJakartaSans.className} antialiased`}>
        <div className="page-transition">
          {children}
        </div>
        <NotificationToast />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
