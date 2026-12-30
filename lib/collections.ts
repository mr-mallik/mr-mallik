/**
 * Smaller collections edited in CMS One: the Hall of Fame, the Ask me
 * questions and the home page's event photos. If CMS One has none published,
 * or can't be reached, the copies in the repo are used instead.
 *
 * How to add each one in CMS One (site updates within 10 minutes):
 *
 * Hall of Fame   type "news", tagged "Hall of Fame" plus one of CATEGORIES.
 *                The title and excerpt are the card. The slug starts with the
 *                date: 2026-12-10-my-talk, 2026-12-my-talk, 2026-my-talk or
 *                2024-to-2025-my-grant. The featured image is optional, and
 *                the first link in the body becomes the card's link.
 * Ask me         type "documentation", tagged "Ask me". The title is the
 *                question and the body is the answer. Tag it "For hiring",
 *                "For research", "For business" or "For speaking" to put it
 *                first for that visitor. The featured image is optional.
 * Event photos   type "page" with the slug "home-photos". For each photo, add
 *                a heading, the image, then a sentence. The first photo runs
 *                the full width of the page.
 *
 * Publish a whole collection together: once one entry is live in CMS One, the
 * copies in the repo are no longer shown for that collection.
 */
import { cache } from "react";

import type { IconName } from "@/components/icons";
import { formatDate, getArticle, listArticles, nodeText, type Article, type RichDoc, type RichNode } from "@/lib/cms";
import { HOME_PHOTOS, RECOGNITION, type HomePhoto, type Recognition, type VisitorId } from "@/lib/content";
import { QUESTIONS, type WrittenQuestion } from "@/lib/questions";

const CATEGORIES: Record<Recognition["category"], IconName> = {
  Award: "trophy",
  Talk: "mic",
  Event: "people",
  "Appointed role": "people",
  Committee: "shield",
  Funding: "lab",
  Academic: "degree",
};

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

function hasTag(item: { tags: Array<{ name: string }> }, name: string): boolean {
  return item.tags.some((tag) => same(tag.name, name));
}

/** Every published entry of a type with a tag, including its body. */
async function readCollection(type: "news" | "documentation", tag: string): Promise<Article[]> {
  const listed = (await listArticles(type)).filter((item) => hasTag(item, tag));
  const full = await Promise.all(listed.map((item) => getArticle(item.slug)));
  return full.filter((item): item is Article => item !== null);
}

/** Uses the repo's copy when CMS One is empty or fails part-way. */
async function withFallback<T>(name: string, read: () => Promise<T[]>, fallback: T[]): Promise<T[]> {
  try {
    const items = await read();
    return items.length > 0 ? items : fallback;
  } catch (err) {
    console.error(`[cms] Could not read ${name}:`, err);
    return fallback;
  }
}

// ─── Hall of Fame ─────────────────────────────────────────────────────────────

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Reads the date at the start of a slug, falling back to the publish date. */
function readDate(slug: string, publishedAt: string | null): { date: string; when: string } {
  const range = /^(\d{4})-to-(\d{4})-/.exec(slug);
  if (range) return { date: range[1], when: `${range[1]} to ${range[2]}` };
  const match = /^(\d{4})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?-/.exec(slug);
  if (!match) return { date: (publishedAt ?? "").slice(0, 10), when: formatDate(publishedAt) };
  const [, year, month, day] = match;
  return {
    date: [year, month, day].filter(Boolean).join("-"),
    when: [day && String(Number(day)), month && MONTHS[Number(month) - 1], year].filter(Boolean).join(" "),
  };
}

function firstLink(nodes: RichNode[] = []): { href: string; label: string } | null {
  for (const node of nodes) {
    const mark = node.marks?.find((m) => m.type === "link");
    const href = mark?.attrs?.href;
    if (typeof href === "string" && /^(https?:\/\/|\/)/i.test(href)) return { href, label: nodeText(node).trim() };
    const inner = firstLink(node.content);
    if (inner) return inner;
  }
  return null;
}

