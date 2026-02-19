import type { NextConfig } from "next";

// Cloudflare-friendly default: static export.
// This keeps hosting simple (Pages or Workers static assets) and is enough for:
// - Chat embedding (iframe)
// - Mission Control v1 (localStorage-backed)
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
