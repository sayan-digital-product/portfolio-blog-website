import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old multi-page routes now live on the single home page.
  async redirects() {
    return [
      // Send the Netlify addresses to the real domain so search engines see one copy.
      // Exact host names only, so deploy previews keep working.
      ...["sayanbanerjee-portfolio.netlify.app", "sayanbanerjee-portfolio-site.netlify.app"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://sayanbanerjee.in/:path*",
        permanent: true,
      })),
      { source: "/contact", destination: "/#contact", permanent: true },
      ...["/blog", "/videos", "/news", "/books", "/admin/editor"].map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
