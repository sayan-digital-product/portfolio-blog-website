import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old multi-page routes now live on the single home page.
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: false },
      ...["/blog", "/videos", "/news", "/books", "/admin/editor"].map((source) => ({
        source,
        destination: "/",
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
