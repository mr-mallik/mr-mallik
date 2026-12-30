/**
 * CMS One content: blog posts ("writing") and projects ("work").
 *
 * Server-only. Reads CMS_ONE_API_URL and CMS_ONE_API_KEY through services/cms.
 * Every request is cached and revalidated, so a post published in CMS One
 * appears on the site within REVALIDATE_SECONDS without a redeploy.
 */
import { cache } from "react";

import { ApiError } from "@/services/api";
import { cmsApi } from "@/services/cms";

export const REVALIDATE_SECONDS = 600;

export type ArticleType = "blog" | "project" | "news" | "documentation";

export type Tag = { name: string; slug: string };

export type AddonLink = { type: string; label?: string; url: string; order?: number };

export type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  type: ArticleType | string;
  excerpt: string;
  featuredImage: string | null;
  featuredImageAlt: string;
  tags: Tag[];
  categories: Array<{ name: string; slug: string }>;
  publishedAt: string | null;
  updatedAt: string | null;
  readCount: number | null;
};

export type Article = ArticleSummary & {
  doc: RichDoc | null;
  readingMinutes: number;
  addonLinks: AddonLink[];
  related: ArticleSummary[];
  seo: { metaTitle?: string; metaDescription?: string };
};

export type Asset = { id: string; url: string; alt: string; caption: string; type: string };

// ─── Rich text (TipTap / ProseMirror JSON stored as a string) ────────────────

export type RichMark = { type: string; attrs?: Record<string, unknown> };
export type RichNode = {
  type: string;
  text?: string;
  marks?: RichMark[];
  attrs?: Record<string, unknown>;
  content?: RichNode[];
};
export type RichDoc = { type: "doc"; content: RichNode[] };

export type TocItem = { id: string; text: string };

export function nodeText(node: RichNode): string {
  if (typeof node.text === "string") return node.text;
  return (node.content ?? []).map(nodeText).join("");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseDoc(raw: unknown): RichDoc | null {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = JSON.parse(raw) as Partial<RichDoc>;
    if (Array.isArray(parsed?.content)) {
      return { type: "doc", content: parsed.content as RichNode[] };
    }
  } catch {
    // Plain-text content: wrap each line in a paragraph.
  }
  return {
    type: "doc",
    content: raw
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((text) => ({ type: "paragraph", content: [{ type: "text", text }] })),
  };
}

/** Gives every h2/h3 a stable id and returns the h2s for "On this page". */
export function withHeadingIds(doc: RichDoc | null): { doc: RichDoc | null; toc: TocItem[] } {
  if (!doc) return { doc, toc: [] };
  const toc: TocItem[] = [];
  const seen = new Map<string, number>();

  const visit = (nodes: RichNode[]): RichNode[] =>
    nodes.map((node) => {
      if (node.type === "heading") {
        const text = nodeText(node).trim();
        const base = slugify(text) || "section";
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        const id = count === 0 ? base : `${base}-${count + 1}`;
        const level = Number(node.attrs?.level ?? 2);
        if (level <= 2 && text) toc.push({ id, text });
        return { ...node, attrs: { ...node.attrs, id } };
      }
      return node.content ? { ...node, content: visit(node.content) } : node;
    });

  return { doc: { type: "doc", content: visit(doc.content) }, toc };
}

function wordCount(doc: RichDoc | null): number {
  if (!doc) return 0;
  return doc.content.map(nodeText).join(" ").split(/\s+/).filter(Boolean).length;
}

// ─── Normalising API payloads ─────────────────────────────────────────────────

type RawArticle = Record<string, unknown>;

function normaliseTags(raw: unknown): Tag[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((tag): Tag | null => {
      if (typeof tag === "string" && tag.trim()) return { name: tag.trim(), slug: tag.trim() };
      if (tag && typeof tag === "object" && typeof (tag as Tag).name === "string") {
        const name = (tag as Tag).name.trim();
        return name ? { name, slug: (tag as Tag).slug || name } : null;
      }
      return null;
    })
    .filter((tag): tag is Tag => Boolean(tag));
}

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function toSummary(raw: RawArticle): ArticleSummary {
  return {
    id: str(raw.id),
    slug: str(raw.slug),
    title: str(raw.title),
    type: str(raw.type) || "blog",
    excerpt: str(raw.excerpt),
    featuredImage: str(raw.featuredImage) || null,
    featuredImageAlt: str(raw.featuredImageAlt),
    tags: normaliseTags(raw.tags),
    categories: Array.isArray(raw.categories)
      ? (raw.categories as Array<{ name?: string; slug?: string }>)
          .filter((c) => c?.name)
          .map((c) => ({ name: String(c.name), slug: String(c.slug ?? c.name) }))
      : [],
    publishedAt: str(raw.publishedAt) || null,
    updatedAt: str(raw.updatedAt) || null,
    readCount: typeof raw.readCount === "number" ? raw.readCount : null,
  };
}

