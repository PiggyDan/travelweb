import type { NextConfig } from "next";

// The FastAPI backend (see backend/README.md). Browsers only ever talk to this
// site: `/api/*` is proxied there, so session cookies stay first-party.
// Trailing slashes are stripped: "https://host/" would proxy to "//api/…", which the
// backend redirects to a relative "/api/…" — and the browser follows that back to this site.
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
    // Versioned files (scripts/copy-maplibre-worker.mjs) never change under the same name.
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/vendor/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    // Photos are self-hosted under /public/images. If a CDN or the FastAPI
    // media server is introduced later, allow its host here, e.g.:
    // remotePatterns: [new URL("https://media.eternalskytour.com/**")],
  },
};

export default nextConfig;
