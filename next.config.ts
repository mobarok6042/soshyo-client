import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The browser calls /api/* on this site and Next.js forwards it to the Express
  // server. Login cookies therefore stay on one domain and survive page reloads.
  async rewrites() {
    const apiUrl = process.env.API_URL || "http://localhost:5000";
    return [{ source: "/api/:path*", destination: `${apiUrl}/api/:path*` }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
