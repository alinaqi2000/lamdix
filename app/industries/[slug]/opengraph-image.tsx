import { getIndustry } from "@/lib/industries";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Lamdix Industries";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = getIndustry(slug);
  return ogImage("Lamdix — Industries", i ? `${i.title} — Industry Solutions` : "Industries");
}
