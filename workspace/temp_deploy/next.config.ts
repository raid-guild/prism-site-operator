import path from "node:path";
import type { NextConfig } from "next";

const adminAppOrigin = process.env.ADMIN_APP_ORIGIN ?? "http://127.0.0.1:4433";
const siteBasePath = process.env.SITE_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath: siteBasePath || undefined,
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
