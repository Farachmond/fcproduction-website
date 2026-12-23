import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compress: true,
  // Kort adres naar het klantenportaal: fcproduction.nl/portaal
  async redirects() {
    return [
      { source: "/portaal", destination: "https://portal.fcproduction.nl/login", permanent: false },
      { source: "/portal", destination: "https://portal.fcproduction.nl/login", permanent: false },
    ];
  },
};

export default nextConfig;
