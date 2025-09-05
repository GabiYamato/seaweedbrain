import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
  images: {
    domains: ['localhost'],
  },
  // Enable static exports for better Vercel deployment
  output: 'standalone',
};

export default nextConfig;
