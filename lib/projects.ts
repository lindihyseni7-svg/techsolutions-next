export type ProjectId = "nexus" | "estateflow" | "commerce";

export type Project = {
  id: ProjectId;
  index: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  challenge: string;
  approach: string;
  highlights: string[];
  theme: { bg: string; ink: string; accent: string; muted: string };
};

export const projects: Project[] = [
  {
    id: "nexus",
    index: "01",
    title: "Nexus Analytics",
    category: "SaaS dashboard",
    summary: "A revenue and product analytics workspace that turns a dozen data sources into one calm overview.",
    tags: ["React", "TypeScript", "SVG charts", "Design system"],
    challenge:
      "Growth teams were exporting CSVs from six tools to answer one question: is this week better than last week, and why?",
    approach:
      "A single overview with comparable KPIs, a time range that drives every widget, and charts drawn in SVG so they stay sharp and accessible.",
    highlights: [
      "Range switcher updates every widget",
      "Hover crosshair with exact values",
      "Channel breakdown with relative bars",
      "Responsive with container queries",
    ],
    theme: { bg: "#12141b", ink: "#eef0f6", accent: "#d4ff3a", muted: "#8b90a1" },
  },
  {
    id: "estateflow",
    index: "02",
    title: "EstateFlow",
    category: "Real estate platform",
    summary: "Property search where the list and the map stay in conversation, built for buyers who compare carefully.",
    tags: ["Next.js", "Map UI", "Filters", "Favourites"],
    challenge:
      "Buyers jump between listings and a map in separate tabs, losing track of which home is where and what they already liked.",
    approach:
      "Linked list and map states: hovering a listing lights up its pin and vice versa, while filters and favourites update instantly.",
    highlights: ["Sale and rent modes", "Linked list and map highlight", "Saved homes counter", "Filter chips with live results"],
    theme: { bg: "#dde5da", ink: "#10241c", accent: "#1e5b47", muted: "#56685f" },
  },
  {
    id: "commerce",
    index: "03",
    title: "Commerce Studio",
    category: "E-commerce experience",
    summary:
      "A furniture storefront where product pages feel like a showroom: variants, sizes and a bag that responds immediately.",
    tags: ["React", "State machines", "Motion", "Commerce"],
    challenge:
      "Product pages for large furniture need to answer colour, size and price questions without reloading or confusing the buyer.",
    approach:
      "Variant-aware gallery, size-dependent pricing and an optimistic bag with clear feedback, all from one predictable state model.",
    highlights: [
      "Colour variants switch the photography",
      "Size changes the price",
      "Quantity stepper and bag counter",
      "Cross-sell quick add",
    ],
    theme: { bg: "#efe1d1", ink: "#2a160d", accent: "#c4532e", muted: "#8a6a56" },
  },
];
