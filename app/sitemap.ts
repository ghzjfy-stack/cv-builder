import type { MetadataRoute } from "next";
import { listCategories } from "./lib/categories";
import { SITE_URL, absUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absUrl("/templates/"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...["/cv-no-experience", "/cv-sales", "/cv-tech", "/cv-example"].map((path) => ({
      url: absUrl(path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...["/terms.html", "/refund.html", "/privacy.html", "/contact.html"].map((path) => ({
      url: absUrl(path),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...listCategories().map((cat) => ({
      url: absUrl(`/templates/${cat.slug}/`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
