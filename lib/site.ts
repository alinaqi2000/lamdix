export const site = {
  name: "Lamdix",
  url: process.env.SITE_URL ?? "https://lamdix.com",
  email: "contact@lamdix.com",
  tagline: "AI chat widget for your website",
  description:
    "Lamdix Chatbot is a monthly SaaS subscription: an embeddable AI chat widget, prompt controls, and a conversation inbox — powered by Supabase.",
};

export const isPreview = process.env.VERCEL_ENV === "preview";

export const nav = [
  { label: "Product", href: "/services", mega: true },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;
