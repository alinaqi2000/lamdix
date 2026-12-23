import type { ImageKey } from "./images";

export type ServiceExtras = {
  icon: string;
  image: ImageKey;
  features: { icon: string; title: string; body: string }[];
  process: { title: string; body: string }[];
  chips: string[];
  faq: { q: string; a: string }[];
};

export const serviceExtras: Record<string, ServiceExtras> = {
  "chat-widget": {
    icon: "ChatBubble2Solid",
    image: "headsetLaptop",
    features: [
      { icon: "Code1Solid", title: "One script tag", body: "Paste the embed code before </body> and the launcher appears on your site." },
      { icon: "Shield2CheckSolid", title: "Token access", body: "Every install uses your unique widget token instead of a shared key." },
      { icon: "ChatBubble2Solid", title: "Bottom-right bubble", body: "A compact chat panel that works on desktop and mobile layouts." },
      { icon: "Books2Solid", title: "Welcome message", body: "Set the first thing visitors see so the chat feels like part of your site." },
      { icon: "RefreshCircle1ClockwiseSolid", title: "Live updates", body: "Prompt and color changes apply from the portal without redeploying your website." },
      { icon: "Shield2Solid", title: "Origin controls", body: "Allow only the domains you approve before the widget will answer." },
    ],
    process: [
      { title: "Subscribe", body: "Choose a plan and we provision your portal login after payment." },
      { title: "Configure", body: "Set your prompts, welcome message, color, and allowed origins." },
      { title: "Embed", body: "Paste the script on your site and test the bubble on a real page." },
      { title: "Monitor", body: "Review conversations and tune prompts as visitor questions change." },
    ],
    chips: ["Embeddable script", "Bottom-right widget", "Prompt controls", "Conversation inbox", "Allowed origins", "Token auth"],
    faq: [
      { q: "Do I need to change my website code?", a: "Only to paste one script tag. No framework, plugin, or build-step changes are required." },
      { q: "Can I use it on staging and production?", a: "Yes — add each origin to your allowed-origins list, for example https://staging.example.com and https://example.com." },
      { q: "Does the widget work on mobile?", a: "Yes. The panel is responsive and stays inside the viewport on small screens." },
    ],
  },
  "prompt-studio": {
    icon: "Gear1Solid",
    image: "circuitMacro",
    features: [
      { icon: "Books2Solid", title: "System prompt", body: "Define the assistant's role, tone, facts, and boundaries in plain language." },
      { icon: "Code1Solid", title: "User prompt template", body: "Shape how each visitor message is presented using simple variables." },
      { icon: "ChatBubble2Solid", title: "Welcome message", body: "Control the first message visitors see in the chat panel." },
      { icon: "BarChart4Solid", title: "Model controls", body: "Choose the model and temperature that fit your answers and budget." },
      { icon: "Layout9Solid", title: "Widget color", body: "Match the launcher and user bubbles to your brand color." },
      { icon: "RefreshCircle1ClockwiseSolid", title: "Instant saves", body: "Changes are stored in Supabase and picked up by the live widget." },
    ],
    process: [
      { title: "Set the role", body: "Write the system prompt with the facts, tone, and limits the assistant should follow." },
      { title: "Shape the input", body: "Use the user prompt template to include visitor message, history, and page context." },
      { title: "Tune behavior", body: "Adjust model and temperature until the answers feel right." },
      { title: "Save and test", body: "Save the configuration and send a few real visitor questions." },
    ],
    chips: ["System prompt", "User prompt template", "Model", "Temperature", "Welcome message", "Widget color"],
    faq: [
      { q: "What variables can I use in the user prompt?", a: "Use {{visitor_message}} for the latest message. You can also use {{history}}, {{visitor_id}}, {{page_url}}, and {{now}}." },
      { q: "Will the assistant know my products automatically?", a: "No. Put the facts you want it to use in the system prompt or user prompt template." },
      { q: "Can I pause the assistant without removing the script?", a: "Yes. Set the chatbot status to paused and visitors will see the widget but replies stop." },
    ],
  },
  "conversation-inbox": {
    icon: "Headphone1Solid",
    image: "headsetDim",
    features: [
      { icon: "ChatBubble2Solid", title: "Transcript view", body: "Read full visitor and assistant messages in one clean thread." },
      { icon: "MapPin5Solid", title: "Page context", body: "See which page URL, referrer, and user agent the visitor came from." },
      { icon: "AgendaSolid", title: "Timing", body: "Created, updated, and last-message timestamps for every conversation." },
      { icon: "BarChart4Solid", title: "Message counts", body: "Quick counts help you spot active threads at a glance." },
      { icon: "XmarkSolid", title: "Delete control", body: "Remove individual conversations when you no longer need them." },
      { icon: "User4Solid", title: "Anonymous visitors", body: "Visitor IDs are generated by the widget for continuity, not accounts." },
    ],
    process: [
      { title: "Collect", body: "Widget conversations are stored automatically with message content and context." },
      { title: "Review", body: "Open a conversation to read the transcript and see where answers helped or missed." },
      { title: "Improve", body: "Update prompts or site content based on real visitor questions." },
      { title: "Clean up", body: "Delete conversations you do not need to keep." },
    ],
    chips: ["Transcripts", "Page URL", "Referrer", "User agent", "Message counts", "Delete"],
    faq: [
      { q: "Are visitor messages private?", a: "They are stored in your Supabase project for your review. Avoid collecting sensitive personal data in chat prompts." },
      { q: "Can I export conversations?", a: "Not yet. The portal is focused on review and deletion; contact us if you need an export workflow." },
      { q: "Does deleting a conversation remove everything?", a: "It removes the conversation and its stored messages from the portal view." },
    ],
  },
  "origin-security": {
    icon: "Shield2CheckSolid",
    image: "serverAisle",
    features: [
      { icon: "Locked1Solid", title: "Unique token", body: "Each chatbot has its own token for embed and API access." },
      { icon: "Shield2Solid", title: "Allowed origins", body: "The backend rejects config and chat requests from origins you have not approved." },
      { icon: "RefreshCircle1ClockwiseSolid", title: "Token rotation", body: "Regenerate the token if it is exposed; old installs must be updated." },
      { icon: "Alarm1Solid", title: "Pause switch", body: "Set the chatbot to paused to stop replies without deleting the widget." },
      { icon: "BarChart4Solid", title: "Rate limits", body: "Server-side limits reduce spam on config and chat endpoints." },
      { icon: "Database2Solid", title: "Supabase storage", body: "Chatbots, conversations, and messages live in your Supabase project." },
    ],
    process: [
      { title: "Allow domains", body: "Add production and staging origins before testing the widget." },
      { title: "Embed safely", body: "Install the script only on sites you control or are allowed to modify." },
      { title: "Rotate when needed", body: "Regenerate the token and update every installed script if it leaks." },
      { title: "Pause on demand", body: "Use the status control to stop replies instantly." },
    ],
    chips: ["Token auth", "Allowed origins", "Rate limit", "Pause", "Token rotation", "Supabase"],
    faq: [
      { q: "Is the token secret?", a: "It is public to your website by design, but still scoped by origin checks. Do not reuse it for other services or put secrets in prompts." },
      { q: "What happens if I do not add an origin?", a: "The widget backend will reject requests because no allowed website origin is configured." },
      { q: "Can I allow every origin?", a: "Technically yes with *, but it is safer to list only the domains that should run the widget." },
    ],
  },
};
