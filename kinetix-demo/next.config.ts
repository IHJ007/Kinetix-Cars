import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Performance optimizations for faster file system */
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV !== "development",
  },
  // Enable caching for faster rebuilds
  /*generateBuildId: async () => {
    return "kinetix-demo-build";*/
  },
  // Optimize images and assets
  images: {
    deviceSizes: [640, 768, 1024, 1280, 1920],
    imageSizes: [32, 48, 64, 96],
  },
  // Turbopack configuration for Next.js 16+
  turbopack: {
    // Enable optimizations for faster development
    resolveExtensions: [".tsx", ".ts", ".js", ".jsx", ".json"],
  },
};

export default nextConfig;
