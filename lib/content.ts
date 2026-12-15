/**
 * Hand-written site copy that does not live in CMS One: the "Now" strip,
 * recognition, research themes, the About timeline, and per-project notes
 * that add outcomes to CMS One projects.
 *
 * Posts and projects themselves come from CMS One (see lib/cms.ts).
 */

export type NowItem = { when: string; lead?: string; strong: string; tail?: string };

/** Newest first. The first item is labelled "Now". */
export const NOW: NowItem[] = [
  { when: "Dec 2026", lead: "On the team behind", strong: "From Data to Decisions", tail: " · 67 attendees, 15 organisations" },
  { when: "Nov 2026", strong: "1st place", tail: ", HudHackHer 2026 with Ripple" },
  { when: "Oct 2026", lead: "Started a", strong: "PhD in explainable hybrid AI" },
  { when: "Oct 2026", lead: "Elected", strong: "Postgraduate Researcher Rep" },
];

export const ROLES = [
  {
    title: "Research",
    body: "PhD on explainable hybrid AI for complex decisions. UKRI-funded work on AI for housing, energy and carbon capture. 3 papers.",
    link: { label: "Publications", href: "/research#publications" },
  },
  {
    title: "Build",
    body: "Co-founder of Cosmokode. 7 years shipping full-stack and AI products for teams in the UK and India.",
    link: { label: "Cosmokode", href: "https://cosmokode.com" },
  },
  {
    title: "Lead",
    body: "PGR Representative, Student Advisory Council, SCE Research Ethics Committee, and running events that connect research with industry.",
    link: { label: "Recognition", href: "/#recognition" },
  },
] as const;

export const RECOGNITION = [
  { year: "2026", title: "1st place, HudHackHer 2026", detail: "University of Huddersfield" },
  { year: "2026", title: "Postgraduate Researcher Rep", detail: "& Student Advisory Council" },
  { year: "2026", title: "SCE Research Ethics Committee", detail: "General member" },
  { year: "2025", title: "UKRI-funded researcher", detail: "AI for carbon capture & storage" },
  { year: "2024", title: "Exceptional Achievement in Computing", detail: "MSc, Distinction" },
] as const;

// ─── Work ─────────────────────────────────────────────────────────────────────

export type WorkGroup = "research" | "ai" | "client" | "product";

export const WORK_FILTERS: Array<{ id: WorkGroup; label: string }> = [
  { id: "research", label: "Research" },
  { id: "ai", label: "AI & ML" },
  { id: "client", label: "Client work" },
  { id: "product", label: "Products" },
];

export type ProjectNote = {
  /** Small uppercase line above the title. */
  eyebrow: string;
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
    eyebrow: "Finance · LLM · Django",
    status: "Client project",
    outcome: "Audit prep: from days to hours",
    headline: "Audit prep, from days of spreadsheets to hours.",
    cardTitle: "From days of spreadsheets to hours",
    groups: ["ai", "client", "research"],
    facts: [
      { label: "Client", value: "Crowther Accountants" },
      { label: "Role", value: "Research Technician, University of Huddersfield" },
      { label: "When", value: "Apr – Aug 2024" },
      { label: "Stack", value: "Python · Django · LLM APIs · NLP" },
      { label: "Outcome", value: "Days of work cut to hours" },
    ],
    testimonial: "Kristian",
    featured: true,
  },
  "ml-for-carbon-capture-and-storage": {
    eyebrow: "Research · UKRI · Python",
    status: "Paper under review",
    cardTitle: "Explainable soil-carbon assessment",
    groups: ["research", "ai"],
    facts: [
      { label: "Partners", value: "University of Huddersfield · TierraSphere" },
      { label: "Funding", value: "UKRI" },
      { label: "When", value: "Oct 2024 – Oct 2025" },
      { label: "Stack", value: "Python · ML · Knowledge graphs" },
    ],
  },
  atmas: {
    eyebrow: "Research systems · Full stack",
    status: "In daily use",
    cardTitle: "ATMAS, used daily by a research group",
    groups: ["research", "product"],
  },
  orbis: {
    eyebrow: "Business · Full stack",
    status: "Runs Cosmokode",
    cardTitle: "ORBIS, the system that runs Cosmokode",
    groups: ["product"],
  },
  "cms-one": {
    eyebrow: "CMS · API-first",
    status: "Powers this site",
    groups: ["product"],
  },
  "job-tracker-ai": {
    eyebrow: "Generative AI · Full stack",
    status: "Personal tool",
    groups: ["ai", "product"],
  },
  "erp-system": {
    eyebrow: "PHP · Business",
    status: "Client project",
    groups: ["client"],
  },
  "blue-ocean-strategy": {
    eyebrow: "Next.js · Learning",
    status: "Interactive explainer",
    groups: ["product"],
  },
};

