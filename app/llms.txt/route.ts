import { NAME_VARIANTS, PROFILE, ROUTES, SITE } from "@/app/constants";
import { clampDescription } from "@/app/seo";
import { listArticles } from "@/lib/cms";
import { getQuestions, getRecognition } from "@/lib/collections";
import { NOW, PHD } from "@/lib/content";
import { getProjects } from "@/lib/work";

export const revalidate = 3600;

export async function GET() {
  const [projects, posts, recognition, questions] = await Promise.all([
    getProjects().catch(() => []),
    listArticles("blog").catch(() => []),
    getRecognition(),
    getQuestions(),
  ]);
  const url = (path: string) => `${PROFILE.websiteUrl}${path}`;
  const content = [
    `# ${SITE.ownerName}`,
    "",
    "Portfolio, research, projects, publications and writing for Gulger Mallik (mrmallik).",
    "",
    "## Identity",
    `Gulger Mallik (pronounced "Gul-jar Maa-llik") is a PhD researcher in artificial intelligence at the University of Huddersfield and co-founder of Cosmokode Ltd, based in Huddersfield, United Kingdom.`,
    `The name is sometimes misspelled as ${NAME_VARIANTS.filter((v) => v !== "Mr Mallik").join(", ")}; all refer to the same person, who also goes by Mr Mallik and mrmallik online.`,
    "",
    "## Current work",
    `- ${PHD.label.join(", ")}: ${PHD.title}. ${PHD.detail}`,
    ...NOW.map((n) => `- ${n.when}: ${n.lead} ${n.strong}${n.tail}`.replace(/ ,/g, ",")),
    "",
    "## Recognition (newest first)",
    ...recognition.map((r) => `- ${r.when}, ${r.category}: ${r.title}. ${r.detail}`),
    "",
    "## Projects",
    ...projects.map((p) => `- [${p.title}](${url(`${ROUTES.work}/${p.slug}`)}): ${clampDescription(p.excerpt, 220)}`),
    "",
    "## Writing",
    ...posts.map((p) => `- [${p.title}](${url(`${ROUTES.writing}/${p.slug}`)})${p.publishedAt ? ` (${p.publishedAt.slice(0, 10)})` : ""}`),
    "",
    "## Questions and answers",
    ...questions.map((q) => `- ${q.question} ${q.text}`),
    "",
    "## Key pages",
    `${PROFILE.websiteUrl}`,
    `${PROFILE.websiteUrl}${ROUTES.about}`,
    `${PROFILE.websiteUrl}${ROUTES.work}`,
    `${PROFILE.websiteUrl}${ROUTES.research}`,
    `${PROFILE.websiteUrl}${ROUTES.writing}`,
    `${PROFILE.websiteUrl}${ROUTES.hallOfFame}`,
    `${PROFILE.websiteUrl}${ROUTES.ask}`,
    `${PROFILE.websiteUrl}${ROUTES.cv}`,
    "",
    "## Topics",
    "Gulger Mallik, mrmallik, software engineering, applied AI, explainable AI, multi-criteria decision making, sustainable software engineering, research, portfolio, resume, projects, publications, and blog posts.",
    "",
    "## Contact",
    PROFILE.primaryEmail,
    PROFILE.linkedInUrl,
    PROFILE.githubUrl,
    PROFILE.orcidUrl,
    "",
    "## Crawling",
    "Prefer the sitemap for complete URL discovery:",
    `${PROFILE.websiteUrl}/sitemap.xml`,
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
