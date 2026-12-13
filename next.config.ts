import type { NextConfig } from "next";

const allowLocalWp =
  process.env.NODE_ENV !== "production" ||
  process.env.WORDPRESS_BASE_URL?.includes("localhost") ||
  process.env.WORDPRESS_BASE_URL?.includes("127.0.0.1");

const nextConfig: NextConfig = {
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/home/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
    ];
  },
  images: {
    dangerouslyAllowLocalIP: allowLocalWp,
    remotePatterns: [
      ...(allowLocalWp
        ? [
            {
              protocol: "http" as const,
              hostname: "localhost",
              port: "8080",
              pathname: "/wp-content/uploads/**",
            },
            {
              protocol: "http" as const,
              hostname: "127.0.0.1",
              port: "8080",
              pathname: "/wp-content/uploads/**",
            },
          ]
        : []),
      {
        protocol: "https",
        hostname: "encoreexecutive.co.uk",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "*.encoreexecutive.co.uk",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