function toArticle(raw: RawArticle): Article {
  const doc = parseDoc(raw.content);
  const seo = (raw.seo && typeof raw.seo === "object" ? raw.seo : {}) as Article["seo"];
  return {
    ...toSummary(raw),
    doc,
    readingMinutes: Math.max(1, Math.ceil(wordCount(doc) / 200)),
    addonLinks: Array.isArray(raw.addonLinks)
      ? (raw.addonLinks as AddonLink[])
          .filter((link) => link?.url)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    related: Array.isArray(raw.related)
      ? (raw.related as RawArticle[]).map(toSummary).filter((item) => item.slug && item.title)
      : [],
    seo,
  };
}

// ─── Fetching ─────────────────────────────────────────────────────────────────

type ListResponse = { data?: RawArticle[]; meta?: { totalPages?: number } };
type DetailResponse = { data?: RawArticle };
type AssetsResponse = { data?: { assets?: Array<Record<string, unknown>> } };

const cacheOptions = { next: { revalidate: REVALIDATE_SECONDS } } as Record<string, unknown>;

/** All published articles of a type, newest first. Returns [] if CMS One is unreachable. */
export const listArticles = cache(async (type: ArticleType): Promise<ArticleSummary[]> => {
  const pageSize = 50;
  const collected: ArticleSummary[] = [];
  try {
    for (let page = 1; page <= 20; page += 1) {
      const res = await cmsApi.get<ListResponse>("/articles", {
        query: { type, sort: "latest", page, limit: pageSize },
        ...cacheOptions,
      });
      const items = (res.data ?? []).map(toSummary).filter((a) => a.slug && a.title);
      collected.push(...items);
      const totalPages = res.meta?.totalPages ?? 1;
      if (page >= totalPages || items.length === 0) break;
    }
  } catch (err) {
    console.error(`[cms] Could not list ${type} articles:`, err);
  }
  return collected;
});

/**
 * The slug of the list in CMS One that holds featured work and posts. It can
 * mix projects and posts, and its order is the order they show in.
 */
const FEATURED_LIST = "featured";

/** Slugs in the featured list, in order. [] when the list is missing, empty or unreachable. */
const getFeaturedSlugs = cache(async (): Promise<string[]> => {
  try {
    const res = await cmsApi.get<{ data?: { items?: RawArticle[] } }>(`/lists/${FEATURED_LIST}`, cacheOptions);
    return (res.data?.items ?? []).map((item) => str(item.slug)).filter(Boolean);
  } catch (err) {
    if (!(err instanceof ApiError && err.status === 404)) console.error("[cms] Could not read the featured list:", err);
    return [];
  }
});

export type RankedArticle = ArticleSummary & { featured: boolean };

/** Published articles of a type for the site's top spots: featured first, then newest. */
export async function listFeaturedFirst(type: ArticleType): Promise<RankedArticle[]> {
  const [articles, featured] = await Promise.all([listArticles(type), getFeaturedSlugs()]);
  const place = (slug: string) => (featured.includes(slug) ? featured.indexOf(slug) : featured.length);
  return articles
    .map((article) => ({ ...article, featured: featured.includes(article.slug) }))
    .sort((a, b) => place(a.slug) - place(b.slug) || (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

/** One article by slug, or null when it does not exist. */
export const getArticle = cache(async (slug: string): Promise<Article | null> => {
  const clean = slug.trim();
  if (!clean) return null;
  try {
    const res = await cmsApi.get<DetailResponse>(`/articles/${encodeURIComponent(clean)}`, cacheOptions);
    return res.data && !Array.isArray(res.data) ? toArticle(res.data) : null;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
});

/** Gallery images attached to an article. Optional, so errors return []. */
export const getArticleAssets = cache(async (slug: string): Promise<Asset[]> => {
  try {
    const res = await cmsApi.get<AssetsResponse>(
      `/articles/${encodeURIComponent(slug)}/assets`,
      cacheOptions,
    );
    return (res.data?.assets ?? [])
      .filter((asset) => str(asset.url) && (str(asset.type) || "image") === "image")
      .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))
      .map((asset) => ({
        id: str(asset.id),
        url: str(asset.url),
        alt: str(asset.alt),
        caption: str(asset.caption),
        type: str(asset.type) || "image",
      }));
  } catch {
    return [];
  }
});

// ─── Formatting helpers ───────────────────────────────────────────────────────

export function formatDate(iso: string | null, style: "short" | "long" = "short"): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: style === "short" ? "short" : "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The n most used tags across a list, for filter chips. */
export function topTags(items: ArticleSummary[], n: number): string[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags) counts.set(tag.name, (counts.get(tag.name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
    .map(([name]) => name);
}
