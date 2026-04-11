import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  
  compiler: {
    removeConsole: process.env.NODE_ENV !== "development",
  },

  images: {
    deviceSizes: [640, 768, 1024, 1280, 1920],
    imageSizes: [32, 48, 64, 96],
  },
};

export default nextConfig;