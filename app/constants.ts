export const SITE = {
  ownerName: "Gulger Mallik",
  brandName: "mr mallik",
  title: "Gulger Mallik",
  copyrightSuffix: "All rights reserved.",
} as const;

// Spellings people actually type when searching for Gulger Mallik.
// Surfaced in structured data, llms.txt, and visible copy so search and
// answer engines resolve them to the same person.
export const NAME_VARIANTS = [
  "Mr Mallik",
  "Gulgar Mallik",
  "Gulger Malik",
  "Gulgar Malik",
  "Gulger Mallick",
  "Gulzar Mallik",
] as const;

export const LOCATION = {
  locality: "Huddersfield",
  region: "England",
  country: "GB",
  countryLabel: "United Kingdom",
} as const;

export const PROFILE = {
  primaryEmail: "gulgermallik@gmail.com",
  workEmail: "gulger.mallik@hud.ac.uk",
  phone: "07767924720",
  phoneInternational: "+447767924720",
  // Server-only: NEXT_PUBLIC_APP_URL is inlined at build time. Client
  // components should use websiteCanonicalUrl so markup matches on hydration.
  websiteUrl: process.env.NEXT_PUBLIC_APP_URL || "https://www.mrmallik.com",
  websiteCanonicalUrl: "https://www.mrmallik.com",
  websiteLabel: "mrmallik.com",
  linkedInUrl: "https://www.linkedin.com/in/mrmallik/",
  linkedInDisplay: "linkedin.com/in/mrmallik",
  githubUrl: "https://github.com/mr-mallik",
  orcidUrl: "https://orcid.org/0009-0002-5110-8575",
  twitterHandle: "@gulger_mallik",
  affiliationName: "University of Huddersfield",
  affiliationUrl: "https://hud.ac.uk",
  roleTitle: "PhD Researcher",
  youTubeUrl: "https://www.youtube.com/@its_mrmallik",
  youtubeDisplay: "youtube.com/@its_mrmallik",
  headshot: "/images/gulger-mallik-headshot.png",
  sketch: "/images/hero-image-v2.png",
} as const;

export const ROUTES = {
  home: "/",
  work: "/work",
  research: "/research",
  writing: "/writing",
  about: "/about",
  hallOfFame: "/hall-of-fame",
  ask: "/ask",
  contact: "/#contact",
  links: "/links",
  contactCard: "/links/contact.vcf",
  cv: "/api/resume",
} as const;

export const NAV_ITEMS = [
  { label: "Work", href: ROUTES.work },
  { label: "Research", href: ROUTES.research },
  { label: "Writing", href: ROUTES.writing },
  { label: "Hall of Fame", href: ROUTES.hallOfFame },
  { label: "About", href: ROUTES.about },
  { label: "Ask me", href: ROUTES.ask },
] as const;

export const EXTERNAL_LINKS = {
  cosmokode: "https://cosmokode.com",
  fromDataToDecisions: "https://fromdatatodecisions.co.uk",
} as const;

export const MAIL = {
  subject: "Let's connect",
  bodyLines: [
    "Hi Gulger,",
    "I came across your profile and would like to connect with you.",
    "Best regards,",
  ],
} as const;

export const MAILTO_HREF = `mailto:${PROFILE.primaryEmail}?${new URLSearchParams({
  subject: MAIL.subject,
  body: MAIL.bodyLines.join("\n"),
})
  .toString()
  .replace(/\+/g, "%20")}`;

// Section headings used by the generated PDF CV (/api/resume).
export const SECTION_TITLES = {
  experience: "Experience",
  achievements: "Achievements",
  education: "Education",
  skills: "Skills",
  publications: "Publications",
} as const;
