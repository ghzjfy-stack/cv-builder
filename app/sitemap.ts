import type { MetadataRoute } from "next";
import { listCategories } from "./lib/categories";
import { SITE_URL, absUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-25");
  return [
    { url: `${SITE_URL}/`, lastModified: now },
    { url: absUrl("/templates/"), lastModified: now },
    ...["/cv-no-experience","/cv-sales","/cv-tech","/cv-example"].map((path)=>({url:absUrl(path),lastModified:now})),
    ...["/terms.html", "/refund.html", "/privacy.html", "/contact.html"].map((path) => ({
      url: absUrl(path),
      lastModified: now
    })),
    ...listCategories().map((cat) => ({
      url: absUrl(`/templates/${cat.slug}/`),
      lastModified: now
    })),
  ];
}