// ─── Research ─────────────────────────────────────────────────────────────────

export const PHD = {
  label: "PhD · University of Huddersfield · 2026 – 2029",
  title: "Explainable Hybrid AI and Multi-Criteria Decision Support for Complex Decision-Making",
  detail: "Validated on supply chain decisions. Supervised by Prof George Baryannis and Dr Emmanuel Papadakis.",
};

export const RESEARCH_THEMES = [
  { title: "Hybrid & neuro-symbolic AI", body: "Combining learned models with structured knowledge so outputs can be traced and questioned." },
  { title: "Decision support", body: "Turning many conflicting criteria into ranked, explainable options for real decision makers." },
  { title: "Housing & energy", body: "Applied work with housing providers on retrofit, investment and risk, using real operational data." },
  { title: "Sustainability", body: "UKRI-funded ML for soil carbon and carbon capture & storage, built for credible MRV." },
];

export const EVENTS = [
  {
    label: "Showcase · 10 Dec 2026",
    title: "From Data to Decisions",
    body: "A trustworthy-AI showcase at the University of Huddersfield: live decision-support platforms from housing and energy, for 67 attendees from 15 organisations.",
    href: "https://fromdatatodecisions.co.uk",
    linkLabel: "fromdatatodecisions.co.uk",
  },
];

// ─── About ────────────────────────────────────────────────────────────────────

export const FACTS = [
  { icon: "code", value: "7", label: "years building software", detail: "Teaminertia, Trellissoft, the University of Huddersfield and Cosmokode" },
  { icon: "paper", value: "3", label: "research papers", detail: "2 under review, 1 in preparation" },
  { icon: "globe", value: "5", label: "languages spoken", detail: "English, Hindi, Bengali, Konkani, Marathi" },
  { icon: "award", value: "2", label: "degrees with Distinction", detail: "BCA, St. Xavier’s · MSc Computing, Huddersfield" },
] as const;

export const PATH = [
  { when: "2026 – now", icon: "degree", title: "PhD in Artificial Intelligence", where: "University of Huddersfield" },
  { when: "2023 – now", icon: "lab", title: "Research roles: R&D Engineer, UKRI Research Assistant, Research Technician", where: "University of Huddersfield" },
  { when: "2022 – 23", icon: "degree", title: "MSc Computing, Distinction", where: "University of Huddersfield" },
  { when: "2022", icon: "job", title: "Software Engineer", where: "Trellissoft Inc." },
  { when: "2019 – 22", icon: "job", title: "Software Engineer", where: "Teaminertia Technologies" },
  { when: "2016 – 19", icon: "degree", title: "BCA, Distinction", where: "St. Xavier’s College, Goa" },
] as const;

export const BEYOND = [
  { icon: "people", title: "Student voice", body: "Postgraduate Researcher Rep and Student Advisory Council member." },
  { icon: "shield", title: "Research ethics", body: "General member of the SCE Research Ethics Committee." },
  { icon: "trophy", title: "Hackathons", body: "1st place at HudHackHer 2026 with Ripple." },
  { icon: "dumbbell", title: "Fitness", body: "Training is how I reset between research and building." },
] as const;
