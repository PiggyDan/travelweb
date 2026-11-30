import type { NextConfig } from "next";

// The Steppeum API (FastAPI). Same backend as steppeum.com; Learn routes live under /api/learn/*.
const backendUrl = (process.env.BACKEND_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");

// Sent on every page: HTTPS only (1 year; subdomains not forced, so a future non-HTTPS one still works), no framing (clickjacking on the
// sign-in pages), no MIME sniffing, no full URLs leaked to other sites, and no camera/mic/location.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The free-lessons page was removed (owner's decision, 2026-11-30); old links go to Explore.
  async redirects() {
    return [{ source: "/:locale(en|mn)/free-lessons", destination: "/:locale/explore", permanent: true }];
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
};

export default nextConfig;
