import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";
import { industries } from "@/lib/industries";
import { images } from "@/lib/images";

// Only canonical, indexable URLs. No priority/changefreq (Google ignores both).
// lastModified is emitted only where a real date exists — articles use their
// published/updated date; static pages omit it rather than ship a fake one.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/services` },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
    })),
    { url: `${site.url}/industries` },
    ...industries.map((i) => ({
      url: `${site.url}/industries/${i.slug}`,
      images: [`${site.url}${images[i.image].file}`],
    })),
    { url: `${site.url}/process` },
    { url: `${site.url}/pricing` },
    { url: `${site.url}/about` },
    { url: `${site.url}/contact` },
    { url: `${site.url}/insights` },
    ...articles.map((a) => ({
      url: `${site.url}/insights/${a.slug}`,
      lastModified: new Date(a.updated ?? a.date),
    })),
    { url: `${site.url}/privacy` },
    { url: `${site.url}/terms` },
    { url: `${site.url}/refund-policy` },
  ];
}
