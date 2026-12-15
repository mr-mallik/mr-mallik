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
  { when: "Dec 2026", lead: "Helped organise and presented at", strong: "From Data to Decisions", tail: ", with 67 attendees from 15 organisations." },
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
    body: "I’m the Postgraduate Researcher Rep, I sit on the Student Advisory Council and the SCE Health and Safety Committee, and I help run events that connect research with industry.",
    link: { label: "Hall of Fame", href: "/hall-of-fame" },
  },
] as const;

export type Recognition = {
  /** Year and month, used to sort newest first. */
  date: string;
  /** What the page shows. */
  when: string;
  icon: IconName;
  category: "Award" | "Talk" | "Event" | "Appointed role" | "Committee" | "Funding" | "Academic";
  title: string;
  detail: string;
  /** Optional link to more about it. */
  href?: string;
  linkLabel?: string;
  /** Optional photo shown on the Hall of Fame card. */
  image?: string;
  imageAlt?: string;
};

/** The Hall of Fame. The home page shows the newest few. */
export const RECOGNITION: Recognition[] = ([
  {
    date: "2026-12",
    when: "10 Dec 2026",
    icon: "people",
    category: "Event",
    title: "Organised and presented at From Data to Decisions",
    detail:
      "I built the event website, helped organise, coordinate and run this trustworthy AI conference, and presented a live demo of PAIR, our property asset and retrofit platform. It welcomed 67 attendees from 15 organisations.",
    href: "https://www.fromdatatodecisions.co.uk/first-edition",
    linkLabel: "See the first edition",
  },
  {
    date: "2026-09-03",
    when: "3 Sep 2026",
    icon: "mic",
    category: "Talk",
    title: "Live demo at the AI Innovation Showcase, ICMIAM 2026",
    detail:
      "As Research Assistant and Platform Developer, I gave a live demonstration of PAIR, the AI-enabled decision support platform we co-created with Together Housing Group.",
    href: "/writing/success-isnt-a-destination-its-every-day-you-choose-not-to-give-up",
    linkLabel: "Read the story",
    image:
      "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1793478939/cmsone/69c27846dac54dbd5bafd57e/982b9529-257a-48bd-80b0-7bac4480b616.jpg",
    imageAlt: "Gulger Mallik presenting PAIR at the AI Innovation Showcase, ICMIAM 2026",
  },
  {
    date: "2026-09",
    when: "Sep 2026",
    icon: "mic",
    category: "Talk",
    title: "Presented my work at AI-Ready Yorkshire",
    detail: "I presented my research at AI-Ready Yorkshire, the University of Huddersfield programme that helps businesses in Yorkshire and the Humber put AI to work.",
    href: "https://research.hud.ac.uk/institutes-centres/cais/ai-ready-yorkshire/",
    linkLabel: "About AI-Ready Yorkshire",
    image:
      "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1793478885/cmsone/69c27846dac54dbd5bafd57e/af4d9851-400b-4fda-ab42-e8b694df0090.png",
    imageAlt: "Gulger Mallik speaking at AI-Ready Yorkshire",
  },
  {
    date: "2026-08",
    when: "2026",
    icon: "shield",
    category: "Committee",
    title: "SCE Health and Safety Committee",
    detail: "Member of the School of Computing and Engineering’s Health and Safety Committee.",
  },
  {
    date: "2026-11",
    when: "Nov 2026",
    icon: "trophy",
    category: "Award",
    title: "1st place at HudHackHer 2026",
    detail: "My team won the University of Huddersfield hackathon with Ripple.",
    href: "https://hudhackher.devpost.com/project-gallery",
    linkLabel: "See the project gallery",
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
    detail: "I served as a general member of the School of Computing and Engineering’s Research Ethics Committee.",
  },
  {
    date: "2026-03",
    when: "2026",
    icon: "lab",
    category: "Funding",
    title: "Built PAIR, an EPSRC IAA-funded research platform",
    detail:
      "As Research Assistant and Platform Developer, I built PAIR, which helps housing associations decide which homes to retrofit first. It is funded by an EPSRC Impact Acceleration Account and co-created with Together Housing Group.",
    href: "/work/pair",
    linkLabel: "Read about PAIR",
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
    date: "2019-02",
    when: "2019",
    icon: "people",
    category: "Event",
    title: "Organised Techlipse 2019",
    detail: "I organised Techlipse 2019 as a student coordinator in my final year of the BCA at St. Xavier’s College, Goa.",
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
    status: "University project",
    outcome: "Audit prep: from days to hours",
    headline: "Audit prep, from days of spreadsheets to hours.",
    cardTitle: "From days of spreadsheets to hours",
    groups: ["ai", "research"],
    facts: [
      { label: "Partner", value: "Crowther Accountants (now BK Plus)" },
      { label: "Role", value: "Research Technician, University of Huddersfield" },
      { label: "When", value: "Apr to Aug 2024" },
      { label: "Stack", value: "Python, Django, LLM APIs and NLP" },
      { label: "Outcome", value: "Days of work cut to hours" },
    ],
    testimonial: "Kristian",
    featured: true,
  },
  pair: {
    eyebrow: ["Research", "EPSRC IAA", "Explainable AI"],
    status: "EPSRC IAA research project",
    cardTitle: "Which homes to retrofit first, and why",
    groups: ["research", "ai"],
    facts: [
      { label: "Partners", value: "University of Huddersfield and Together Housing Group" },
      { label: "Funding", value: "EPSRC Impact Acceleration Account (UKRI)" },
      { label: "Role", value: "Research Assistant and Platform Developer" },
      { label: "Stack", value: "Django, XGBoost, Prophet and LLMs" },
    ],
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
  "sabe-ltd": {
    eyebrow: ["OpenCart", "E-commerce"],
    status: "Client project",
    cardTitle: "Keeping a 50-year-old supplier’s shop running",
    groups: ["client"],
    facts: [
      { label: "Client", value: "Shop & Bakery Equipment Ltd (SABE)" },
      { label: "Work", value: "Legacy OpenCart updates and custom add-on modules" },
      { label: "Stack", value: "OpenCart and PHP" },
    ],
  },
  musclemindstories: {
    eyebrow: ["Web design", "Cosmokode"],
    status: "Client project",
    groups: ["client"],
    facts: [
      { label: "Client", value: "MuscleMindStories, Goa" },
      { label: "Work", value: "Website design and build by Cosmokode" },
    ],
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
    body: "A trustworthy AI conference and research showcase at the University of Huddersfield, with 67 attendees from 15 organisations. I built the website, helped organise and run the day, and presented a live demo of PAIR, our property asset and retrofit platform.",
    href: "https://fromdatatodecisions.co.uk",
    linkLabel: "fromdatatodecisions.co.uk",
  },
];

// ─── About ────────────────────────────────────────────────────────────────────

export const FACTS = [
  { value: "7", label: "years building software", detail: "At Teaminertia, Trellissoft, the University of Huddersfield and Cosmokode." },
  { value: "3", label: "research papers", detail: "Two are under review and one is in preparation." },
  { value: "5", label: "languages spoken", detail: "English, Hindi, Bengali, Konkani and Marathi." },
  { value: "2", label: "degrees with Distinction", detail: "A BCA from St. Xavier’s and an MSc in Computing from Huddersfield." },
] as const;

export type PathStep = { icon: IconName; title: string; when: string; where: string };

/** Education and roles, grouped by the year each one started, newest first. */
export const PATH: Array<{ year: string; steps: PathStep[] }> = [
  {
    year: "2026",
    steps: [
      { icon: "degree", title: "PhD in Artificial Intelligence", when: "Oct 2026 to now", where: "University of Huddersfield" },
      { icon: "lab", title: "Research Technician in Applied AI", when: "Mar 2026 to Dec 2026", where: "University of Huddersfield" },
    ],
  },
  {
    year: "2024",
    steps: [
      { icon: "lab", title: "Research Assistant in Applied AI (UKRI)", when: "Oct 2024 to Oct 2025", where: "University of Huddersfield" },
      { icon: "lab", title: "Research Technician", when: "Apr 2024 to Aug 2024", where: "University of Huddersfield" },
    ],
  },
  {
    year: "2023",
    steps: [{ icon: "lab", title: "Research and Development Engineer", when: "Oct 2023 to Apr 2024", where: "University of Huddersfield" }],
  },
  {
    year: "2022",
    steps: [
      { icon: "degree", title: "MSc Computing with Distinction", when: "2022 to 2023", where: "University of Huddersfield" },
      { icon: "job", title: "Software Engineer", when: "Mar 2022 to Aug 2022", where: "Trellissoft Inc., Goa" },
    ],
  },
  {
    year: "2019",
    steps: [{ icon: "job", title: "Software Engineer", when: "May 2019 to Mar 2022", where: "Teaminertia Technologies, Goa" }],
  },
  {
    year: "2016",
    steps: [{ icon: "degree", title: "BCA with Distinction", when: "2016 to 2019", where: "St. Xavier’s College, Goa" }],
  },
];

export const BEYOND = [
  { icon: "people", title: "Student voice", body: "I’m the appointed Postgraduate Researcher Rep and I sit on the Student Advisory Council." },
  { icon: "shield", title: "Health and safety", body: "I’m a member of the Health and Safety Committee for the School of Computing and Engineering." },
  { icon: "trophy", title: "Hackathons", body: "My team won 1st place at HudHackHer 2026 with Ripple." },
  { icon: "compass", title: "Travel", body: "I love travelling and seeing new places." },
  { icon: "dumbbell", title: "Fitness", body: "Training is how I reset between research and building." },
] as const;
