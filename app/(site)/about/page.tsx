import Image from "next/image";

import { PROFILE, ROUTES, SITE } from "@/app/constants";
import { buildWebPageJsonLd, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { Icon } from "@/components/icons";
import { Container, DotList, HEADING_GAP, JsonLd, SECTION_GAP, SectionTitle } from "@/components/ui";
import { BEYOND, FACTS, PATH } from "@/lib/content";
import { TESTIMONIALS } from "@/lib/work";

const DESCRIPTION =
  "How Gulger Mallik went from writing software in Goa to a PhD in explainable AI at Huddersfield, with his education, roles and recommendations.";

export const metadata = createPageMetadata({
  title: "About",
  description: DESCRIPTION,
  path: ROUTES.about,
  image: PROFILE.sketch,
  keywords: ["about Gulger Mallik", "Gulger Mallik CV", "Gulger Mallik Goa", "Gulger Mallik Huddersfield"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildWebPageJsonLd({ title: `About ${SITE.ownerName}`, description: DESCRIPTION, path: ROUTES.about, image: PROFILE.sketch, type: "ProfilePage" }),
        )}
      />

      <Container className="flex flex-wrap items-center gap-10 pt-8 md:gap-16 md:pt-12">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[22px]">
          <p className="m-0 text-[13px] font-semibold tracking-[0.16em] text-accent-text uppercase">About</p>
          <h1 className="m-0 text-[clamp(40px,6vw,76px)] leading-[1.02] font-semibold tracking-[-0.025em]">
            I came to Huddersfield for a Master’s and stayed for the research.
          </h1>
          <p className="m-0 text-[17px] leading-[1.65] md:text-[19px] text-body">
            I’m from Goa. I studied computer applications at St. Xavier’s, then spent three years as a software engineer,
            building web and mobile apps for businesses. In September 2022 I packed a couple of suitcases and moved to the UK
            for an MSc in Computing.
          </p>
          <p className="m-0 text-[17px] leading-[1.65] md:text-[19px] text-body">
            On a placement during that MSc I helped build ATMAS, a system the research group still uses every day, and I found I
            liked working somewhere between research and industry. I’m still there. I’m doing a PhD in explainable AI, I work
            with housing providers on real decisions, and I run Cosmokode, the studio I co-founded.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={ROUTES.cv}
              className="inline-flex items-center gap-2.5 rounded-full bg-navy px-6 py-[15px] text-[15px] font-medium text-white transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97]"
            >
              <Icon name="download" size={18} />
              Download CV (PDF)
            </a>
            <a
              href={ROUTES.contactCard}
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-[15px] text-[15px] font-medium transition-colors hover:border-ink"
            >
              <Icon name="card" size={18} />
              Save contact card
            </a>
          </div>
        </div>
        <div className="flex flex-[1_1_340px] justify-center">
          <Image
            src={PROFILE.sketch}
            alt={`Illustrated portrait of ${SITE.ownerName}`}
            width={760}
            height={760}
            priority
            sizes="(min-width: 640px) 380px, 90vw"
            className="h-auto w-[300px] max-w-full md:w-[360px]"
          />
        </div>
      </Container>

      {/* Quick facts */}
      <Container className={SECTION_GAP}>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 border-t-2 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] md:gap-x-10 md:gap-y-12 border-ink">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-2 pt-8">
              <span className="text-[clamp(64px,8vw,120px)] leading-[0.9] font-semibold tracking-[-0.04em] text-accent">{fact.value}</span>
              <span className="mt-3 text-lg font-semibold">{fact.label}</span>
              <span className="text-sm leading-normal text-muted">{fact.detail}</span>
            </div>
          ))}
        </div>
      </Container>

      {/* Path */}
      <Container className={`flex flex-wrap gap-6 md:gap-14 ${SECTION_GAP}`}>
        <div className="flex-[1_1_280px]">
          <SectionTitle className="mb-3">How I got here</SectionTitle>
          <p className="m-0 text-base leading-relaxed text-muted">My degrees and jobs, newest first.</p>
        </div>
        <ol className="m-0 flex-[999_1_560px] list-none border-t border-line p-0">
          {PATH.map((group) => (
            <li key={group.year} className="grid gap-4 border-b border-line py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-8">
              <span className="text-xl font-semibold tracking-[-0.01em] sm:pt-px">{group.year}</span>
              <ul className="m-0 flex list-none flex-col gap-5 p-0">
                {group.steps.map((step) => (
                  <li key={`${step.when}-${step.title}`} className="flex items-start gap-3.5">
                    <Icon name={step.icon} className="mt-0.5 shrink-0 text-accent" />
                    <span className="flex min-w-0 flex-col gap-1">
                      <strong className="text-[17px] font-semibold">{step.title}</strong>
                      <DotList items={[step.when, step.where]} className="text-[15px] text-muted" />
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>

      {/* Beyond the work */}
      <Container className={`flex flex-wrap gap-6 md:gap-14 ${SECTION_GAP}`}>
        <div className="flex-[1_1_280px]">
          <SectionTitle className="mb-3">Away from the desk</SectionTitle>
          <p className="m-0 text-base leading-relaxed text-muted">What I do around the research and the building.</p>
        </div>
        <div className="grid flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          {BEYOND.map((item) => (
            <div key={item.title} className="flex flex-col gap-2 rounded-[20px] border border-line p-6 md:p-8">
              <span className="flex size-12 items-center justify-center rounded-[14px] bg-accent-tint text-accent">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="m-0 mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-body">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Recommendations */}
      <Container className={SECTION_GAP}>
        <SectionTitle id="recommendations" className={`scroll-mt-8 ${HEADING_GAP}`}>What it’s like to work with me</SectionTitle>
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="m-0 mb-6 flex break-inside-avoid flex-col gap-4 rounded-[20px] bg-surface p-6 md:p-8">
              <blockquote className="m-0 text-[18px] leading-normal">“{t.quote}”</blockquote>
              <figcaption className="flex flex-col gap-0.5 text-sm text-muted">
                {t.linkedin ? (
                  <a href={t.linkedin} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-accent-text">
                    {t.name}
                  </a>
                ) : (
                  <strong className="font-semibold text-ink">{t.name}</strong>
                )}
                <span>{t.role}, {t.organization}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </>
  );
}
