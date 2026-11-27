import type { NextConfig } from "next";

/** Кеш 24 часа для sitemap и robots (SEO-маршруты редко меняются) */
const SEO_CACHE =
  "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  async redirects() {
    return [
      // Удалённый слаг → живая услуга (убирает 404 из Coverage)
      {
        source: "/:city/usluga/diagnostika-kondicionera",
        destination: "/:city/usluga/remont-kondicionera-utechki",
        permanent: true,
      },
      {
        source: "/usluga/diagnostika-kondicionera",
        destination: "/usluga/remont-kondicionera-utechki",
        permanent: true,
      },
      // Опечатка / старый слаг кузовного
      {
        source: "/:city/kuzovnye-remont",
        destination: "/:city/kuzovnoy-remont",
        permanent: true,
      },
      {
        source: "/kuzovnye-remont",
        destination: "/kuzovnoy-remont",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: SEO_CACHE }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: SEO_CACHE }],
      },
    ];
  },
};

export default nextConfig;
