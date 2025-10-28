import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ['images.vexels.com', 'fakestoreapi.com', 'img.freepik.com'],
  }
};

export default nextConfig;
