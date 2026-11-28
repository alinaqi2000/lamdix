import { getArticle } from "@/lib/articles";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Lamdix Insights";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  return ogImage("Lamdix — Insights", a?.title ?? "Insights");
}
