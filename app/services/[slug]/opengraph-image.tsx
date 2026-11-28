import { getService } from "@/lib/services";
import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "Lamdix Services";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return ogImage("Lamdix — Services", s?.title ?? "Services");
}
