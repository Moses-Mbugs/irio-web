import type { NextConfig } from "next";

// Static export: `next build` writes a plain static site to ./out, which is
// what GitHub Pages serves (see .github/workflows/deploy.yml).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
