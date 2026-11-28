/**
 * IndexNow submission — opt-in, production-only.
 *
 * Dry-run by default: fetches the live production sitemap, diffs it against
 * scripts/.indexnow-state.json (gitignored) and prints the payload that WOULD
 * be sent. `--apply` actually POSTs to api.indexnow.org and records the
 * submitted url -> lastmod map so repeat runs only send added/changed URLs.
 *
 * Usage:
 *   bun run indexnow                     # dry-run: show added/changed URLs
 *   bun run indexnow -- --apply          # submit the diff for real
 *   bun run indexnow -- --urls /a,/b     # dry-run a specific subset
 *   bun run indexnow -- --apply --urls /a,/b
 */
import { site } from "../lib/site";

const KEY = "3c1ee6058c1713a6df03764781303331";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const STATE_PATH = new URL("./.indexnow-state.json", import.meta.url);

const expectedHost = new URL(site.url).host;
const SITEMAP_URL = `${site.url}/sitemap.xml`;
const KEY_LOCATION = `${site.url}/${KEY}.txt`;

if (expectedHost !== "lamdix.com") {
  console.error(`Refusing to run: site.url host is "${expectedHost}", expected "lamdix.com" (production-only).`);
  process.exit(1);
}

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const urlsArg = args.find((a) => a.startsWith("--urls="))?.slice("--urls=".length)
  ?? (args.includes("--urls") ? args[args.indexOf("--urls") + 1] : undefined);

type State = Record<string, string>; // url -> lastmod (or "" when unknown)

async function loadState(): Promise<State> {
  try {
    return (await Bun.file(STATE_PATH).json()) as State;
  } catch {
    return {};
  }
}

async function saveState(state: State) {
  await Bun.write(STATE_PATH, JSON.stringify(state, null, 2) + "\n");
}

function parseSitemap(xml: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    if (!loc) continue;
    const lastmod = m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? "";
    out.set(loc, lastmod);
  }
  return out;
}

const normalize = (u: string) => new URL(u, site.url).toString();

// ---- collect the URL set ----
let urlLastmod: Map<string, string>;

if (urlsArg) {
  urlLastmod = new Map();
  const live = parseSitemap(await (await fetch(SITEMAP_URL)).text());
  for (const raw of urlsArg.split(",").map((s) => s.trim()).filter(Boolean)) {
    const u = normalize(raw);
    urlLastmod.set(u, live.get(u) ?? "");
  }
} else {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    console.error(`Failed to fetch ${SITEMAP_URL}: HTTP ${res.status}`);
    process.exit(1);
  }
  urlLastmod = parseSitemap(await res.text());
  if (urlLastmod.size === 0) {
    console.error(`Parsed 0 URLs from ${SITEMAP_URL} — refusing to continue.`);
    process.exit(1);
  }
}

// ---- host validation ----
for (const u of urlLastmod.keys()) {
  if (new URL(u).host !== expectedHost) {
    console.error(`Sitemap URL on unexpected host: ${u} (expected ${expectedHost})`);
    process.exit(1);
  }
}

// ---- diff against state ----
const state = await loadState();
const pending = urlsArg
  ? [...urlLastmod.keys()] // explicit subset: submit as requested
  : [...urlLastmod.entries()].filter(([u, lm]) => state[u] !== lm).map(([u]) => u);

if (pending.length === 0) {
  console.log(`IndexNow: ${urlLastmod.size} sitemap URLs, none added/changed since last submission — nothing to do.`);
  process.exit(0);
}

const payload = {
  host: expectedHost,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: pending,
};

console.log(`IndexNow ${apply ? "SUBMIT" : "DRY-RUN (pass --apply to send)"} — ${pending.length} URL(s):`);
for (const u of pending) console.log(`  ${u}${urlLastmod.get(u) ? `  lastmod=${urlLastmod.get(u)}` : ""}`);

if (!apply) {
  console.log("\nPayload that would be POSTed to " + ENDPOINT + ":");
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
const body = await res.text();
if (!res.ok) {
  console.error(`IndexNow submission failed: HTTP ${res.status} ${res.statusText}\n${body}`);
  process.exit(1);
}
console.log(`IndexNow accepted: HTTP ${res.status}${body ? ` — ${body}` : ""}`);

for (const u of pending) state[u] = urlLastmod.get(u) ?? "";
await saveState(state);
console.log(`State recorded in scripts/.indexnow-state.json (${Object.keys(state).length} URLs tracked).`);
