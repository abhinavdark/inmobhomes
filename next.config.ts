import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    dangerouslyAllowLocalIP: true,
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "app-api.paagees.com",
        pathname: "/uploads/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/proyectos",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/alquiler-vacacional",
        destination: "/alquiler?tipo=vacacional",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
