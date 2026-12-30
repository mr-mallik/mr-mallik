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
      "Mostly research. I’m doing a PhD in explainable AI at the University of Huddersfield. I also build software through Cosmokode, the company I co-founded, and I represent postgraduate researchers at the university.",
    link: { label: "More about me", href: "/about" },
    visitors: [],
  },
  {
    slug: "ask-can-i-trust-the-ai-you-build",
    question: "Can I trust the AI you build?",
    answer:
      "I’d rather you could check it than take it on trust. PAIR is a good example. When it recommends a home for retrofit it gives the reasons too, so an asset manager can agree or push back.",
    link: { label: "Read about PAIR", href: "/work/pair" },
    visitors: ["research", "business"],
    image: "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1797340798/mrmallik-site/projects/pair-home.png",
    imageAlt: "The PAIR website, showing the portfolio dashboard in light and dark mode",
  },
  {
    slug: "ask-what-have-you-built-that-people-use",
    question: "What have you built that people use?",
    answer:
      "A research group at the university uses ATMAS every day to plan tests and book equipment. I run my own company on ORBIS. And you’re using one now: the projects and articles on this website come from CMS One, which I also built.",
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
      "The clearest one is an accountancy firm that had to clean up messy spreadsheets before every audit. I built software that does the cleaning, and every step can be traced, so the auditors can check where a figure came from.",
    link: { label: "Read the audit project", href: "/work/llm-for-financial-audit" },
    visitors: ["business"],
    quote: "Kristian",
  },
  {
    slug: "ask-will-you-speak-at-my-event",
    question: "Will you speak at my event?",
    answer:
      "Yes, please tell me about it. In 2026 I spoke at From Data to Decisions, the AI Innovation Showcase at ICMIAM, and AI-Ready Yorkshire. At the first two I gave a live demo.",
    link: { label: "See my talks", href: "/hall-of-fame" },
    visitors: ["speaking"],
    image:
      "https://res.cloudinary.com/dl1jpvy4k/image/upload/v1793478939/cmsone/69c27846dac54dbd5bafd57e/982b9529-257a-48bd-80b0-7bac4480b616.jpg",
    imageAlt: "Gulger Mallik beside the AI Innovation Showcase slide at ICMIAM 2026",
  },
  {
    slug: "ask-what-is-your-phd-about",
    question: "What is your PhD about?",
    answer:
      "Helping people make complicated decisions with AI that can explain itself. I’m testing the methods on supply chains, where there are always several things to weigh up at once. My supervisors are Prof George Baryannis and Dr Emmanuel Papadakis.",
    link: { label: "See my research", href: "/research" },
    visitors: ["research"],
  },
  {
    slug: "ask-what-have-you-published",
    question: "What have you published?",
    answer: "Nothing yet. Two papers are under review and I’m still writing a third.",
    link: { label: "See the papers", href: "/research#publications" },
    visitors: ["research"],
  },
  {
    slug: "ask-who-can-vouch-for-you",
    question: "Who can vouch for you?",
    answer:
      "Eight people I’ve worked with have written recommendations, including professors, colleagues and clients. This one is from my PhD supervisor.",
    link: { label: "Read all eight", href: "/about#recommendations" },
    visitors: ["hiring"],
    quote: "George Baryannis",
  },
  {
    slug: "ask-what-did-you-do-before-huddersfield",
    question: "What did you do before Huddersfield?",
    answer:
      "I was a software engineer in Goa for about three years, first at Teaminertia Technologies and then at Trellissoft. I moved to Huddersfield for my MSc in September 2022.",
    link: { label: "See how I got here", href: "/about" },
    visitors: ["hiring"],
  },
  {
    slug: "ask-what-do-you-do-when-youre-not-working",
    question: "What do you do when you’re not working?",
    answer: "Usually training or travelling. I also speak five languages: English, Hindi, Bengali, Konkani and Marathi.",
    link: { label: "More about me", href: "/about" },
    visitors: [],
  },
];
