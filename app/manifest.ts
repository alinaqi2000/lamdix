import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lamdix",
    short_name: "Lamdix",
    description: "AI chat widget for your website — Lamdix Chatbot.",
    id: "/",
    scope: "/",
    start_url: "/",
    display: "standalone",
    background_color: "#070b0d",
    theme_color: "#070b0d",
    categories: ["business", "productivity"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
