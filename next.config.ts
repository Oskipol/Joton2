import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      // www → non-www
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.joton.io" }],
        destination: "https://joton.io/:path*",
        permanent: true,
      },
      // Zbędne .html na końcu — usuń rozszerzenie
      {
        source: "/docs/:path*.html",
        destination: "/docs/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/docs",
        destination: "/docs/index.html",
      },
      {
        source: "/docs/:path*",
        destination: "/docs/:path*",
      },
    ];
  },
};

export default nextConfig;
