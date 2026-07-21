import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Explicitly set root to the frontend folder so Turbopack doesn't
    // walk up to the parent directory when scanning for files.
    root: __dirname,
  },
};

export default nextConfig;
