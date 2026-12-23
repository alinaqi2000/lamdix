export type Product = {
  id: string;
  name: string;
  icon: string;
  price: string;
  unit: string;
  kind: "monthly";
  tagline: string;
  features: string[];
  delivery: string;
  checkoutUrl?: string;
};

export const products: Product[] = [
  {
    id: "chatbot-starter",
    name: "Chatbot Starter",
    icon: "ChatBubble2Solid",
    price: "$19",
    unit: "per month",
    kind: "monthly",
    tagline: "An AI chat widget for one website, with portal controls and conversation review.",
    features: [
      "One chatbot workspace",
      "Embeddable bottom-right widget",
      "System and user prompt controls",
      "Welcome message, model, and color settings",
      "Allowed-origin controls",
      "Conversation inbox",
      "Email support",
    ],
    delivery: "Portal access after checkout",
    checkoutUrl: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_STARTER || undefined,
  },
  {
    id: "chatbot-growth",
    name: "Chatbot Growth",
    icon: "UserMultiple4Solid",
    price: "$49",
    unit: "per month",
    kind: "monthly",
    tagline: "For teams running the widget across multiple websites and tighter prompt control.",
    features: [
      "Everything in Starter",
      "Multi-site installation",
      "Expanded allowed-origin setup",
      "Priority email support",
      "Prompt tuning guidance",
      "Conversation review support",
    ],
    delivery: "Portal access after checkout",
    checkoutUrl: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_GROWTH || undefined,
  },
  {
    id: "chatbot-scale",
    name: "Chatbot Scale",
    icon: "Shield2CheckSolid",
    price: "$129",
    unit: "per month",
    kind: "monthly",
    tagline: "For higher-traffic sites that need closer support and advanced configuration.",
    features: [
      "Everything in Growth",
      "Multi-site installation",
      "Priority support",
      "Model and temperature controls",
      "Token rotation and pause controls",
      "Setup review before launch",
    ],
    delivery: "Portal access after checkout",
    checkoutUrl: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_SCALE || undefined,
  },
];

export const budgetOptions = [
  { value: "", label: "Select a plan" },
  { value: "chatbot-starter", label: "Chatbot Starter — $19/mo" },
  { value: "chatbot-growth", label: "Chatbot Growth — $49/mo" },
  { value: "chatbot-scale", label: "Chatbot Scale — $129/mo" },
  { value: "not-sure", label: "Not sure yet" },
];
