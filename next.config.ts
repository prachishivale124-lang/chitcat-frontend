import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Compress responses
  compress: true,

  // Disable X-Powered-By header (security)
  poweredByHeader: false,

  // Image optimization — add domains you load images from
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  // Experimental features
  experimental: {
    // Enable React compiler optimizations when available
    // reactCompiler: true,
  },
};

export default nextConfig;
