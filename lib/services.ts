export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string[];
  whenUseful: string[];
  deliverables: string[];
  scope: string[];
  related: { slug: string; label: string }[];
  relatedArticles: string[];
};

export const services: Service[] = [
  {
    slug: "chat-widget",
    title: "Chat Widget",
    short:
      "An embeddable bottom-right assistant for your website — one script tag, your token, and a chat bubble visitors can use immediately.",
    intro: [
      "Lamdix gives you a hosted chat widget you install with a single script tag. Visitors see a launcher in the bottom-right corner, open it, and start a conversation without leaving your site.",
      "The widget is deliberately simple: it renders your welcome message, sends messages to the Lamdix backend, and shows the assistant's replies in a clean bubble. You control the look with a color and the behavior with prompts in the portal.",
    ],
    whenUseful: [
      "Your site gets repetitive questions about pricing, hours, shipping, or product details.",
      "You want 24/7 first-line answers without adding a support queue or chatbot software to maintain.",
      "You need a fast way to test an AI assistant on a real website before building anything custom.",
      "You want visitor conversations stored in one place instead of scattered across inboxes.",
    ],
    deliverables: [
      "A copy-paste embed script with your private widget token.",
      "A bottom-right chat bubble that works on desktop and mobile.",
      "Conversation history stored per visitor and reviewable in the portal.",
      "Allowed-origin controls so the widget only runs on sites you approve.",
    ],
    scope: [
      "The widget is for website chat. It does not replace phone support, email inboxes, WhatsApp, or a full helpdesk.",
      "Answer quality depends on the prompts and knowledge you configure; Lamdix does not scrape your site or train on your content automatically.",
      "The assistant can make mistakes. Use it for first-line answers and keep a clear path to a human for sensitive or high-stakes requests.",
    ],
    related: [
      { slug: "prompt-studio", label: "Prompt Studio" },
      { slug: "conversation-inbox", label: "Conversation Inbox" },
    ],
    relatedArticles: ["production-ai-agents-checklist"],
  },
  {
    slug: "prompt-studio",
    title: "Prompt Studio",
    short:
      "Control how the assistant behaves — system prompt, user prompt template, welcome message, model, temperature, and widget color — from one portal.",
    intro: [
      "The portal is where you tune the assistant. The system prompt defines the role, rules, and boundaries; the user prompt template shapes how each visitor message is presented to the model.",
      "You can also set the welcome message visitors see first, choose the model and temperature, and match the widget accent to your brand.",
    ],
    whenUseful: [
      "You want the assistant to sound like your brand instead of a generic bot.",
      "You need to change answers quickly when policies, prices, or product details change.",
      "You want a consistent tone for visitor questions without editing code.",
      "You are testing different prompt styles before settling on the right one.",
    ],
    deliverables: [
      "System prompt editor with clear guardrails for tone, facts, and limits.",
      "User prompt template with variables like {{visitor_message}}, {{history}}, {{page_url}}, and {{now}}.",
      "Welcome message, model, temperature, and widget color controls.",
      "Saved configuration that updates the live widget without redeploying your site.",
    ],
    scope: [
      "Prompt tuning is powerful but not magic: the assistant can only work with the instructions and facts you give it.",
      "Do not put secrets, private customer data, or instructions to bypass safety into prompts.",
      "If you need the assistant to answer from a large knowledge base automatically, that is a separate retrieval project — the current product is prompt-driven.",
    ],
    related: [
      { slug: "chat-widget", label: "Chat Widget" },
      { slug: "origin-security", label: "Origin Security" },
    ],
    relatedArticles: ["production-ai-agents-checklist"],
  },
  {
    slug: "conversation-inbox",
    title: "Conversation Inbox",
    short:
      "Review visitor chats, page context, and message transcripts — see what people ask, where they ask it, and how the assistant responds.",
    intro: [
      "Every widget conversation is stored with the visitor ID, page URL, referrer, user agent, and timestamps. The Conversations area gives you a transcript view so you can audit answers and spot gaps.",
      "This is not a full helpdesk. It is a focused inbox for the chats your widget handles, designed for quick review and prompt improvement.",
    ],
    whenUseful: [
      "You want to see the exact questions visitors ask before changing your prompts.",
      "You need a record of what the assistant told a customer on a specific page.",
      "You are improving your site content and want real chat examples to guide it.",
      "You need a simple way to delete old conversations.",
    ],
    deliverables: [
      "A conversation list ordered by latest activity.",
      "Full transcripts with visitor and assistant messages.",
      "Page URL, referrer, user agent, and timing context for each session.",
      "One-click deletion for individual conversations.",
    ],
    scope: [
      "Conversation history is for review and debugging; it is not a CRM and does not sync to other tools automatically.",
      "There is no built-in export or retention policy editor yet; contact us if you need a specific data workflow.",
      "Visitor IDs are anonymous browser identifiers, not verified customer accounts.",
    ],
    related: [
      { slug: "chat-widget", label: "Chat Widget" },
      { slug: "prompt-studio", label: "Prompt Studio" },
    ],
    relatedArticles: ["connecting-support-to-crm"],
  },
  {
    slug: "origin-security",
    title: "Origin Security",
    short:
      "Token-based access, allowed-origin checks, rate limits, and pause controls keep the widget scoped to the sites you approve.",
    intro: [
      "Each chatbot gets a unique token. The embed script uses that token, and the backend checks the request origin against your allowed-origins list before serving config or chat.",
      "You can pause the chatbot instantly, regenerate the token if it leaks, and rely on server-side rate limits to reduce abuse.",
    ],
    whenUseful: [
      "You want the widget to work only on your production domain and staging environment.",
      "You need to stop the assistant quickly if it is misbehaving.",
      "You suspect a token was copied somewhere it should not be.",
      "You want basic protection against spammy chat requests.",
    ],
    deliverables: [
      "Unique widget token per chatbot.",
      "Allowed-origins list enforced by the widget backend.",
      "Active/paused status control.",
      "One-click token regeneration with a warning to update installed sites.",
      "Server-side rate limiting on config and chat endpoints.",
    ],
    scope: [
      "Origin checks reduce abuse but are not a complete security boundary; treat the widget token as public and never put secrets in prompts or page content.",
      "Rate limits are best-effort and per deployment; they are not a substitute for monitoring unusual traffic.",
      "For regulated industries, review your privacy and data obligations before enabling visitor chat.",
    ],
    related: [
      { slug: "chat-widget", label: "Chat Widget" },
      { slug: "conversation-inbox", label: "Conversation Inbox" },
    ],
    relatedArticles: ["production-ai-agents-checklist"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
