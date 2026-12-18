import { describe, expect, test } from "bun:test";
import { services } from "../lib/services";
import { articles, getArticle, relatedArticles } from "../lib/articles";
import { industries } from "../lib/industries";
import { images } from "../lib/images";
import { serviceExtras } from "../lib/serviceExtras";
import { processFaq } from "../lib/process";
import { pageMetadata } from "../lib/metadata";
import { homeJsonLd, serviceJsonLd, articleJsonLd, processJsonLd, industryJsonLd, ORG_ID, SITE_ID } from "../lib/schema";
import sitemap from "../app/sitemap";

const HOST = "https://lamdix.com";

describe("robots", () => {
  test("production allows search + AI bots with sitemap", async () => {
    const { default: robots } = await import("../app/robots");
    const r = robots() as any;
    const json = JSON.stringify(r);
    for (const bot of [
      "GPTBot", "OAI-SearchBot", "ChatGPT-User",
      "ClaudeBot", "Claude-User", "Claude-SearchBot",
      "PerplexityBot", "Perplexity-User",
      "Google-Extended", "GoogleAgent-Mariner", "Gemini-Deep-Research",
      "meta-externalagent", "meta-webindexer", "FacebookBot",
      "cohere-ai", "Bytespider", "Diffbot", "YouBot", "AI2Bot",
      "Amazonbot", "MistralAI-User", "CCBot", "Applebot-Extended",
    ]) expect(json).toContain(bot);
    expect(r.rules[1].userAgent.length).toBeGreaterThan(10);
    expect(r.sitemap).toBe("https://lamdix.com/sitemap.xml");
    expect(r.host).toBe("https://lamdix.com");
  });
  test("preview disallows all with no sitemap", async () => {
    process.env.VERCEL_ENV = "preview";
    const { default: robots } = await import(`../app/robots?t=${Date.now()}`);
    const r = robots() as any;
    expect(r.rules[0].disallow).toBe("/");
    expect(r.sitemap).toBeUndefined();
    delete process.env.VERCEL_ENV;
  });
});

