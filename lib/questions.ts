/**
 * The Ask me page's answers, used until questions are published in CMS One.
 * Read them through getQuestions() in lib/collections.ts.
 */
import type { VisitorId } from "@/lib/content";

export type WrittenQuestion = {
  slug: string;
  question: string;
  answer: string;
  link: { label: string; href: string };
  /** Visitors who should see this question first. */
  visitors: VisitorId[];
  image?: string;
  imageAlt?: string;
  /** Name of a testimonial in data/testimonials.json. */
  quote?: string;
};

export const QUESTIONS: WrittenQuestion[] = [
  {
    slug: "ask-what-do-you-actually-do",
    question: "What do you actually do?",
    answer:
      "I do three things. I research explainable AI for a PhD at the University of Huddersfield, I build software at Cosmokode, the company I co-founded, and I represent postgraduate researchers at the university.",
    link: { label: "More about me", href: "/about" },
    visitors: [],
  },
  {
    slug: "ask-can-i-trust-the-ai-you-build",
    question: "Can I trust the AI you build?",
    answer:
      "You should be able to question it. In PAIR, my housing retrofit platform, every recommended home comes with the reasons behind it, so an asset manager can agree with it or challenge it.",
    link: { label: "Read about PAIR", href: "/work/pair" },
    visitors: ["research", "business"],
    image: "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1797340798/mrmallik-site/projects/pair-home.png",
    imageAlt: "The PAIR website, showing the portfolio dashboard in light and dark mode",
  },
  {
    slug: "ask-what-have-you-built-that-people-use",
    question: "What have you built that people use?",
    answer:
      "ATMAS is in daily use by a university research group. ORBIS runs my own company. CMS One publishes the projects and articles on this website.",
    link: { label: "See all my work", href: "/work" },
    visitors: ["hiring"],
    image:
      "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1774655907/cmsone/69c27846dac54dbd5bafd57e/54a1039c-9753-41b7-8729-d966864c9f29.jpg",
    imageAlt: "The ATMAS dashboard, with bookings and equipment charts",
  },
  {
    slug: "ask-what-difference-has-your-work-made-to-a-business",
    question: "What difference has your work made to a business?",
    answer:
      "I built software that turns messy spreadsheets into audit-ready data for an accountancy firm. Days of preparation became hours.",
    link: { label: "Read the audit project", href: "/work/llm-for-financial-audit" },
    visitors: ["business"],
    quote: "Kristian",
  },
  {
    slug: "ask-will-you-speak-at-my-event",
    question: "Will you speak at my event?",
    answer:
      "Yes, I’d like to hear about it. In 2026 I spoke at From Data to Decisions, AI-Ready Yorkshire and the AI Innovation Showcase at ICMIAM. At two of them I gave a live demonstration.",
    link: { label: "See my talks", href: "/hall-of-fame" },
    visitors: ["speaking"],
    image:
      "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1797358167/mrmallik-site/blog/from-data-to-decisions-2026/gulger_mallik.jpg",
    imageAlt: "Gulger Mallik presenting to an audience at From Data to Decisions",
  },
  {
    slug: "ask-what-is-your-phd-about",
    question: "What is your PhD about?",
    answer:
      "It is about helping people make complex decisions with AI that can explain itself. I test the methods on supply chain decisions. My supervisors are Prof George Baryannis and Dr Emmanuel Papadakis.",
    link: { label: "See my research", href: "/research" },
    visitors: ["research"],
  },
  {
    slug: "ask-what-have-you-published",
    question: "What have you published?",
    answer: "Nothing is published yet. I have written three papers: two are under review and one is in preparation.",
    link: { label: "See the papers", href: "/research#publications" },
    visitors: ["research"],
  },
  {
    slug: "ask-who-can-vouch-for-you",
    question: "Who can vouch for you?",
    answer:
      "Eight people I’ve worked with have written recommendations, from professors to clients. This one is from my PhD supervisor.",
    link: { label: "Read all eight", href: "/about#recommendations" },
    visitors: ["hiring"],
    quote: "George Baryannis",
  },
  {
    slug: "ask-what-did-you-do-before-huddersfield",
    question: "What did you do before Huddersfield?",
    answer:
      "I worked as a software engineer in Goa, first at Teaminertia Technologies and then at Trellissoft. I came to Huddersfield for my MSc in 2022.",
    link: { label: "See my path", href: "/about" },
    visitors: ["hiring"],
  },
  {
    slug: "ask-what-do-you-do-when-youre-not-working",
    question: "What do you do when you’re not working?",
    answer: "I train, I travel, and I speak five languages: English, Hindi, Bengali, Konkani and Marathi.",
    link: { label: "More about me", href: "/about" },
    visitors: [],
  },
];
