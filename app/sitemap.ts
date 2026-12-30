import type { MetadataRoute } from "next";

import { PROFILE, ROUTES } from "@/app/constants";
import { listArticles, type ArticleSummary } from "@/lib/cms";

// Regenerate hourly so new CMS One posts appear even if CMS One was down at build time.
export const revalidate = 3600;

function lastModified(item: ArticleSummary): Date | undefined {
  const value = item.updatedAt ?? item.publishedAt;
  return value ? new Date(value) : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([listArticles("blog"), listArticles("project")]);
  const base = PROFILE.websiteUrl;

  const pages: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}${ROUTES.work}`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}${ROUTES.research}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}${ROUTES.writing}`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}${ROUTES.about}`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}${ROUTES.hallOfFame}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}${ROUTES.ask}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}${ROUTES.links}`, changeFrequency: "yearly", priority: 0.5 },
  ];

  return [
    ...pages,
    ...projects.map((p) => ({ url: `${base}${ROUTES.work}/${p.slug}`, lastModified: lastModified(p), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}${ROUTES.writing}/${p.slug}`, lastModified: lastModified(p), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
