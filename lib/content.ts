/**
 * Hand-written site copy that does not live in CMS One: the "Now" strip,
 * the Hall of Fame, research themes, the About timeline, and per-project notes
 * that add outcomes to CMS One projects.
 *
 * Posts and projects themselves come from CMS One (see lib/cms.ts).
 */

import type { IconName } from "@/components/icons";

export type NowItem = { when: string; lead?: string; strong: string; tail?: string };

/** Newest first. The first item is labelled "Now". */
export const NOW: NowItem[] = [
  { when: "Dec 2026", lead: "Part of the team behind", strong: "From Data to Decisions", tail: ", which welcomed 67 attendees from 15 organisations." },
  { when: "Nov 2026", lead: "Won", strong: "1st place at HudHackHer 2026", tail: " with Ripple." },
  { when: "Oct 2026", lead: "Started a", strong: "PhD in explainable hybrid AI", tail: "." },
  { when: "Oct 2026", lead: "Appointed", strong: "Postgraduate Researcher Rep", tail: "." },
];

export const ROLES = [
  {
    title: "Research",
    body: "I’m doing a PhD on explainable hybrid AI for complex decisions, alongside UKRI-funded work on AI for housing, energy and carbon capture. I have three papers so far.",
    link: { label: "Publications", href: "/research#publications" },
  },
  {
    title: "Build",
    body: "I co-founded Cosmokode, and I’ve spent seven years shipping full-stack and AI products for teams in the UK and India.",
    link: { label: "Cosmokode", href: "https://cosmokode.com" },
  },
  {
    title: "Lead",
    body: "I’m the Postgraduate Researcher Rep, I sit on the Student Advisory Council and the SCE Research Ethics Committee, and I run events that connect research with industry.",
    link: { label: "Hall of Fame", href: "/hall-of-fame" },
  },
] as const;

export type Recognition = {
  /** Year and month, used to sort newest first. */
  date: string;
  /** What the page shows. */
  when: string;
  icon: IconName;
  category: "Award" | "Appointed role" | "Committee" | "Funding" | "Academic";
  title: string;
  detail: string;
};

/** The Hall of Fame. The home page shows the newest few. */
export const RECOGNITION: Recognition[] = ([
  {
    date: "2026-11",
    when: "Nov 2026",
    icon: "trophy",
    category: "Award",
    title: "1st place at HudHackHer 2026",
    detail: "My team won the University of Huddersfield hackathon with Ripple.",
  },
  {
    date: "2026-10",
    when: "Oct 2026",
    icon: "people",
    category: "Appointed role",
    title: "Postgraduate Researcher Rep",
    detail: "Appointed to represent postgraduate researchers, with a seat on the Student Advisory Council.",
  },
  {
    date: "2026-01",
    when: "2026",
    icon: "shield",
    category: "Committee",
    title: "SCE Research Ethics Committee",
    detail: "General member of the School of Computing and Engineering’s research ethics committee.",
  },
  {
    date: "2024-10",
    when: "2024 to 2025",
    icon: "lab",
    category: "Funding",
    title: "UKRI-funded researcher",
    detail: "Funded by UKRI to research machine learning for carbon capture and storage.",
  },
  {
    date: "2024-07",
    when: "2023 to 2024",
    icon: "award",
    category: "Award",
    title: "Peer Commendation Award for Exceptional Achievement in Computing",
    detail: "Awarded by the University of Huddersfield for the 2023 to 2024 academic year.",
  },
  {
    date: "2023-09",
    when: "2023",
    icon: "degree",
    category: "Academic",
    title: "MSc Computing with Distinction",
    detail: "Graduated from the University of Huddersfield with Distinction.",
  },
  {
    date: "2019-06",
    when: "2019",
    icon: "degree",
    category: "Academic",
    title: "BCA with Distinction",
    detail: "Graduated from St. Xavier’s College, Goa, with Distinction.",
  },
] satisfies Recognition[]).sort((a, b) => b.date.localeCompare(a.date));

// ─── Work ─────────────────────────────────────────────────────────────────────

export type WorkGroup = "research" | "ai" | "client" | "product";

export const WORK_FILTERS: Array<{ id: WorkGroup; label: string }> = [
  { id: "research", label: "Research" },
  { id: "ai", label: "AI & ML" },
  { id: "client", label: "Client work" },
  { id: "product", label: "Products" },
];

export type ProjectNote = {
  /** Small uppercase labels above the title, shown with dot icons between them. */
  eyebrow: string[];
  /** Short status shown next to the eyebrow, such as "In daily use". */
  status?: string;
  /** One-line outcome for the featured card. */
  outcome?: string;
  /** Case-study page headline (falls back to the CMS title). */
  headline?: string;
  /** Outcome-led title for homepage cards. */
  cardTitle?: string;
  groups: WorkGroup[];
  facts?: Array<{ label: string; value: string }>;
  /** Name of a testimonial in data/testimonials.json to quote on the case study. */
  testimonial?: string;
  featured?: boolean;
};

/**
 * Keyed by CMS One slug. Projects published in CMS One without a note still
 * appear, labelled with their CMS tags. Order here sets the order on the site.
 */
