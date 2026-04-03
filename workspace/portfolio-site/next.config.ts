import path from "node:path";
import type { NextConfig } from "next";

const adminAppOrigin = process.env.ADMIN_APP_ORIGIN ?? "http://127.0.0.1:4433";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${adminAppOrigin}/api/:path*`,
      },
      {
        source: "/uploads/:path*",
        destination: `${adminAppOrigin}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
