import type { MetadataRoute } from "next";
import { PAGE_SERVICES, SITE } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const pages = [
    "",
    "/about",
    "/services",
    "/service-areas",
    "/pricing",
    "/gallery",
    "/get-a-quote",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];
  return [
    ...pages.map((p) => ({ url: p ? `${base}${p}` : `${base}/`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...PAGE_SERVICES.map((s) => ({
      url: `${base}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
