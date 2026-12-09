import type { NextConfig } from "next";

// GitHub Pages build: static files served from https://<user>.github.io/Plugsy-rebrand/
const pages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const, trailingSlash: true, basePath } : {}),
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
