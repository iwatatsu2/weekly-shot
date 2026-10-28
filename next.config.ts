import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel従量課金対策：画像最適化（Image Optimization）を使わない
  images: { unoptimized: true },
};

export default nextConfig;
