import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  async redirects() {
    const movedPages = [
      ["/ceramic-coating", "/services/ceramic-coating"],
      ["/interior-detailing", "/services/interior-detailing"],
      ["/paint-correction", "/services/paint-correction"],
      ["/wash-and-wax", "/services/wash-and-wax"],
      ["/paint-protection-film", "/services/paint-protection-film"],
      ["/ppf", "/services/paint-protection-film"],
    ] as const;

    return movedPages.flatMap(([source, destination]) => [
      { source, destination, statusCode: 301 },
      { source: `${source}/`, destination, statusCode: 301 },
    ]);
  },
  images: {
    formats: ["image/avif", "image/webp"],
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
