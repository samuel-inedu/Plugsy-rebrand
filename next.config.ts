import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [48, 96, 160, 256, 384],
  },
};

export default nextConfig;
