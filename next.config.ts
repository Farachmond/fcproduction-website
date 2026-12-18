import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compress: true,
  // /portaal is nu een "coming soon"-pagina (src/app/portaal/page.tsx).
  // Portaal live? Zet PORTAL_URL in Nav.tsx terug en stuur /portaal hier door naar het portaal.
  async redirects() {
    return [
      { source: "/portal", destination: "/portaal", permanent: false },
    ];
  },
};

export default nextConfig;
