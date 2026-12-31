import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Emit a static site in `out/` that can be hosted on any static host.
  output: "export",
  // Static export has no image optimization server; serve local assets as-is.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
