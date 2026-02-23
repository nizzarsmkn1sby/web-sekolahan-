"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

type Breadcrumb = { label: string; href?: string };

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  accent?: string;
  variant?: "navy" | "teal" | "gold";
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  accent,
  variant = "navy",
}: PageHeaderProps) {

  const gradients: Record<string, string> = {
    navy: "linear-gradient(135deg, #1e3a55 0%, #0d2a42 60%, #1a3a55 100%)",
    teal: "linear-gradient(135deg, #1e3a55 0%, #1a7872 100%)",
    gold: "linear-gradient(135deg, #0d2a42 0%, #1e3a55 50%, #8a5e0f 100%)",
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: gradients[variant] }}
    >
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Soft glow */}
      <div
        className="absolute top-0 right-0 w-96 h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 80% 50%, rgba(197,137,42,0.15) 0%, transparent 60%)",
        }}
      />

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px]"
        style={{ background: "linear-gradient(90deg, #c5892a, #e8b84a, #1a7872)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 animate-slide-up">
        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 mb-4 flex-wrap">
            <Link href="/" className="flex items-center gap-1 text-xs font-medium transition-colors" style={{ color: "rgba(255,255,255,0.5)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
            >
              <Home size={11} /> Beranda
            </Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={11} style={{ color: "rgba(255,255,255,0.3)" }} />
                {b.href ? (
                  <Link href={b.href} className="text-xs font-medium transition-colors" style={{ color: "rgba(255,255,255,0.5)" }}>{b.label}</Link>
                ) : (
                  <span className="text-xs font-medium text-white">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Accent label */}
        {accent && (
          <div className="inline-flex items-center gap-2 mb-3">
            <span
              className="w-5 h-0.5 rounded-full inline-block"
              style={{ background: "#c5892a" }}
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: "#c5892a" }}>
              {accent}
            </p>
          </div>
        )}

        {/* Title */}
        <h1 className="text-2xl md:text-[2.25rem] font-black text-white leading-tight mb-3">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm md:text-base max-w-2xl leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
