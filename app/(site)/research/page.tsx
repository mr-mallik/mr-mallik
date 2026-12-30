import { PROFILE, ROUTES } from "@/app/constants";
import { buildScholarlyArticlesJsonLd, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { Icon } from "@/components/icons";
import { Container, DotList, HEADING_GAP, IconLabel, JsonLd, Kicker, PageIntro, SECTION_GAP, SectionTitle } from "@/components/ui";
import { EVENTS, PHD, RESEARCH_THEMES } from "@/lib/content";
import publications from "@/data/publications.json";

const DESCRIPTION =
  "Gulger Mallik’s PhD research on explainable hybrid AI and multi-criteria decision support, with publications and events.";

export const metadata = createPageMetadata({
  title: "Research",
  description: DESCRIPTION,
  path: ROUTES.research,
  keywords: ["Gulger Mallik PhD", "explainable AI research", "publications", "multi-criteria decision making"],
});

function statusStyle(status: string) {
  return /review|accepted|published/i.test(status) ? "bg-accent-tint text-accent-text" : "bg-surface text-body";
}

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={sanitizeJsonLd(buildScholarlyArticlesJsonLd(publications, ROUTES.research))} />
      <PageIntro
        eyebrow="Research"
        title="If AI helps you decide, it should be able to explain itself."
        lede="Someone has to stand behind every decision, and “the model said so” isn’t much of a defence. I research how knowledge representation, neuro-symbolic AI and decision-making methods can work together to give people reasons they can check."
      />

      <Container>
        <div className="flex flex-col gap-4 rounded-[28px] bg-navy p-6 text-white md:p-12">
          <DotList items={PHD.label} className="text-xs font-semibold tracking-[0.14em] text-on-dark uppercase" />
          <h2 className="m-0 max-w-[880px] text-[clamp(28px,3.4vw,38px)] leading-[1.15] font-semibold tracking-[-0.02em]">{PHD.title}</h2>
          <p className="m-0 max-w-[720px] text-base leading-relaxed text-line-strong">{PHD.detail}</p>
        </div>
      </Container>

      <Container className={SECTION_GAP}>
        <SectionTitle className={HEADING_GAP}>What I keep coming back to</SectionTitle>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
          {RESEARCH_THEMES.map((theme) => (
            <div key={theme.title} className="flex flex-col gap-2.5 rounded-[20px] bg-surface p-6 md:p-8">
              <h3 className="m-0 text-xl font-semibold">{theme.title}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-body">{theme.body}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className={SECTION_GAP}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="publications" className="scroll-mt-8">Publications</SectionTitle>
          <a href={PROFILE.orcidUrl} target="_blank" rel="noreferrer" className="text-[15px] font-semibold text-accent-text hover:underline">
            <IconLabel icon="arrowUpRight">ORCID profile</IconLabel>
          </a>
        </div>
        <ol className="m-0 mt-4 list-none border-t border-line p-0">
          {publications.map((pub) => (
            <li key={pub.title} className="flex flex-wrap gap-x-8 gap-y-4 border-b border-line py-7">
              <span className="flex-[0_0_140px]">
                <span className={`inline-block rounded-full px-3 py-1.5 text-[13px] font-semibold ${statusStyle(pub.status)}`}>
                  {pub.status === "Manuscript in preparation" ? "In preparation" : pub.status}
                </span>
              </span>
              <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-2">
                <h3 className="m-0 text-[clamp(20px,2vw,24px)] leading-[1.3] font-semibold">
                  {pub.doi ? (
                    <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer" className="hover:text-accent-text">
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>
                <DotList items={pub.domains} className="text-sm text-muted" />
                <details className="group mt-2">
                  <summary className="cursor-pointer list-none text-[15px] font-semibold text-accent-text marker:hidden hover:underline [&::-webkit-details-marker]:hidden">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="group-open:hidden">Abstract</span>
                      <span className="hidden group-open:inline">Hide abstract</span>
                      <Icon name="chevronDown" size={16} className="transition-transform group-open:rotate-180" />
                    </span>
                  </summary>
                  <p className="m-0 mt-3 max-w-[760px] text-base leading-[1.7] text-body">{pub.abstract}</p>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <Container className={SECTION_GAP}>
        <SectionTitle className={HEADING_GAP}>Events &amp; talks</SectionTitle>
        {EVENTS.map((event) => (
          <a
            key={event.title}
            href={event.href}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-wrap items-center gap-6 rounded-3xl border border-line p-5 reveal transition-[border-color,translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_16px_40px_-20px_rgba(12,22,51,0.35)] md:gap-8 md:p-6"
          >
            <div
              aria-hidden="true"
              className="relative flex aspect-video min-w-0 flex-[1_1_360px] items-end overflow-hidden rounded-2xl bg-navy p-6"
            >
              {/* Data in, model, decision: echoing the event's own identity. */}
              <svg viewBox="0 0 360 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
                {[30, 60, 90, 120, 150].map((y, i) => (
                  <path key={y} d={`M0 ${y} C 110 ${y}, 140 100, 200 100`} fill="none" stroke="#afc0ff" strokeOpacity={0.25 + i * 0.1} strokeWidth="1.5" />
                ))}
                <circle cx="210" cy="100" r="16" fill="#2348d8" />
                <path d="M226 100 H 340" stroke="#afc0ff" strokeWidth="2.5" />
                <circle cx="340" cy="100" r="6" fill="#afc0ff" />
              </svg>
              <DotList items={["data", "model", "decision"]} className="relative font-mono text-sm text-on-dark" />
            </div>
            <div className="flex flex-[1_1_420px] flex-col gap-3">
              <Kicker><DotList items={event.label} /></Kicker>
              <h3 className="m-0 text-[clamp(28px,3vw,34px)] font-semibold tracking-[-0.02em]">{event.title}</h3>
              <p className="m-0 text-base leading-relaxed text-body">{event.body}</p>
              <span className="font-semibold text-accent-text group-hover:underline"><IconLabel icon="arrowUpRight">{event.linkLabel}</IconLabel></span>
            </div>
          </a>
        ))}
      </Container>
    </>
  );
}
