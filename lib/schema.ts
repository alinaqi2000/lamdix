import { site } from "./site";
import { services } from "./services";
import type { Article } from "./articles";
import type { Service } from "./services";
import type { StockImage } from "./images";

/**
 * JSON-LD builders. The home page defines the real Organization and WebSite
 * nodes; every other route references the Organization by its stable @id
 * instead of re-declaring a separate inline Organization object.
 */
export const ORG_ID = `${site.url}/#org`;
export const SITE_ID = `${site.url}/#site`;

export const orgRef = () => ({ "@id": ORG_ID });

type Crumb = { name: string; item: string };

export function breadcrumbList(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

export function faqPage(faq: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        url: site.url,
        email: site.email,
        description: site.description,
        logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 },
        contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, availableLanguage: ["en"] },
        knowsAbout: [...services.map((s) => s.title), "AI chatbots", "Website chat widgets", "Prompt engineering", "Customer support automation"],
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: orgRef(),
        inLanguage: "en",
      },
    ],
  };
}

export function serviceJsonLd(s: Service, faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.title,
        description: s.short,
        provider: orgRef(),
        url: `${site.url}/services/${s.slug}`,
      },
      breadcrumbList([
        { name: "Home", item: site.url },
        { name: "Services", item: `${site.url}/services` },
        { name: s.title, item: `${site.url}/services/${s.slug}` },
      ]),
      faqPage(faq),
    ],
  };
}

export function articleJsonLd(a: Article, cover: StockImage) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        // Only emitted on a genuine revision — never a copy of datePublished.
        ...(a.updated ? { dateModified: a.updated } : {}),
        image: `${site.url}${cover.file}`,
        inLanguage: "en",
        author: orgRef(),
        publisher: orgRef(),
        mainEntityOfPage: `${site.url}/insights/${a.slug}`,
      },
      breadcrumbList([
        { name: "Home", item: site.url },
        { name: "Insights", item: `${site.url}/insights` },
        { name: a.title, item: `${site.url}/insights/${a.slug}` },
      ]),
    ],
  };
}

export function processJsonLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      faqPage(faq),
      breadcrumbList([
        { name: "Home", item: site.url },
        { name: "Process", item: `${site.url}/process` },
      ]),
    ],
  };
}

export function industryJsonLd(title: string, slug: string) {
  return {
    "@context": "https://schema.org",
    ...breadcrumbList([
      { name: "Home", item: site.url },
      { name: "Industries", item: `${site.url}/industries` },
      { name: title, item: `${site.url}/industries/${slug}` },
    ]),
  };
}
