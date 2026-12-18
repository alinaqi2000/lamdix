export const budgetRanges = [
  {
    value: "under-25k",
    label: "Under $25k",
    title: "Focused scope",
    fit: "A bounded assessment, prototype, audit, or one narrow improvement with limited integrations.",
  },
  {
    value: "25k-75k",
    label: "$25k – $75k",
    title: "Defined build",
    fit: "A scoped application, agent, workflow, or modernization effort with a clear delivery boundary.",
  },
  {
    value: "75k-150k",
    label: "$75k – $150k",
    title: "Multi-system build",
    fit: "Connected software, AI, integrations, and operating workflows across more than one system.",
  },
  {
    value: "over-150k",
    label: "Over $150k",
    title: "Complex program",
    fit: "A platform, multi-phase roadmap, or larger system with significant integration and delivery risk.",
  },
  {
    value: "ongoing",
    label: "Ongoing / retainer",
    title: "Continuous work",
    fit: "Continuing product engineering, support operations, maintenance, or improvement on an agreed monthly scope.",
  },
] as const;

export const budgetOptions = [
  { value: "", label: "Select a range (optional)" },
  ...budgetRanges,
] as const;
