import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // 🔧 disables image optimization (helps with deployment issues)
  },
  reactStrictMode: true,
  // optional: if you load remote images, whitelist their domains here:
  // images: {
  //   domains: ["example.com"],
  // },
};

export default nextConfig;
