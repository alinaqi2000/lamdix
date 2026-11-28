import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const AI_AND_SEARCH_BOTS = [
  // Search engines
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  // Google / Gemini
  "Google-Extended",
  "GoogleAgent-Mariner",
  "Gemini-Deep-Research",
  "Google-CloudVertexBot",
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Meta
  "meta-externalagent",
  "meta-webindexer",
  "FacebookBot",
  "facebookexternalhit",
  // Other LLM providers & AI crawlers
  "Applebot-Extended",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Bytespider",
  "Diffbot",
  "YouBot",
  "AI2Bot",
  "PanguBot",
  "CCBot",
  "ImagesiftBot",
  "TimpiBot",
  "VelenPublicWebCrawler",
  "Kangaroo Bot",
];

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
