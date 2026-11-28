/**
 * Post-deploy crawl check — fetch-based, no Playwright.
 *
 * Crawls every URL in /sitemap.xml plus "/" and a bogus path, asserting per
 * page: expected status, exactly one self-referencing canonical, a non-empty
 * meta description, exactly one <h1>, correct robots directives, parseable
 * JSON-LD, and no broken same-origin links.
 *
 * Usage:
 *   bun run crawl                          # https://lamdix.com
 *   TEST_BASE_URL=http://localhost:3000 bun run crawl
 *
 * Exit code is non-zero when any check fails.
 */

import { site } from "../lib/site";

const BASE = (process.env.TEST_BASE_URL || "https://lamdix.com").replace(/\/+$/, "");
const CANONICAL_ORIGIN = site.url; // canonicals always target the production host
const BOGUS = "/definitely-not-a-real-page-9f3a2c";
const CONCURRENCY = 10;

const results: string[] = [];
let failures = 0;
const ok = (name: string, cond: boolean, extra = "") => {
  if (!cond) failures++;
  results.push(`${cond ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);
};

const base = new URL(BASE);
const baseHost = base.host;
const abs = (path: string) => new URL(path, BASE).toString();

async function get(path: string) {
  const res = await fetch(abs(path), { redirect: "follow" });
  return { res, html: await res.text() };
}

// ---- parse sitemap ----
{
  const res = await fetch(abs("/sitemap.xml"));
  ok("GET /sitemap.xml", res.ok, `HTTP ${res.status}`);
}
const sitemapXml = await (await fetch(abs("/sitemap.xml"))).text();
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
ok("sitemap has URLs", sitemapUrls.length > 0, `${sitemapUrls.length} urls`);
ok("sitemap lists only canonical host", sitemapUrls.every((u) => new URL(u).host === "lamdix.com"));
ok("sitemap has no <priority>/<changefreq>", !/<(priority|changefreq)>/.test(sitemapXml));

const paths = [...new Set(sitemapUrls.map((u) => new URL(u).pathname))];
if (!paths.includes("/")) paths.unshift("/");

// ---- per-page checks ----
const internalLinks = new Set<string>();

for (const path of paths) {
  const name = `GET ${path}`;
  let html = "";
  let res: Response;
  try {
    ({ res, html } = await get(path));
  } catch (e) {
    ok(name, false, `fetch error: ${(e as Error).message}`);
    continue;
  }
  ok(name, res.status === 200, `HTTP ${res.status}`);
  if (res.status !== 200) continue;

  // exactly one canonical, matching the production URL for this path
  const canon = [...html.matchAll(/<link[^>]+rel="canonical"[^>]*>/g)]
    .map((m) => m[0].match(/href="([^"]*)"/)?.[1])
    .filter(Boolean) as string[];
  const expected = new URL(path, CANONICAL_ORIGIN);
  ok(`${path} one canonical`, canon.length === 1, canon.join(",") || "none");
  // compare host + path (treats bare-origin and trailing-slash root as equal)
  const self =
    !!canon[0] &&
    new URL(canon[0]).host === expected.host &&
    new URL(canon[0]).pathname === expected.pathname;
  ok(`${path} canonical is self`, self, `${canon[0]} != ${expected.toString()}`);

  // non-empty description
  const desc = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1]
    ?? html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/)?.[1];
  ok(`${path} description`, !!desc && desc.trim().length > 10, desc?.slice(0, 60));

  // exactly one h1
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  ok(`${path} one h1`, h1s === 1, `${h1s} found`);

  // robots: no noindex on production pages (meta or header)
  const robotsMeta = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/)?.[1] ?? "";
  const xRobots = res.headers.get("x-robots-tag") ?? "";
  ok(`${path} indexable`, !/noindex/i.test(robotsMeta) && !/noindex/i.test(xRobots),
    robotsMeta || xRobots || "no robots directives");

  // parseable JSON-LD
  let ldOk = true;
  let ldCount = 0;
  for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    ldCount++;
    try { JSON.parse(m[1]); } catch (e) { ldOk = false; }
  }
  ok(`${path} JSON-LD parseable`, ldOk, `${ldCount} block(s)`);

  // collect same-origin links
  for (const m of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    const href = m[1];
    if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) continue;
    try {
      const u = new URL(href, abs(path));
      if (u.host === baseHost) internalLinks.add(u.pathname + u.search);
    } catch { /* ignore malformed */ }
  }
}

// ---- bogus path: real 404 with noindex and no canonical ----
{
  const { res, html } = await get(BOGUS);
  ok(`GET ${BOGUS} is 404`, res.status === 404, `HTTP ${res.status}`);
  const robotsMeta = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/)?.[1] ?? "";
  ok("404 has noindex", /noindex/i.test(robotsMeta) || /noindex/i.test(res.headers.get("x-robots-tag") ?? ""), robotsMeta);
  const canon = [...html.matchAll(/<link[^>]+rel="canonical"[^>]*>/g)];
  ok("404 has no canonical", canon.length === 0, `${canon.length} found`);
}

// ---- internal links resolve < 400, ~10 concurrent ----
const linkList = [...internalLinks];
const broken: string[] = [];
for (let i = 0; i < linkList.length; i += CONCURRENCY) {
  const batch = linkList.slice(i, i + CONCURRENCY);
  await Promise.all(batch.map(async (p) => {
    try {
      let r = await fetch(abs(p), { method: "HEAD", redirect: "follow" });
      if (r.status === 405 || r.status === 501) r = await fetch(abs(p), { redirect: "follow" });
      if (r.status >= 400) broken.push(`${p} -> ${r.status}`);
    } catch (e) {
      broken.push(`${p} -> fetch error`);
    }
  }));
}
ok(`internal links resolve (${linkList.length} checked)`, broken.length === 0, broken.slice(0, 8).join("; "));

// ---- report ----
console.log(`\nCrawl report for ${BASE} (${paths.length} sitemap pages + 404 check)\n`);
for (const r of results) console.log("  " + r);
console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
