import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Emit a static site in `out/` that can be hosted on any static host.
  output: "export",
};

export default nextConfig;
