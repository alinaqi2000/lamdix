import type { Metadata } from "next";
import { site } from "./site";

type PageMetadataOpts = {
  /** ISO date the content was published (articles). */
  published?: string;
  /** ISO date of the last substantive update — only emit modifiedTime when real. */
  updated?: string;
  /**
   * Route ships its own `opengraph-image.tsx` file convention — suppress the
   * explicit /og.png images so the generated per-route image is the only one.
   */
  ogImageFile?: boolean;
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  opts: PageMetadataOpts = {}
): Metadata {
  const { published, updated, ogImageFile } = opts;
  const url = new URL(path, site.url).toString();
  const images = [
    {
      url: "/og.png",
      width: 1200,
      height: 630,
      alt: "Lamdix Chatbot — AI chat widget for your website",
    },
  ];
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: published ? "article" : "website",
      ...(ogImageFile ? {} : { images }),
      ...(published
        ? { publishedTime: published, ...(updated ? { modifiedTime: updated } : {}) }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImageFile ? {} : { images: ["/og.png"] }),
    },
  };
}
