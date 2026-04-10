import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Privacy-focused configuration
  poweredByHeader: false, // Remove X-Powered-By header
  compress: true,
  
  // Docker deployment support
  output: 'standalone',
  
  // Additional privacy-focused configuration
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
