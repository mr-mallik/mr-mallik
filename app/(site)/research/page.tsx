import Link from "next/link";
import type { ReactNode } from "react";

import { PROFILE, ROUTES } from "@/app/constants";
import { buildScholarlyArticlesJsonLd, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { Icon } from "@/components/icons";
import { Container, DotList, IconLabel, JsonLd, PageIntro } from "@/components/ui";
import { PHD, RESEARCH_THEMES } from "@/lib/content";
import publications from "@/data/publications.json";

const DESCRIPTION =
  "Gulger Mallik’s PhD research on explainable hybrid AI and multi-criteria decision support, with publications.";

export const metadata = createPageMetadata({
  title: "Research",
  description: DESCRIPTION,
  path: ROUTES.research,
  keywords: ["Gulger Mallik PhD", "explainable AI research", "publications", "multi-criteria decision making"],
});

function statusStyle(status: string) {
  return /review|accepted|published/i.test(status) ? "bg-accent-tint text-accent-text" : "bg-surface text-body";
}

/** A ruled section with its heading in the left margin. On wide screens the heading stays in view while the content scrolls. */
function MarginSection({ id, title, aside, children }: { id?: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <Container className="pb-16 last:pb-0 md:pb-24">
      <section id={id} className="grid scroll-mt-8 gap-7 border-t border-line-strong pt-7 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-[72px] lg:pt-10">
        <div className="flex flex-col items-start gap-2 lg:sticky lg:top-8 lg:self-start">
          <h2 className="m-0 text-[clamp(26px,2.4vw,30px)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">{title}</h2>
          {aside}
        </div>
        <div className="min-w-0">{children}</div>
      </section>
    </Container>
  );
}

export default function ResearchPage() {
  const [degree, ...degreeDetails] = PHD.label;

  return (
    <>
      <JsonLd data={sanitizeJsonLd(buildScholarlyArticlesJsonLd(publications, ROUTES.research))} />
      <PageIntro
        eyebrow="Research"
        title="If AI helps you decide, it should be able to explain itself."
        lede="Someone has to stand behind every decision, and “the model said so” isn’t much of a defence. I research how knowledge representation, neuro-symbolic AI and decision-making methods can work together to give people reasons they can check."
      />

      <MarginSection title={degree}>
        <DotList items={degreeDetails} className="text-[15px] text-muted" />
        <h3 className="m-0 mt-3 text-[clamp(26px,3.2vw,40px)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance">{PHD.title}</h3>
        <p className="m-0 mt-4 max-w-[720px] text-base leading-relaxed text-body md:text-[17px]">{PHD.detail}</p>
      </MarginSection>

      <MarginSection title="What I keep coming back to">
        <ul className="m-0 grid list-none gap-x-12 gap-y-8 p-0 sm:grid-cols-2">
          {RESEARCH_THEMES.map((theme) => (
            <li key={theme.title}>
              <h3 className="m-0 text-xl font-semibold md:text-[22px]">{theme.title}</h3>
              <p className="m-0 mt-2 text-base leading-relaxed text-body">{theme.body}</p>
            </li>
          ))}
        </ul>
      </MarginSection>

      <MarginSection
        id="publications"
        title="Publications"
        aside={
          <a href={PROFILE.orcidUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-base font-semibold text-accent-text hover:underline">
            <IconLabel icon="arrowUpRight">ORCID profile</IconLabel>
          </a>
        }
      >
        <ol className="m-0 grid list-none gap-10 p-0">
          {publications.map((pub) => (
            <li key={pub.title} id={pub.project ? `paper-${pub.project}` : undefined} className="scroll-mt-8">
              <span className={`inline-block rounded-full px-3 py-1.5 text-[13px] font-semibold ${statusStyle(pub.status)}`}>
                {pub.status === "Manuscript in preparation" ? "In preparation" : pub.status}
              </span>
              <h3 className="m-0 mt-3 text-[clamp(20px,2.1vw,26px)] leading-[1.3] font-semibold">
                {pub.doi ? (
                  <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer" className="hover:text-accent-text">
                    {pub.title}
                  </a>
                ) : (
                  pub.title
                )}
              </h3>
              <DotList items={pub.domains} className="mt-2 text-[15px] text-muted" />
              {pub.project && (
                <Link href={`${ROUTES.work}/${pub.project}`} className="mt-1 flex min-h-11 w-fit items-center text-base font-semibold text-accent-text hover:underline">
                  <IconLabel>See the project behind this paper</IconLabel>
                </Link>
              )}
              <details className="group">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-base font-semibold text-accent-text hover:underline [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Abstract</span>
                  <span className="hidden group-open:inline">Hide abstract</span>
                  <Icon name="chevronDown" size={16} className="transition-transform group-open:rotate-180" />
                </summary>
                <p className="m-0 mt-2 max-w-[760px] text-base leading-[1.7] text-body">{pub.abstract}</p>
              </details>
            </li>
          ))}
        </ol>
      </MarginSection>
    </>
  );
}
