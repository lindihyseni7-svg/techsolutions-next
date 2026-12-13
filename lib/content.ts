export const CONTACT_EMAIL = "lindihyseni7@gmail.com";

export type NavItem = { id: string; label: string };

export const navItems: NavItem[] = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "studio", label: "Studio" },
  { id: "contact", label: "Contact" },
];

export type ServiceVisualKind = "web" | "software" | "design" | "automation" | "api" | "consulting";

export type Service = {
  id: ServiceVisualKind;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    id: "web",
    title: "Web Development",
    short: "Fast, accessible sites and web apps",
    description:
      "Marketing sites, platforms and web applications built on a component system, measured against Core Web Vitals and shipped with a CMS your team can actually use.",
    deliverables: ["Next.js & React applications", "Headless CMS setup", "Performance budget", "Accessibility audit"],
    stack: ["Next.js", "TypeScript", "Vercel"],
  },
  {
    id: "software",
    title: "Custom Software",
    short: "Internal tools shaped around your process",
    description:
      "Back-office tools, portals and dashboards modelled on how your team really works, with clear roles, audit trails and data you own.",
    deliverables: ["Domain modelling", "Role-based access", "Admin dashboards", "Data migration"],
    stack: ["Laravel", "Node.js", "MySQL"],
  },
  {
    id: "design",
    title: "UI/UX Design",
    short: "Interfaces people understand at a glance",
    description:
      "Research, flows and high-fidelity interfaces delivered as a living design system, with tokens and components that map one-to-one to code.",
    deliverables: ["User flows & wireframes", "Design system", "Interactive prototypes", "Usability testing"],
    stack: ["Figma", "Tokens", "Storybook"],
  },
  {
    id: "automation",
    title: "Business Automation",
    short: "Remove the copy-paste from your week",
    description:
      "We map repetitive work, then replace it with reliable workflows: approvals, notifications, document generation and syncs between the tools you already pay for.",
    deliverables: ["Process mapping", "Workflow engines", "Scheduled jobs", "Error monitoring"],
    stack: ["Node.js", "Queues", "Webhooks"],
  },
  {
    id: "api",
    title: "API Integrations",
    short: "Your systems, finally talking to each other",
    description:
      "Payments, CRMs, ERPs and logistics providers connected through typed, versioned APIs with retries, rate limiting and clear logs.",
    deliverables: ["REST API design", "Third-party integrations", "Webhooks & retries", "API documentation"],
    stack: ["REST", "OpenAPI", "OAuth 2.0"],
  },
  {
    id: "consulting",
    title: "Technology Consulting",
    short: "Clear technical decisions, written down",
    description:
      "Architecture reviews, build-or-buy decisions and delivery roadmaps for teams that need an experienced second opinion before they commit budget.",
    deliverables: ["Architecture review", "Technical roadmap", "Vendor selection", "Team enablement"],
    stack: ["Audits", "Roadmaps", "Workshops"],
  },
];

export type ProcessStage = {
  index: string;
  title: string;
  lead: string;
  body: string;
  outputs: string[];
  duration: string;
};

export const processStages: ProcessStage[] = [
  {
    index: "01",
    title: "Discover",
    lead: "Understand the problem before naming a solution.",
    body: "Stakeholder interviews, analytics and a look at the systems you already run. We leave with a shared definition of success and the constraints that matter.",
    outputs: ["Goals & success metrics", "User and system map", "Risk list"],
    duration: "1–2 weeks",
  },
  {
    index: "02",
    title: "Design",
    lead: "Make the important decisions visible.",
    body: "Flows, wireframes and a design system tested with real users. Every screen is designed as reusable components, so design and code stay in sync.",
    outputs: ["User flows", "Design system", "Clickable prototype"],
    duration: "2–4 weeks",
  },
  {
    index: "03",
    title: "Develop",
    lead: "Ship in small, reviewable increments.",
    body: "Typed, tested code delivered weekly to a staging environment you can click through. Performance and accessibility are checked on every change, not at the end.",
    outputs: ["Weekly releases", "Automated tests", "Staging environment"],
    duration: "4–12 weeks",
  },
  {
    index: "04",
    title: "Deliver",
    lead: "Launch calmly, then keep improving.",
    body: "Monitored launch, documentation and a handover your team can own. After launch we measure against the goals from week one and plan the next iteration.",
    outputs: ["Launch checklist", "Docs & handover", "Iteration plan"],
    duration: "Ongoing",
  },
];

export type TechGroup = "interface" | "application" | "data";

export type Tech = {
  name: string;
  group: TechGroup;
  note: string;
  /** Position in the constellation, as a percentage of the canvas. */
  x: number;
  y: number;
};

export const techGroups: { id: TechGroup; label: string; x: number; y: number }[] = [
  { id: "interface", label: "Interface", x: 27, y: 34 },
  { id: "application", label: "Application", x: 72, y: 30 },
  { id: "data", label: "Data & APIs", x: 55, y: 76 },
];

export const technologies: Tech[] = [
  { name: "React", group: "interface", note: "Component architecture and interactive UI.", x: 9, y: 16 },
  { name: "Next.js", group: "interface", note: "Server rendering, routing and edge delivery.", x: 31, y: 9 },
  { name: "TypeScript", group: "interface", note: "Typed contracts from database to button.", x: 7, y: 52 },
  { name: "JavaScript", group: "interface", note: "Progressive enhancement where it counts.", x: 18, y: 72 },
  { name: "Tailwind CSS", group: "interface", note: "Utility-first styling for design systems.", x: 33, y: 60 },
  { name: "Node.js", group: "application", note: "Services, workers and real-time features.", x: 88, y: 12 },
  { name: "Laravel", group: "application", note: "Robust business back-ends and admin tools.", x: 92, y: 46 },
  { name: "PHP", group: "application", note: "Pragmatic server code that runs anywhere.", x: 64, y: 8 },
  { name: "MySQL", group: "data", note: "Relational data modelled for reporting.", x: 36, y: 92 },
  { name: "REST APIs", group: "data", note: "Versioned, documented integrations.", x: 80, y: 88 },
];

export const principles = [
  {
    title: "Systems, not pages",
    body: "We design components, tokens and data models first. Pages are just arrangements of a system that keeps working after we leave.",
  },
  {
    title: "Motion with a job",
    body: "Animation explains hierarchy, state and cause and effect. If it only decorates, it is removed before launch.",
  },
  {
    title: "Speed is a feature",
    body: "Every project has a performance budget. Fast interfaces feel more trustworthy, and they convert better.",
  },
];

export const projectTypes = ["Website", "Web application", "Design system", "Automation", "Not sure yet"] as const;
