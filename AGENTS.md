# AGENTS.md — Lamdix site

## Commands (Bun only — never npm/npx/node)

- Install: `bun install --frozen-lockfile`
- Dev: `bun run dev` · Build: `bun run build` · Typecheck: `bun run typecheck` · Tests: `bun test`
- Browser checks: `bun run test:browser` (full smoke, `TEST_BASE_URL` override) · `bun scripts/regression.ts` (focused visual/no-JS regressions); screenshots land in gitignored `artifacts/`
- Perf checks: `bun run pagespeed` (local Lighthouse — the PSI engine — against
  `TEST_BASE_URL` or lamdix.com; PSI API needs no key but its free tier is
  often exhausted) · `bun run crawl` (fetch-based SEO crawl)
- Note: the shared bun cache has a root-owned corrupt entry; if
  `@swc/helpers` fails to copy, install with
  `BUN_INSTALL_CACHE_DIR=$PWD/.bun-cache bun install`.

## Design system

- Dark ink `#0b1114`, warm white `#f4f1ea`, teal `#26c9bb`; CSS tokens in `app/globals.css`.
- Fonts: Syne (display 600/700) + Manrope (body 400/500/600) via `next/font/google`.
- Server components by default; client islands: `Header`, `LambdaSculpture`,
  `SystemPanel`, `ContactForm`. All meaningful text renders without JS.
- Icons: Lineicons Solid exports only (`@lineiconshq/react-lineicons` +
  `@lineiconshq/free-icons`), named tree-shaken imports. No emoji icons.
- Hero sculpture (`components/LambdaSculpture.tsx`) is a conceptual system
  graphic — it is NOT client work or portfolio evidence.
- `Hero3DLoader` serves the static poster to `prefers-reduced-motion` AND to
  software-GL rasterizers (SwiftShader/llvmpipe — VMs, no GPU accel, lab envs);
  `?glcapture=1` forces the canvas for visual checks.
- LCP images use `getImageProps` + manual `<link rel="preload" fetchpriority>`;
  `next/image` `priority` is deprecated — `preload` alone can't carry
  fetchpriority. `images.qualities` whitelists 60+75; AVIF enabled.

## Content rules

- No fabricated metrics, testimonials, client logos, or portfolio pieces.
- Articles are original editorial content; service pages state honest scope
  constraints. Keep it that way.

## SEO

- Canonical host is the apex `https://lamdix.com`; `vercel.json` 301s `www`
  (host must also be assigned in Vercel Domains). No global canonical in
  `app/layout.tsx` — every indexable route declares its own via
  `pageMetadata()` in `lib/metadata.ts`. `not-found` is `noindex` with no
  canonical; never give it one.
- JSON-LD builders live in `lib/schema.ts`. Home defines `Organization
  @id = {site.url}/#org` and `WebSite @id = {site.url}/#site`; everywhere else
  references `{ "@id": ORG_ID }` — no inline Organization re-declarations.
- Sitemap (`app/sitemap.ts`): canonical indexable URLs only, no
  `priority`/`changefreq`, `lastModified` only with a real date (articles use
  `updated ?? date`); set `Article.updated` only on substantive edits.
- Per-route OG images use the `opengraph-image.tsx` file convention +
  `lib/og.tsx`; routes with one pass `ogImageFile: true` to `pageMetadata` so
  `/og.png` isn't also emitted. `/og.png` remains the fallback elsewhere.
- IndexNow: key file `public/3c1ee6058c1713a6df03764781303331.txt` (committed);
  `bun run indexnow` is dry-run by default, `--apply` submits only URLs
  added/changed vs `scripts/.indexnow-state.json` (gitignored).
  `bun run crawl` is the fetch-based post-deploy check (`TEST_BASE_URL`).
- Tests: `tests/seo.test.ts` covers sitemap/metadata/JSON-LD/robots — extend it
  when routes or schema change.
- AI crawlers: `app/robots.ts` explicitly allows every major AI/search agent
  (OpenAI, Anthropic, Perplexity, Gemini, Meta, Cohere, ByteDance, CCBot, …) —
  keep the list current when providers add agents. DNS is Cloudflare but
  **DNS-only** (grey cloud): traffic goes straight to Vercel, so Cloudflare
  WAF/bot/AI-crawl settings don't apply; Vercel serves all bot UAs with 200.
- `/llms.txt` and `/llms-full.txt` cover all sitemap URLs; keep in sync when
  routes are added (tests assert coverage).

## Contact form security (`app/api/contact/route.ts`, `lib/contact.ts`)

- Same-origin check (request origin must match request URL or `SITE_URL`);
  missing Origin is rejected — browsers always send it on POST.
- 16 KB streamed body cap; Zod validation; honeypot; per-process rate limit
  (5/15 min); optional Turnstile (fail closed on partial config); nodemailer
  server-side only; visitor never controls From/To; secrets from env only.

## Research & reference links (used for design decisions)

- instrument.com — brand/product/marketing narrative structure
- basicagency.com — oversized editorial hierarchy, work-led rhythm
- apple.com/accessibility & developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria/ — reduced-motion handling
- fonts.google.com/specimen/Syne, fonts.google.com/specimen/Manrope — type pairing
- lineicons.com/docs/installation, lineicons.com/license — free Solid exports (verified, 361 icons in @lineiconshq/free-icons 1.0.7)
- developers.google.com/search/docs/essentials/spam-policies — no hidden/SEO-spam pages; all insights publicly linked
- developers.google.com/search/docs/fundamentals/creating-helpful-content — article quality bar
- developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls — canonical URLs
- llmstxt.org — llms.txt proposal (not a ranking signal)
- vercel.com/docs/functions/runtimes/bun — Bun on Vercel (`vercel.json bunVersion`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
