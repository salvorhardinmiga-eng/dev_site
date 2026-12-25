import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Ensure /music exports as /music/index.html for GitHub Pages
  trailingSlash: true,
};

export default nextConfig;
