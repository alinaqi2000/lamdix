import type { ImageKey } from "./images";

export type Industry = {
  slug: string;
  title: string;
  short: string;
  image: ImageKey;
  intro: string[];
  challenges: { icon: string; title: string; body: string }[];
  build: { title: string; body: string; service: string }[];
  considerations: string[];
};

export const industries: Industry[] = [
  {
    slug: "ecommerce-retail",
    title: "Ecommerce & Retail",
    short: "Answer product, shipping, and return questions on your storefront around the clock.",
    image: "storeNight",
    intro: [
      "Store visitors ask the same questions before they buy: sizing, stock, shipping windows, returns, and discount codes. A chat widget gives them an instant first answer while your team handles orders.",
      "The assistant works from the prompts you write, so keep the facts current when policies or products change.",
    ],
    challenges: [
      { icon: "Cart1Solid", title: "Pre-purchase questions", body: "Shoppers hesitate when sizing, stock, or shipping details are hard to find." },
      { icon: "ChatBubble2Solid", title: "After-hours coverage", body: "A large share of browsing happens outside support hours." },
      { icon: "Share1Solid", title: "Policy drift", body: "Returns, discounts, and delivery promises change faster than static FAQ pages." },
    ],
    build: [
      { title: "Product & policy answers", body: "Put sizing, shipping, returns, and promo rules in the system prompt so the assistant stays consistent.", service: "prompt-studio" },
      { title: "Storefront chat bubble", body: "Embed the widget on product and checkout-adjacent pages where questions are most common.", service: "chat-widget" },
      { title: "Conversation review", body: "Use transcripts to spot missing product details and improve site content.", service: "conversation-inbox" },
    ],
    considerations: [
      "Do not use the widget for order changes, refunds, or payment issues; point those visitors to your support channel.",
      "Keep promo codes and inventory claims out of prompts unless they are stable and approved.",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    short: "Handle routine website questions while keeping sensitive requests on a human path.",
    image: "hospitalHall",
    intro: [
      "Clinic and practice websites get repetitive questions about hours, locations, services, and preparation instructions. A chat widget can answer the routine ones instantly.",
      "Healthcare chat needs conservative prompts: no diagnosis, no medical advice, and a clear instruction to contact the office for anything sensitive.",
    ],
    challenges: [
      { icon: "Shield2Solid", title: "Sensitive topics", body: "Symptoms, records, billing, and appointments need human handling and privacy care." },
      { icon: "ChatBubble2Solid", title: "Routine load", body: "Hours, directions, parking, and service questions repeat all day." },
      { icon: "User4Solid", title: "Clear boundaries", body: "Visitors must know when they are talking to automation and how to reach a person." },
    ],
    build: [
      { title: "Bounded assistant prompts", body: "Limit answers to public information like hours, locations, and general service descriptions.", service: "prompt-studio" },
      { title: "Website chat for clinics", body: "Add the widget to public pages where visitors ask basic questions.", service: "chat-widget" },
      { title: "Review sensitive chats", body: "Audit transcripts for anything that should have been escalated to staff.", service: "conversation-inbox" },
    ],
    considerations: [
      "Do not collect symptoms, records, or other health data in chat; route those requests to staff.",
      "Review your jurisdiction's privacy and consent rules before enabling visitor chat.",
    ],
  },
  {
    slug: "fintech",
    title: "Fintech",
    short: "Answer product and security questions without letting the assistant touch account data.",
    image: "skyscraperNight",
    intro: [
      "Financial product websites need precise answers about features, eligibility, fees, and security. A chat widget can explain public information consistently.",
      "The assistant should never access accounts, balances, transactions, or personal data — those requests should go straight to secure channels.",
    ],
    challenges: [
      { icon: "Locked1Solid", title: "Accuracy matters", body: "A wrong fee, limit, or eligibility answer can create real support and trust problems." },
      { icon: "Calculator1Solid", title: "Compliance tone", body: "Prompts must avoid guarantees, advice, or promises the product cannot make." },
      { icon: "Shield2Solid", title: "Abuse surface", body: "Public chat can attract phishing-style questions and prompt probing." },
    ],
    build: [
      { title: "Strict product prompts", body: "Describe only approved public features and direct account-specific questions to support.", service: "prompt-studio" },
      { title: "Controlled widget access", body: "Use allowed origins and token rotation to keep the assistant scoped.", service: "origin-security" },
      { title: "Audit chat traffic", body: "Review conversations for probing, confusion, or unsupported claims.", service: "conversation-inbox" },
    ],
    considerations: [
      "Do not put account numbers, card details, credentials, or transaction data into prompts or expect visitors to share them.",
      "Have compliance review the assistant's public answers before launch.",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    short: "Answer tracking, delivery, and service-area questions before they reach dispatch.",
    image: "portCranes",
    intro: [
      "Shipping and logistics sites field the same questions: coverage areas, transit times, packaging rules, and how tracking works. A chat widget can explain the public process clearly.",
      "For live shipment status, keep visitors on your tracking page or support channel — the widget is best for general questions, not live operational data.",
    ],
    challenges: [
      { icon: "MapPin5Solid", title: "Coverage questions", body: "Customers ask whether you serve their area, what it costs, and how long it takes." },
      { icon: "Alarm1Solid", title: "Exception volume", body: "Delays and missed windows create status questions that need real data." },
      { icon: "ChatBubble2Solid", title: "After-hours intake", body: "Many customers research shipping options outside office hours." },
    ],
    build: [
      { title: "Coverage & process prompts", body: "Document service areas, packaging rules, and tracking steps in the assistant prompts.", service: "prompt-studio" },
      { title: "Site chat for quotes", body: "Use the widget on service and pricing pages to answer pre-sales questions.", service: "chat-widget" },
      { title: "Conversation triage", body: "Review chats to find repeated questions that belong in your FAQ or docs.", service: "conversation-inbox" },
    ],
    considerations: [
      "Do not promise live ETAs or package locations unless the assistant is connected to a real tracking API.",
      "Route damaged, lost, or delayed shipment issues to your operations team.",
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    short: "Capture listing questions and viewing interest while agents handle qualified leads.",
    image: "houseNight",
    intro: [
      "Property websites get the same first questions repeatedly: bedrooms, price, availability, parking, and viewing times. A chat widget can answer from the listing facts you provide.",
      "Use prompts to collect the visitor's requirements and point serious buyers to your agent or booking flow.",
    ],
    challenges: [
      { icon: "Alarm1Solid", title: "Lead decay", body: "Buyers often browse after hours and move on if answers are slow." },
      { icon: "TargetUserSolid", title: "Qualification", body: "Agents need budget, timing, and must-haves before spending time on a viewing." },
      { icon: "Home2Solid", title: "Listing accuracy", body: "Price, status, and availability change; stale answers create bad showings." },
    ],
    build: [
      { title: "Listing-aware prompts", body: "Describe the property facts the assistant may discuss and when to escalate.", service: "prompt-studio" },
      { title: "Instant inquiry capture", body: "Let the widget answer basics and collect what the buyer needs before a viewing.", service: "chat-widget" },
      { title: "Lead review", body: "Read transcripts to see which listings and questions drive the most interest.", service: "conversation-inbox" },
    ],
    considerations: [
      "Do not negotiate price, promise availability, or discuss sensitive tenant/owner details in chat.",
      "Keep prompts updated when listings change or come off the market.",
    ],
  },
  {
    slug: "saas-startups",
    title: "SaaS & Startups",
    short: "Add a polished support layer to your product site without hiring a support team yet.",
    image: "deskNight",
    intro: [
      "Early-stage SaaS sites need answers for pricing, onboarding, integrations, and troubleshooting before support volume justifies a team. A chatbot widget gives visitors a place to ask.",
      "Keep the assistant focused on public docs and product facts, and use conversations to learn what your docs are missing.",
    ],
    challenges: [
      { icon: "Rocket5Solid", title: "Support debt", body: "Founders answering the same questions in email and chat while trying to ship." },
      { icon: "UserMultiple4Solid", title: "Docs gaps", body: "The questions visitors ask reveal exactly which docs are missing or unclear." },
      { icon: "Cloud2Solid", title: "Small team bandwidth", body: "There is rarely enough time to write and maintain a full help center early." },
    ],
    build: [
      { title: "Docs-grounded prompts", body: "Point the assistant at your public product facts, pricing, and integration notes.", service: "prompt-studio" },
      { title: "In-app style widget", body: "Embed the chat bubble on marketing and docs pages with your brand color.", service: "chat-widget" },
      { title: "Feedback loop", body: "Use conversation transcripts to update docs and prompts every week.", service: "conversation-inbox" },
    ],
    considerations: [
      "Do not connect the widget to customer accounts or private data unless you have designed auth and privacy carefully.",
      "Treat the assistant as first-line support; escalate bugs, billing, and account issues to humans.",
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
