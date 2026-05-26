import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    API: process.env.API,
  },
  images: {
    domains: [
      "ghchart.rshah.org",
      "media.licdn.com",
      "www.dicoding.com",
      "images.unsplash.com",
      "i.pravatar.cc",
    ],
  },
};

export default nextConfig;
