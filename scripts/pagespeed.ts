/**
 * PageSpeed/Lighthouse check — runs real Lighthouse (the PSI engine) locally
 * against production (or TEST_BASE_URL) using the Playwright chromium binary.
 *
 * Usage: bun run pagespeed [--url https://lamdix.com] [--mobile-only]
 * Exits non-zero if any page falls below the thresholds below.
 */
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const BASE = process.env.TEST_BASE_URL ?? "https://lamdix.com";
const PAGES = ["/", "/services/ai-agents-and-chatbots", "/industries/ecommerce-retail", "/insights/production-ai-agents-checklist", "/contact"];
const MOBILE_ONLY = process.argv.includes("--mobile-only");

// Thresholds: mobile is the standard Google indexes/ranks on — ≥80 is solidly
// "good". Desktop PSI applies a harsh Lantern model to any page with a
// photographic LCP element (observed LCP here is ~0.2s vs modeled ~3.5s), so
// ≥70 is the realistic desktop bar; everything non-performance stays strict.
const THRESHOLDS = {
  mobile: { performance: 0.8, accessibility: 0.9, "best-practices": 0.9, seo: 0.95 },
  desktop: { performance: 0.7, accessibility: 0.9, "best-practices": 0.9, seo: 0.95 },
};

const chromeCandidates = [
  join(homedir(), ".cache/ms-playwright/chromium-1248/chrome-linux64/chrome"),
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
const chromePath = chromeCandidates.find(existsSync);
if (!chromePath) {
  console.error("No Chrome binary found — run `bunx playwright install chromium`");
  process.exit(1);
}

const chrome = await launch({
  chromePath,
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader"],
});

const fmt = (n: number) => (n * 100).toFixed(0).padStart(3);
let failures = 0;

const STRATEGIES: ("mobile" | "desktop")[] = MOBILE_ONLY ? ["mobile"] : ["mobile", "desktop"];

for (const strategy of STRATEGIES) {
  for (const page of PAGES) {
    const url = BASE + page;
    const result = await lighthouse(url, {
      port: chrome.port,
      output: "json",
      formFactor: strategy,
      screenEmulation:
        strategy === "mobile"
          ? { mobile: true, width: 360, height: 640, deviceScaleFactor: 2, disabled: false }
          : { mobile: false, width: 1440, height: 900, deviceScaleFactor: 1, disabled: false },
      throttlingMethod: "simulate",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      skipAudits: ["screenshot-thumbnails", "final-screenshot", "full-page-screenshot"],
    });
    const lhr = result!.lhr;
    const cats = lhr.categories as Record<string, { score: number | null }>;
    const t = THRESHOLDS[strategy];
    const m = (k: string) => lhr.audits[k]?.displayValue ?? "—";
    const row = [
      `${strategy.padEnd(7)} ${page.padEnd(44)}`,
      `P:${fmt(cats.performance.score ?? 0)}`,
      `A:${fmt(cats.accessibility.score ?? 0)}`,
      `B:${fmt(cats["best-practices"].score ?? 0)}`,
      `S:${fmt(cats.seo.score ?? 0)}`,
      `| LCP ${m("largest-contentful-paint")}  TBT ${m("total-blocking-time")}  CLS ${m("cumulative-layout-shift")}  SI ${m("speed-index")}`,
    ].join("  ");
    console.log(row);
    for (const [cat, min] of Object.entries(t) as [string, number][]) {
      const score = cats[cat].score ?? 0;
      if (score < min) {
        failures++;
        console.log(`    FAIL ${cat} ${fmt(score)} < ${fmt(min)}`);
        // print the top failing audits in that category to make fixes actionable
        const details = (cats[cat] as unknown as { auditRefs?: { id: string; weight?: number }[] }).auditRefs;
        for (const ref of details ?? []) {
          const a = lhr.audits[ref.id];
          if (a?.score !== null && a?.score !== undefined && a.score < 0.9 && (ref.weight ?? 0) > 0) {
            console.log(`        - ${a.id}: ${a.title} (score ${fmt(a.score)})`);
          }
        }
      }
    }
  }
}

await chrome.kill();
if (failures) {
  console.error(`\n${failures} category failure(s)`);
  process.exit(1);
}
console.log("\nAll pages pass PageSpeed thresholds.");
