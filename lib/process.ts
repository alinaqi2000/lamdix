export type ProcessPhase = {
  id: string;
  n: string;
  icon: string;
  t: string;
  p: string;
  happen: { i: string; t: string; p: string }[];
  get: string[];
  involve: string;
  gate: string;
};

export const phases: ProcessPhase[] = [
  {
    id: "subscribe", n: "01", icon: "CreditCardMultipleSolid", t: "Subscribe",
    p: "Choose a plan and complete checkout. Lamdix provisions your portal login manually after payment is confirmed.",
    happen: [
      { i: "UserMultiple4Solid", t: "Account created", p: "Your email becomes a portal login with access to one chatbot workspace." },
      { i: "Share1Solid", t: "Access details sent", p: "You receive sign-in instructions by email once the subscription is active." },
      { i: "BarChart4Solid", t: "Plan confirmed", p: "Your selected plan determines support level and recommended setup scope." },
    ],
    get: ["Portal login", "One chatbot workspace", "Welcome email", "Plan details"],
    involve: "Pick the plan that matches your site and be ready with your website URL.",
    gate: "Payment confirmed and portal access is active.",
  },
  {
    id: "configure", n: "02", icon: "Gear1Solid", t: "Configure",
    p: "Set the assistant's behavior in the portal: system prompt, user prompt template, welcome message, color, model, and allowed origins.",
    happen: [
      { i: "Books2Solid", t: "Write prompts", p: "Define what the assistant should know, how it should sound, and what it must never do." },
      { i: "Layout9Solid", t: "Brand the widget", p: "Choose the welcome message and widget color so the bubble feels native." },
      { i: "Shield2CheckSolid", t: "Lock origins", p: "Add the domains where the widget is allowed to run." },
    ],
    get: ["System prompt", "User prompt template", "Welcome message", "Allowed origins", "Widget token"],
    involve: "Spend time on prompts — they decide whether answers are helpful or generic.",
    gate: "You have saved settings and tested the prompts mentally against real visitor questions.",
  },
  {
    id: "embed", n: "03", icon: "Code1Solid", t: "Embed",
    p: "Copy the integration script from the portal and paste it before the closing body tag on your website.",
    happen: [
      { i: "Code1Solid", t: "Copy embed code", p: "The portal gives you a script tag with your token already filled in." },
      { i: "MonitorCodeSolid", t: "Paste on your site", p: "Add it to your layout, footer, or tag manager — no build changes needed." },
      { i: "ChatBubble2Solid", t: "Test the bubble", p: "Open your site, launch the widget, and send a few real questions." },
    ],
    get: ["Embed script", "Installation steps", "Live widget preview", "Origin checklist"],
    involve: "You or your developer place the script on the pages where chat should appear.",
    gate: "The widget loads, answers from your prompts, and only runs on approved origins.",
  },
  {
    id: "monitor", n: "04", icon: "RefreshCircle1ClockwiseSolid", t: "Monitor",
    p: "Review conversations, spot gaps in your prompts, and keep the assistant accurate as your site changes.",
    happen: [
      { i: "Headphone1Solid", t: "Read transcripts", p: "See what visitors asked, what the assistant answered, and where it missed." },
      { i: "Notebook1Solid", t: "Tune prompts", p: "Update the system or user prompt when answers drift or new questions appear." },
      { i: "Database2Solid", t: "Manage data", p: "Delete conversations you no longer need and rotate tokens if necessary." },
    ],
    get: ["Conversation inbox", "Transcript view", "Prompt update path", "Token controls"],
    involve: "Check conversations weekly at first, then as your traffic grows.",
    gate: "You are comfortable reviewing chats and updating prompts without engineering help.",
  },
];

export const together = [
  { i: "AgendaSolid", t: "Manual onboarding", p: "Portal access is provisioned by hand after checkout so setup stays controlled." },
  { i: "Notebook1Solid", t: "Prompt ownership", p: "You control the assistant's instructions; we provide the platform and guardrails." },
  { i: "Books2Solid", t: "Plain-language docs", p: "Integration steps and prompt variables are written for site owners, not only developers." },
  { i: "User4Solid", t: "Direct support", p: "Email support for setup, billing, and product questions from the same inbox." },
  { i: "Locked1Solid", t: "Scoped access", p: "Your portal only sees your chatbot, conversations, and settings." },
  { i: "FileMultipleSolid", t: "Clear policies", p: "Terms, refund, and privacy pages explain exactly how the product works." },
];

export const quality = [
  "Allowed-origin enforcement",
  "Server-side rate limits",
  "Token-based widget access",
  "Conversation review tools",
  "Prompt length and format checks",
  "Manual access provisioning",
];

export const processFaq = [
  { q: "How long does setup take?", a: "The portal is available immediately after access is provisioned. Most customers can configure prompts and paste the script in under an hour; the real work is writing good prompts." },
  { q: "Do I need a developer?", a: "For a simple site, pasting one script tag is enough. If your site uses a tag manager, CMS, or custom template, your developer can place it in a few minutes." },
  { q: "Can I change prompts after launch?", a: "Yes. Prompt, welcome, color, model, and origin changes save in the portal and apply to the live widget without redeploying your site." },
  { q: "What happens if the assistant gives a wrong answer?", a: "Review the conversation, tighten the system prompt, and add the missing fact or boundary. You can also pause the chatbot instantly while you fix it." },
];
