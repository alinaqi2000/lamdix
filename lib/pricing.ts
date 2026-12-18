export type Product = {
  id: string;
  name: string;
  icon: string;
  price: string;
  unit: string;
  kind: "one-time" | "monthly";
  tagline: string;
  features: string[];
  delivery: string;
  service?: { slug: string; label: string };
};

export const products: Product[] = [
  {
    id: "ai-chatbot-setup",
    name: "AI Chatbot Setup",
    icon: "ChatBubble2Solid",
    price: "$490",
    unit: "one-time",
    kind: "one-time",
    tagline: "A chatbot that answers from your actual content, live on your website.",
    features: [
      "Trained on your website, documents, and FAQs — answers stay grounded in your material",
      "Chat widget installed on your site and styled to match",
      "Human handoff built in — visitors can always reach a person",
      "Tested against real questions before launch",
    ],
    delivery: "Live in about a week",
    service: { slug: "ai-agents-and-chatbots", label: "How we build chatbots" },
  },
  {
    id: "support-automation-setup",
    name: "Support Automation Setup",
    icon: "Headphone1Solid",
    price: "$790",
    unit: "one-time",
    kind: "one-time",
    tagline: "Your support inbox organized, with AI answering the repetitive questions.",
    features: [
      "Helpdesk setup: channels, routing, and escalation rules",
      "AI first-line answers for repetitive questions, with clean handoff to your team",
      "Knowledge-base structure your team can actually maintain",
      "Connected to your CRM so conversation data is not lost",
    ],
    delivery: "Live in about two weeks",
    service: { slug: "customer-support", label: "How we run support operations" },
  },
  {
    id: "ai-care",
    name: "AI Care",
    icon: "Shield2CheckSolid",
    price: "$99",
    unit: "per month",
    kind: "monthly",
    tagline: "Ongoing care for the AI systems we build — cancel anytime.",
    features: [
      "Uptime monitoring and health checks for your AI systems",
      "Content and knowledge updates as your business changes",
      "Small fixes and adjustments included",
      "Email support from the team that built it",
    ],
    delivery: "Starts right after checkout",
  },
  {
    id: "ai-growth",
    name: "AI Growth",
    icon: "BarChart4Solid",
    price: "$249",
    unit: "per month",
    kind: "monthly",
    tagline: "Care plus monthly improvement of your AI systems — cancel anytime.",
    features: [
      "Everything in AI Care",
      "Monthly optimization: we review real conversations and improve answers",
      "A plain-language report each month — what improved and what did not",
      "Priority support for changes and questions",
    ],
    delivery: "Starts right after checkout",
  },
];

export const budgetRanges = [
  { value: "under-1k", label: "Under $1k" },
  { value: "1k-5k", label: "$1k – $5k" },
  { value: "5k-25k", label: "$5k – $25k" },
  { value: "over-25k", label: "Over $25k" },
  { value: "ongoing", label: "Ongoing / monthly" },
] as const;

export const budgetOptions = [
  { value: "", label: "Select a range (optional)" },
  ...budgetRanges,
] as const;