export const PROJECT_NOTES: Record<string, ProjectNote> = {
  "llm-for-financial-audit": {
    eyebrow: ["Finance", "LLM", "Django"],
    status: "Client project",
    outcome: "Audit prep: from days to hours",
    headline: "Audit prep, from days of spreadsheets to hours.",
    cardTitle: "From days of spreadsheets to hours",
    groups: ["ai", "client", "research"],
    facts: [
      { label: "Client", value: "Crowther Accountants" },
      { label: "Role", value: "Research Technician, University of Huddersfield" },
      { label: "When", value: "Apr to Aug 2024" },
      { label: "Stack", value: "Python, Django, LLM APIs and NLP" },
      { label: "Outcome", value: "Days of work cut to hours" },
    ],
    testimonial: "Kristian",
    featured: true,
  },
  "ml-for-carbon-capture-and-storage": {
    eyebrow: ["Research", "UKRI", "Python"],
    status: "Paper under review",
    cardTitle: "Explainable soil-carbon assessment",
    groups: ["research", "ai"],
    facts: [
      { label: "Partners", value: "University of Huddersfield and TierraSphere" },
      { label: "Funding", value: "UKRI" },
      { label: "When", value: "Oct 2024 to Oct 2025" },
      { label: "Stack", value: "Python, machine learning and knowledge graphs" },
    ],
  },
  atmas: {
    eyebrow: ["Research systems", "Full stack"],
    status: "In daily use",
    cardTitle: "ATMAS, used daily by a research group",
    groups: ["research", "product"],
  },
  orbis: {
    eyebrow: ["Business", "Full stack"],
    status: "Runs Cosmokode",
    cardTitle: "ORBIS, the system that runs Cosmokode",
    groups: ["product"],
  },
  "cms-one": {
    eyebrow: ["CMS", "API-first"],
    status: "Powers this site",
    groups: ["product"],
  },
  "job-tracker-ai": {
    eyebrow: ["Generative AI", "Full stack"],
    status: "Personal tool",
    groups: ["ai", "product"],
  },
  "erp-system": {
    eyebrow: ["PHP", "Business"],
    status: "Client project",
    groups: ["client"],
  },
  "blue-ocean-strategy": {
    eyebrow: ["Next.js", "Learning"],
    status: "Interactive explainer",
    groups: ["product"],
  },
};

// ─── Research ─────────────────────────────────────────────────────────────────

export const PHD = {
  label: ["PhD", "University of Huddersfield", "2026 to 2029"],
  title: "Explainable Hybrid AI and Multi-Criteria Decision Support for Complex Decision-Making",
  detail: "The methods are validated on supply chain decisions. I’m supervised by Prof George Baryannis and Dr Emmanuel Papadakis.",
};

export const RESEARCH_THEMES = [
  { title: "Hybrid & neuro-symbolic AI", body: "I combine learned models with structured knowledge, so that every output can be traced and questioned." },
  { title: "Decision support", body: "I turn many conflicting criteria into ranked, explainable options for the people who have to decide." },
  { title: "Housing & energy", body: "I work with housing providers on retrofit, investment and risk, using their real operational data." },
  { title: "Sustainability", body: "My UKRI-funded work applies machine learning to soil carbon and carbon capture, built for credible monitoring, reporting and verification." },
];

export const EVENTS = [
  {
    label: ["Showcase", "10 Dec 2026"],
    title: "From Data to Decisions",
    body: "A trustworthy AI showcase at the University of Huddersfield. It presented live decision-support platforms from housing and energy to 67 attendees from 15 organisations.",
    href: "https://fromdatatodecisions.co.uk",
    linkLabel: "fromdatatodecisions.co.uk",
  },
];

// ─── About ────────────────────────────────────────────────────────────────────

export const FACTS = [
  { icon: "code", value: "7", label: "years building software", detail: "At Teaminertia, Trellissoft, the University of Huddersfield and Cosmokode." },
  { icon: "paper", value: "3", label: "research papers", detail: "Two are under review and one is in preparation." },
  { icon: "globe", value: "5", label: "languages spoken", detail: "English, Hindi, Bengali, Konkani and Marathi." },
  { icon: "award", value: "2", label: "degrees with Distinction", detail: "A BCA from St. Xavier’s and an MSc in Computing from Huddersfield." },
] as const;

export const PATH = [
  { when: "2026 to now", icon: "degree", title: "PhD in Artificial Intelligence", where: "University of Huddersfield" },
  { when: "2023 to now", icon: "lab", title: "Research roles: R&D Engineer, UKRI Research Assistant, Research Technician", where: "University of Huddersfield" },
  { when: "2022 to 2023", icon: "degree", title: "MSc Computing, Distinction", where: "University of Huddersfield" },
  { when: "2022", icon: "job", title: "Software Engineer", where: "Trellissoft Inc." },
  { when: "2019 to 2022", icon: "job", title: "Software Engineer", where: "Teaminertia Technologies" },
  { when: "2016 to 2019", icon: "degree", title: "BCA, Distinction", where: "St. Xavier’s College, Goa" },
] as const;

export const BEYOND = [
  { icon: "people", title: "Student voice", body: "I’m the appointed Postgraduate Researcher Rep and I sit on the Student Advisory Council." },
  { icon: "shield", title: "Research ethics", body: "I’m a general member of the SCE Research Ethics Committee." },
  { icon: "trophy", title: "Hackathons", body: "My team won 1st place at HudHackHer 2026 with Ripple." },
  { icon: "dumbbell", title: "Fitness", body: "Training is how I reset between research and building." },
] as const;