/** Links to this site stay relative, however they were typed in CMS One. */
function localHref(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?mrmallik\.com(?=\/)/i, "");
}

function toRecognition(article: Article): Recognition {
  const category =
    (Object.keys(CATEGORIES) as Array<Recognition["category"]>).find((name) => hasTag(article, name)) ?? "Event";
  const link = firstLink(article.doc?.content);
  return {
    ...readDate(article.slug, article.publishedAt),
    icon: CATEGORIES[category],
    category,
    title: article.title,
    detail: article.excerpt,
    href: link ? localHref(link.href) : undefined,
    linkLabel: link?.label || undefined,
    image: article.featuredImage ?? undefined,
    imageAlt: article.featuredImageAlt || undefined,
  };
}

/** Newest first. */
export const getRecognition = cache(() =>
  withFallback(
    "the Hall of Fame",
    async () =>
      (await readCollection("news", "Hall of Fame")).map(toRecognition).sort((a, b) => b.date.localeCompare(a.date)),
    RECOGNITION,
  ),
);

// ─── Ask me ───────────────────────────────────────────────────────────────────

export type Question = {
  slug: string;
  question: string;
  /** The answer as plain text, for search, llms.txt and structured data. */
  text: string;
  visitors: VisitorId[];
  image?: string;
  imageAlt?: string;
  /** The answer from CMS One, or null when it comes from lib/questions.ts. */
  doc: RichDoc | null;
  written?: WrittenQuestion;
};

const VISITOR_TAGS: Record<VisitorId, string> = {
  hiring: "For hiring",
  research: "For research",
  business: "For business",
  speaking: "For speaking",
};

function plainText(doc: RichDoc | null): string {
  return (doc?.content ?? []).map(nodeText).filter(Boolean).join(" ");
}

export const getQuestions = cache(() =>
  withFallback<Question>(
    "the Ask me questions",
    async () =>
      (await readCollection("documentation", "Ask me"))
        // Oldest first, so new questions join the end of the page.
        .sort((a, b) => (a.publishedAt ?? "").localeCompare(b.publishedAt ?? ""))
        .map((article) => ({
          slug: article.slug,
          question: article.title,
          text: plainText(article.doc),
          visitors: (Object.keys(VISITOR_TAGS) as VisitorId[]).filter((id) => hasTag(article, VISITOR_TAGS[id])),
          image: article.featuredImage ?? undefined,
          imageAlt: article.featuredImageAlt || undefined,
          doc: article.doc,
        })),
    QUESTIONS.map((q) => ({
      slug: q.slug,
      question: q.question,
      text: q.answer,
      visitors: q.visitors,
      image: q.image,
      imageAlt: q.imageAlt,
      doc: null,
      written: q,
    })),
  ),
);

// ─── Event photos ─────────────────────────────────────────────────────────────

/** Only Cloudinary images can go through the site's image optimiser. */
const isUsable = (src: unknown): src is string => typeof src === "string" && src.startsWith("https://res.cloudinary.com/");

function toPhotos(doc: RichDoc | null): HomePhoto[] {
  const photos: HomePhoto[] = [];
  let title = "";
  for (const node of doc?.content ?? []) {
    // The editor may place an image on its own or inside a paragraph.
    const image = node.type === "image" ? node : node.content?.find((child) => child.type === "image");
    if (node.type === "heading") {
      title = nodeText(node).trim();
    } else if (image) {
      if (!isUsable(image.attrs?.src)) continue;
      photos.push({ src: image.attrs.src, alt: String(image.attrs.alt ?? "") || title, title, caption: "" });
      title = "";
    } else {
      const last = photos.at(-1);
      const text = nodeText(node).trim();
      if (last && text && !title) last.caption = [last.caption, text].filter(Boolean).join(" ");
    }
  }
  return photos;
}

export const getHomePhotos = cache(() =>
  withFallback("the home photos", async () => toPhotos((await getArticle("home-photos"))?.doc ?? null), HOME_PHOTOS),
);
