import type { NextConfig } from "next";

// ── Allowed domains for Content Security Policy ────────────────
const CSP_DIRECTIVES = [
  // Default: only same origin
  `default-src 'self'`,

  // Scripts: self + Midtrans Snap + Google (analytics/fonts)
  `script-src 'self' 'unsafe-inline' https://app.midtrans.com https://app.sandbox.midtrans.com https://www.googletagmanager.com https://www.google-analytics.com`,

  // Styles: self + Google Fonts + inline (needed by Tailwind)
  `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,

  // Fonts: self + Google Fonts CDN
  `font-src 'self' https://fonts.gstatic.com`,

  // Images: self + data URIs + Unsplash + Midtrans
  `img-src 'self' data: blob: https://images.unsplash.com https://*.midtrans.com`,

  // Connect: API backend + Midtrans + Google Analytics
  `connect-src 'self' ${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"} https://*.midtrans.com https://www.google-analytics.com`,

  // Frames: only Midtrans 3DS popup
  `frame-src https://*.midtrans.com`,

  // No plugins (Flash etc)
  `object-src 'none'`,

  // Base URI: self only (prevent base-tag hijacking)
  `base-uri 'self'`,

  // Forms: self only
  `form-action 'self'`,

  // Upgrade insecure requests in production
  ...(process.env.NODE_ENV === "production" ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  // ── Performance ───────────────────────────────────────────────
  compress: true,
  poweredByHeader: false,           // Remove X-Powered-By: Next.js header

  // ── Image Optimization ────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400 * 30,    // 30 days
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.midtrans.com" },
    ],
  },

  // ── Experimental ─────────────────────────────────────────────
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  // ── HTTP Headers (Security + Cache) ───────────────────────────
  async headers() {
    return [
      {
        // ── Global security headers on every response ──────────
        source: "/(.*)",
        headers: [
          // Prevent MIME sniffing
          { key: "X-Content-Type-Options",          value: "nosniff" },
          // Prevent clickjacking
          { key: "X-Frame-Options",                 value: "DENY" },
          // Disable XSS Auditor (deprecated, handled by CSP)
          { key: "X-XSS-Protection",                value: "0" },
          // Referrer policy
          { key: "Referrer-Policy",                 value: "strict-origin-when-cross-origin" },
          // Permissions policy (disable camera/mic/geo unless needed)
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(self https://app.midtrans.com https://app.sandbox.midtrans.com)",
          },
          // HSTS: force HTTPS for 1 year (production only)
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" }]
            : []),
          // Content Security Policy
          { key: "Content-Security-Policy",         value: CSP_DIRECTIVES },
          // Cross-origin isolation (needed for SharedArrayBuffer)
          { key: "Cross-Origin-Opener-Policy",      value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Resource-Policy",    value: "same-origin" },
          { key: "Cross-Origin-Embedder-Policy",    value: "unsafe-none" },       // relaxed for Midtrans
        ],
      },
      {
        // ── Long cache for immutable static assets ─────────────
        source: "/(.*)\\.(js|css|woff2|png|jpg|jpeg|svg|ico|webp|avif)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // ── API routes — no cache ──────────────────────────────
        source: "/api/(.*)",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
    ];
  },

  // ── Redirects ─────────────────────────────────────────────────
  async redirects() {
    return [
      // Normalise trailing slashes
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
