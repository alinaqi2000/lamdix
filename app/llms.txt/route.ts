import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { articles } from "@/lib/articles";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description} Contact: ${site.email} — ${site.url}`,
    "",
    "## Product",
    "",
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${s.short.split("—")[0].trim()}`),
    "",
    "## Industries",
    "",
    ...industries.map((i) => `- [${i.title}](${site.url}/industries/${i.slug}): ${i.short}`),
    "",
    "## Insights",
    "",
    ...articles.map((a) => `- [${a.title}](${site.url}/insights/${a.slug}): ${a.description}`),
    "",
    "## Company",
    "",
    `- [About](${site.url}/about): What Lamdix Chatbot is and how it works`,
    `- [Process](${site.url}/process): Subscribe, Configure, Embed, Monitor — the setup arc`,
    `- [Pricing](${site.url}/pricing): Monthly SaaS plans, payment handling, and cancellation`,
    `- [Contact](${site.url}/contact): Ask a question or reach the team`,
    `- [Privacy](${site.url}/privacy): Data handling for visitors, subscribers, and checkout`,
    `- [Terms of Service](${site.url}/terms): Subscription terms, acceptable use, and customer responsibilities`,
    `- [Refund Policy](${site.url}/refund-policy): Cancellation and refund handling`,
    "",
    "## Optional",
    "",
    `- [Full content](${site.url}/llms-full.txt): Complete site content for LLM consumption`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
