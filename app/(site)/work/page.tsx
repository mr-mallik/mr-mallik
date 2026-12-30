import Link from "next/link";

import { ROUTES } from "@/app/constants";
import { buildCollectionPageJsonLd, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { Container, Cover, DotList, FilterChip, IconLabel, JsonLd, Kicker, PageIntro, SECTION_GAP } from "@/components/ui";
import { WORK_FILTERS, type WorkGroup } from "@/lib/content";
import { getProjects } from "@/lib/work";

export const revalidate = 600;

const DESCRIPTION =
  "Projects by Gulger Mallik, from university research and client systems to the software that runs his own company.";

export const metadata = createPageMetadata({
  title: "Work",
  description: DESCRIPTION,
  path: ROUTES.work,
  keywords: ["Gulger Mallik projects", "case studies", "applied AI projects"],
});

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const { filter } = await searchParams;
  const projects = await getProjects();
  const active = WORK_FILTERS.find((f) => f.id === filter)?.id as WorkGroup | undefined;
  const shown = active ? projects.filter((p) => p.note.groups.includes(active)) : projects;
  // The first project is the featured one, or else the newest.
  const [top, ...others] = shown;
  const lead = active ? undefined : top;
  const grid = active ? shown : others;

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildCollectionPageJsonLd({
            title: "Work",
            description: DESCRIPTION,
            path: ROUTES.work,
            items: projects.map((p) => ({
              name: p.title,
              path: `${ROUTES.work}/${p.slug}`,
              description: p.excerpt,
              image: p.featuredImage,
            })),
          }),
        )}
      />
      <PageIntro
        eyebrow="Work"
        title="Things I’ve built, and what changed because of them."
        lede="Some of these began as university research and some came from clients. Others I built because I needed them myself. Open any of them to see what the problem was and how I went about it."
      />

      <Container className="flex flex-wrap gap-2.5 pb-8 md:pb-10">
        <FilterChip href={ROUTES.work} active={!active}>
          All <span className="ml-1 opacity-60">{projects.length}</span>
        </FilterChip>
        {WORK_FILTERS.map((f) => (
          <FilterChip key={f.id} href={`${ROUTES.work}?filter=${f.id}`} active={active === f.id}>
            {f.label}
          </FilterChip>
        ))}
      </Container>

      {lead && (
        <Container>
          <Link
            href={`${ROUTES.work}/${lead.slug}`}
            className="group flex flex-wrap items-center gap-6 rounded-[28px] bg-surface p-5 md:gap-10 md:p-6 reveal transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(12,22,51,0.35)]"
          >
            <Cover
              src={lead.featuredImage}
              alt={lead.featuredImageAlt || `${lead.title} screenshot`}
              sizes="(min-width: 1024px) 620px, 100vw"
              priority
              rounded="rounded-[18px]"
              className="min-w-0 flex-[1_1_480px]"
            />
            <div className="flex flex-[1_1_360px] flex-col gap-4 p-2">
              <Kicker><DotList items={[lead.featured ? "Featured" : "Latest", ...lead.note.eyebrow]} /></Kicker>
              <h2 className="m-0 text-[clamp(32px,4vw,42px)] leading-[1.05] font-semibold tracking-[-0.02em]">{lead.title}</h2>
              <p className="m-0 text-[17px] leading-relaxed text-body">{lead.excerpt}</p>
              {lead.note.outcome && <p className="m-0 text-2xl text-accent md:text-[28px]">{lead.note.outcome}</p>}
              <span className="font-semibold text-accent-text group-hover:underline"><IconLabel>Read the case study</IconLabel></span>
            </div>
          </Link>
        </Container>
      )}

      <Container className={`grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-14 ${lead ? SECTION_GAP : ""}`}>
        {grid.map((project, index) => (
          <Link key={project.slug} href={`${ROUTES.work}/${project.slug}`} className="group flex flex-col gap-3.5 reveal">
            <Cover
              src={project.featuredImage}
              alt={project.featuredImageAlt || `${project.title} screenshot`}
              ratio="4 / 3"
              sizes="(min-width: 1024px) 360px, (min-width: 700px) 50vw, 100vw"
              priority={!lead && index < 2}
              rounded="rounded-[18px]"
            />
            <div className="flex items-center justify-between gap-3">
              <Kicker><DotList items={project.note.eyebrow} /></Kicker>
              {project.note.status && <span className="shrink-0 text-[13px] text-muted">{project.note.status}</span>}
            </div>
            <h3 className="m-0 text-[22px] font-semibold md:text-[26px] tracking-[-0.01em] group-hover:text-accent-text">{project.title}</h3>
            <p className="m-0 text-[15px] leading-relaxed text-body">{project.excerpt}</p>
          </Link>
        ))}
        {shown.length === 0 && <p className="text-body">No projects in this group yet.</p>}
      </Container>
    </>
  );
}