describe("sitemap", () => {
  const entries = sitemap() as any[];

  test("every URL is on the lamdix.com host", () => {
    for (const e of entries) expect(new URL(e.url).host).toBe("lamdix.com");
  });
  test("no duplicate URLs", () => {
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
  test("no priority or changeFrequency anywhere", () => {
    for (const e of entries) {
      expect(e.priority).toBeUndefined();
      expect(e.changeFrequency).toBeUndefined();
    }
  });
  test("articles use updated ?? date for lastModified; others omit it", () => {
    const byUrl = new Map(entries.map((e) => [e.url, e]));
    for (const a of articles) {
      const e = byUrl.get(`${HOST}/insights/${a.slug}`);
      expect(e).toBeDefined();
      expect(new Date(a.updated ?? a.date).toISOString()).toBe(new Date(e.lastModified).toISOString());
    }
    for (const e of entries) {
      if (!e.url.includes("/insights/") || e.url === `${HOST}/insights`) continue;
      expect(e.lastModified).toBeInstanceOf(Date);
    }
    // static pages emit no lastmod at all rather than a fake shared date
    for (const path of ["/services", "/industries", "/process", "/pricing", "/about", "/contact", "/privacy", "/terms", "/refund-policy"]) {
      expect(byUrl.get(`${HOST}${path}`)?.lastModified).toBeUndefined();
    }
    expect(byUrl.get(HOST)?.lastModified).toBeUndefined();
  });
  test("every sitemap path is a declared route", () => {
    const expected = new Set([
      HOST,
      `${HOST}/services`, ...services.map((s) => `${HOST}/services/${s.slug}`),
      `${HOST}/industries`, ...industries.map((i) => `${HOST}/industries/${i.slug}`),
      `${HOST}/process`, `${HOST}/pricing`, `${HOST}/about`, `${HOST}/contact`,
      `${HOST}/insights`, ...articles.map((a) => `${HOST}/insights/${a.slug}`),
      `${HOST}/privacy`, `${HOST}/terms`, `${HOST}/refund-policy`,
    ]);
    expect(new Set(entries.map((e) => e.url))).toEqual(expected);
  });
  test("industry sitemap images resolve to public files", async () => {
    const { existsSync } = await import("node:fs");
    for (const i of industries) {
      const file = images[i.image].file;
      expect(existsSync(`public${file}`)).toBe(true);
    }
  });
});

describe("pageMetadata", () => {
  test("emits a self-referencing canonical per route", () => {
    for (const path of ["/", "/services", "/process", "/pricing", "/privacy", "/terms", "/refund-policy"]) {
      const m = pageMetadata("T", "D", path) as any;
      expect(m.alternates.canonical).toBe(path);
    }
    const m = pageMetadata("T", "D", "/insights/x", { published: "2026-10-29" }) as any;
    expect(m.alternates.canonical).toBe("/insights/x");
    expect(m.openGraph.url).toBe(`${HOST}/insights/x`);
  });
  test("article opts emit publishedTime; modifiedTime only when updated is set", () => {
    const draft = pageMetadata("T", "D", "/insights/x", { published: "2026-10-29" }) as any;
    expect(draft.openGraph.type).toBe("article");
    expect(draft.openGraph.publishedTime).toBe("2026-10-29");
    expect(draft.openGraph.modifiedTime).toBeUndefined();
    const revised = pageMetadata("T", "D", "/insights/x", { published: "2026-10-29", updated: "2026-11-15" }) as any;
    expect(revised.openGraph.modifiedTime).toBe("2026-11-15");
  });
  test("ogImageFile suppresses explicit /og.png images", () => {
    const withFile = pageMetadata("T", "D", "/services/x", { ogImageFile: true }) as any;
    expect(withFile.openGraph.images).toBeUndefined();
    expect(withFile.twitter.images).toBeUndefined();
    const without = pageMetadata("T", "D", "/about") as any;
    expect(without.openGraph.images[0].url).toBe("/og.png");
  });
});

describe("JSON-LD", () => {
  test("home graph defines Organization #org and WebSite #site", () => {
    const graph = (homeJsonLd() as any)["@graph"];
    const org = graph.find((n: any) => n["@type"] === "Organization");
    const ws = graph.find((n: any) => n["@type"] === "WebSite");
    expect(org["@id"]).toBe(ORG_ID);
    expect(ORG_ID).toBe(`${HOST}/#org`);
    expect(ws["@id"]).toBe(SITE_ID);
    expect(ws.publisher).toEqual({ "@id": ORG_ID });
  });
  test("Service.provider references #org, not an inline Organization", () => {
    for (const s of services) {
      const graph = (serviceJsonLd(s, serviceExtras[s.slug].faq) as any)["@graph"];
      const svc = graph.find((n: any) => n["@type"] === "Service");
      expect(svc.provider).toEqual({ "@id": ORG_ID });
      expect(JSON.stringify(svc.provider)).not.toContain('"@type":"Organization"');
    }
  });
  test("BlogPosting author/publisher reference #org; dateModified only when updated", () => {
    for (const a of articles) {
      const graph = (articleJsonLd(a, images[a.cover]) as any)["@graph"];
      const post = graph.find((n: any) => n["@type"] === "BlogPosting");
      expect(post.author).toEqual({ "@id": ORG_ID });
      expect(post.publisher).toEqual({ "@id": ORG_ID });
      if (a.updated) expect(post.dateModified).toBe(a.updated);
      else expect(post.dateModified).toBeUndefined();
    }
  });
  test("breadcrumbs and FAQPage stay intact", () => {
    const svc = (serviceJsonLd(services[0], serviceExtras[services[0].slug].faq) as any)["@graph"];
    expect(svc.some((n: any) => n["@type"] === "BreadcrumbList")).toBe(true);
    expect(svc.some((n: any) => n["@type"] === "FAQPage")).toBe(true);
    const proc = (processJsonLd(processFaq) as any)["@graph"];
    expect(proc.some((n: any) => n["@type"] === "FAQPage")).toBe(true);
    const ind = industryJsonLd("Ecommerce & Retail", "ecommerce-retail") as any;
    expect(ind["@type"]).toBe("BreadcrumbList");
  });
});

describe("related articles", () => {
  test("topical matches by shared service slug come first", () => {
    const voice = getArticle("voice-ai-human-handoff-consent")!;
    const related = relatedArticles(voice);
    expect(related).toHaveLength(2);
    expect(related[0].slug).toBe("connecting-support-to-crm"); // shares customer-support
    expect(related.every((r) => r.slug !== voice.slug)).toBe(true);
  });
  test("falls back to most recent when nothing shares a service", () => {
    const fake = { ...articles[0], slug: "x", services: ["nonexistent-service"] };
    expect(relatedArticles(fake, 2)).toHaveLength(2);
  });
});

describe("not-found metadata", () => {
  test("noindex, follow, and no canonical", async () => {
    const mod = await import("../app/not-found");
    const m = (mod as any).metadata;
    expect(m.robots).toEqual({ index: false, follow: true });
    expect(m.alternates?.canonical).toBeUndefined();
  });
});

describe("discovery feeds", () => {
  test("llms.txt covers sitemap URLs", async () => {
    const { GET } = await import("../app/llms.txt/route");
    const body = await (await GET()).text();
    for (const e of sitemap() as any[]) expect(body).toContain(e.url.replace("https://lamdix.com", "https://lamdix.com"));
  });
  test("llms-full.txt has all titles", async () => {
    const { GET } = await import("../app/llms-full.txt/route");
    const body = await (await GET()).text();
    for (const a of articles) expect(body).toContain(a.title);
    for (const s of services) expect(body).toContain(s.title);
    for (const path of ["/pricing", "/privacy", "/terms", "/refund-policy"]) {
      expect(body).toContain(`${HOST}${path}`);
    }
  });
  test("feed.xml has all articles and one channel", async () => {
    const { GET } = await import("../app/insights/feed.xml/route");
    const body = await (await GET()).text();
    for (const a of articles) expect(body).toContain(`/insights/${a.slug}`);
    expect(body.split("<channel>").length).toBe(2);
  });
});
