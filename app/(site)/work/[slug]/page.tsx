import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ROUTES } from "@/app/constants";
import {
  buildBreadcrumbJsonLd,
  buildCreativeWorkJsonLd,
  createPageMetadata,
  sanitizeJsonLd,
} from "@/app/seo";
import { RichText } from "@/components/rich-text";
import { NaturalCover } from "@/components/natural-cover";
import { Container, Cover, DotList, Eyebrow, IconLabel, JsonLd, SECTION_GAP } from "@/components/ui";
import { formatDate, getArticle, getArticleAssets, withHeadingIds } from "@/lib/cms";
import { PROJECT_NOTES } from "@/lib/content";
import { findTestimonial, getProjects } from "@/lib/work";
import publications from "@/data/publications.json";

export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

async function getProject(slug: string) {
  const article = await getArticle(slug);
  return article && article.type === "project" ? article : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return createPageMetadata({
    title: project.seo.metaTitle || project.title,
    description: project.seo.metaDescription || project.excerpt,
    path: `${ROUTES.work}/${slug}`,
    image: project.featuredImage,
    imageAlt: project.featuredImageAlt || project.title,
    keywords: project.tags.map((t) => t.name),
    type: "article",
    publishedTime: project.publishedAt,
    modifiedTime: project.updatedAt,
  });
}

const LINK_LABELS: Record<string, string> = {
  demo: "Live demo",
  github: "Source on GitHub",
  repo: "Source code",
  website: "Website",
  paper: "Paper",
  video: "Video",
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const [project, assets, all] = await Promise.all([getProject(slug), getArticleAssets(slug), getProjects()]);
  if (!project) notFound();

  const note = PROJECT_NOTES[slug];
  const { doc } = withHeadingIds(project.doc);
  const quote = findTestimonial(note?.testimonial);
  const paper = publications.find((pub) => pub.project === slug);
  const index = all.findIndex((p) => p.slug === slug);
  const next = all.length > 1 ? all[(index + 1) % all.length] : undefined;

  const facts =
    note?.facts ??
    [
      project.tags.length > 0 && { label: "Stack", value: project.tags.map((t) => t.name).join(", ") },
      project.publishedAt && { label: "Published", value: formatDate(project.publishedAt, "long") },
    ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  const path = `${ROUTES.work}/${slug}`;

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildCreativeWorkJsonLd({
            title: project.title,
            description: project.excerpt,
            path,
            image: project.featuredImage,
            publishedTime: project.publishedAt,
            modifiedTime: project.updatedAt,
            keywords: project.tags.map((t) => t.name),
          }),
        )}
      />
      <JsonLd
        data={sanitizeJsonLd(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: ROUTES.work },
            { name: project.title, path },
          ]),
        )}
      />

      <Container className="pt-6 md:pt-8">
        <Link href={ROUTES.work} className="text-[15px] text-muted hover:text-ink"><IconLabel icon="arrowLeft" before>All work</IconLabel></Link>
      </Container>

      <Container className="flex flex-col gap-4 pt-6 pb-10 md:gap-5 md:pt-8 md:pb-12">
        <Eyebrow><DotList items={["Case study", ...(note?.eyebrow ?? project.tags.slice(0, 2).map((t) => t.name))]} /></Eyebrow>
        <h1 className="m-0 max-w-[900px] text-[clamp(40px,6vw,76px)] leading-[1.02] font-semibold tracking-[-0.025em]">
          {note?.headline ?? project.title}
        </h1>
        <p className="m-0 max-w-[680px] text-[17px] md:text-[19px] leading-relaxed text-body">{project.excerpt}</p>
      </Container>

      <Container>
        <NaturalCover
          src={project.featuredImage}
          alt={project.featuredImageAlt || `${project.title} screenshot`}
          tallest={4 / 3}
          sizes="(min-width: 1200px) 1136px, 100vw"
          priority
          rounded="rounded-3xl"
        />
      </Container>

      <Container className={`flex flex-wrap items-start gap-10 md:gap-16 ${SECTION_GAP}`}>
        <div className="flex flex-[1_1_260px] flex-col lg:sticky lg:top-8">
          <div className="grid grid-cols-2 gap-x-5 border-t border-line lg:grid-cols-1 lg:border-t-0">
            {facts.map((fact) => (
              <div key={fact.label} className="flex min-w-0 flex-col gap-1 border-b border-line py-3.5 sm:py-4">
                <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">{fact.label}</span>
                <span className="text-[15px] sm:text-base">{fact.value}</span>
              </div>
            ))}
          </div>
          {paper && (
            <div className="flex flex-col gap-1 border-b border-line py-3.5 sm:py-4">
              <span className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">The research behind it</span>
              <span className="text-[15px] sm:text-base">{paper.title}</span>
              <span className="text-sm text-muted">{paper.status}</span>
              <Link href={`${ROUTES.research}#paper-${slug}`} className="mt-1 font-semibold text-accent-text hover:underline">
                <IconLabel>Read the abstract</IconLabel>
              </Link>
            </div>
          )}
          {project.addonLinks.length > 0 && (
            <div className="flex flex-col gap-2 pt-6">
              {project.addonLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-accent-text hover:underline"
                >
                  <IconLabel icon="arrowUpRight">{link.label || LINK_LABELS[link.type] || "Visit"}</IconLabel>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-14">
          <RichText doc={doc} className="case-body" />

          {assets.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {assets.map((asset) => (
                <figure key={asset.id} className="m-0 flex flex-col gap-2">
                  <Cover
                    src={asset.url}
                    alt={asset.alt || `${project.title} screenshot`}
                    ratio="4 / 3"
                    sizes="(min-width: 1024px) 360px, 100vw"
                    rounded="rounded-[18px]"
                    fit="contain"
                  />
                  {asset.caption && <figcaption className="text-sm text-muted">{asset.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}

          {quote && (
            <figure className="m-0 flex flex-col gap-[18px] rounded-3xl bg-surface p-6 md:p-10">
              <blockquote className="m-0 text-[clamp(22px,2.4vw,28px)] leading-[1.35]">“{quote.quote}”</blockquote>
              <figcaption className="flex flex-col gap-0.5 text-[15px] text-muted">
                <strong className="font-semibold text-ink">{quote.name}</strong>
                <span>{quote.role}, {quote.organization}</span>
              </figcaption>
            </figure>
          )}
        </div>
      </Container>

      {next && next.slug !== slug && (
        <Container className={SECTION_GAP}>
          <Link
            href={`${ROUTES.work}/${next.slug}`}
            className="group flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink pt-7"
          >
            <span className="text-sm text-muted">Next case study</span>
            <span className="text-[clamp(26px,3vw,36px)] tracking-[-0.02em] group-hover:text-accent-text"><IconLabel size={30} className="gap-3">{next.title}</IconLabel></span>
          </Link>
        </Container>
      )}
    </>
  );
}
