import Image from "next/image";
import Link from "next/link";

import { PROFILE, ROUTES, SITE } from "@/app/constants";
import { buildWebPageJsonLd, sanitizeJsonLd, SITE_DESCRIPTION } from "@/app/seo";
import { Icon } from "@/components/icons";
import { Lanyard } from "@/components/lanyard";
import { Container, Cover, DotList, HEADING_GAP, IconLabel, JsonLd, Kicker, SECTION_GAP, SectionTitle } from "@/components/ui";
import { NOW, RECOGNITION, ROLES } from "@/lib/content";
import { findTestimonial, getProjects } from "@/lib/work";

export const revalidate = 600;

/** How many Hall of Fame entries the home page shows. */
const LATEST_RECOGNITION = 5;

export default async function HomePage() {
  const projects = await getProjects();
  const featured = projects.find((p) => p.note.featured) ?? projects[0];
  const others = projects.filter((p) => p !== featured).slice(0, 3);
  const lead = findTestimonial("George Baryannis");
  const supporting = ["Paul Grech", "Kristian"].map(findTestimonial).filter(Boolean);

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildWebPageJsonLd({ title: SITE.ownerName, description: SITE_DESCRIPTION, path: "/", type: "ProfilePage" }),
        )}
      />

      {/* Hero: copy and both buttons sit above the fold at every size. */}
      <Container className="grid items-start gap-12 pt-8 pb-16 md:pt-12 md:pb-24 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-6 stagger">
          <DotList
            items={["PhD researcher", "Founder", "Engineer"]}
            className="text-xs font-semibold tracking-[0.14em] text-muted uppercase md:text-[13px] md:tracking-[0.16em]"
          />
          <h1 className="m-0 text-[clamp(40px,5.4vw,76px)] leading-[1.04] font-semibold tracking-[-0.025em]">
            I build AI people can trust with <em className="highlight text-accent not-italic">real decisions</em>.
          </h1>
          <p className="m-0 max-w-[600px] text-[17px] leading-relaxed text-body md:text-[19px]">
            I’m a PhD researcher in explainable AI at the University of Huddersfield and co-founder of Cosmokode. I turn
            messy data into decisions organisations can defend, in housing, energy and supply chains.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="rounded-full bg-navy px-5 py-3.5 text-[15px] font-medium text-white transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97] md:px-6 md:py-4"
            >
              See selected work
            </Link>
            <Link
              href={ROUTES.contact}
              className="rounded-full border border-line-strong px-5 py-3.5 text-[15px] font-medium transition-colors hover:border-ink md:px-6 md:py-4"
            >
              Work with me
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <Lanyard>
            <div className="flex w-full flex-col gap-4 rounded-[22px] bg-white px-4 pt-4 pb-5 shadow-[0_24px_50px_rgba(14,17,22,0.14)]">
              <div aria-hidden="true" className="h-2 w-14 self-center rounded-full bg-line" />
              <Image
                src={PROFILE.headshot}
                alt={`${SITE.ownerName}, headshot`}
                width={536}
                height={536}
                priority
                sizes="268px"
                draggable={false}
                className="aspect-square w-full object-cover object-[50%_25%] mix-blend-multiply"
              />
              <div className="flex flex-col gap-1 px-1">
                <Kicker>Currently</Kicker>
                <span className="text-2xl font-medium tracking-[-0.01em]">{SITE.ownerName}</span>
                <span className="text-[15px] font-semibold">PhD researcher, University of Huddersfield</span>
                <span className="text-sm text-muted">Co-founder of Cosmokode</span>
              </div>
              <div aria-hidden="true" className="h-1.5 rounded-full bg-accent" />
            </div>
          </Lanyard>
        </div>
      </Container>

      {/* Now strip */}
      <section aria-label="What I’m doing now" className="border-y border-line bg-surface">
        <Container className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 py-6 md:py-8">
          {NOW.map((item, index) => (
            <div key={`${item.when}-${index}`} className="flex flex-col gap-1.5">
              <Kicker className="tracking-[0.14em]">{index === 0 ? <DotList items={["Now", item.when]} /> : item.when}</Kicker>
              <span className="text-base leading-[1.45]">
                {item.lead && `${item.lead} `}
                <strong className="font-semibold">{item.strong}</strong>
                {item.tail}
              </span>
            </div>
          ))}
        </Container>
      </section>

      {/* Three hats */}
      <Container className={SECTION_GAP}>
        <SectionTitle className={`max-w-[760px] leading-tight ${HEADING_GAP}`}>
          Three hats, one question: how do we make better decisions with data?
        </SectionTitle>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 md:gap-6">
          {ROLES.map((role, index) => (
            <article key={role.title} className="flex flex-col gap-3 rounded-[20px] bg-surface p-6 md:p-8 reveal">
              <span className="text-4xl text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="m-0 text-[22px] font-semibold">{role.title}</h3>
              <p className="m-0 text-base leading-relaxed text-body">{role.body}</p>
              <Link
                href={role.link.href}
                {...(role.link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="mt-auto pt-2 text-[15px] font-semibold text-accent-text hover:underline"
              >
                <IconLabel icon={role.link.href.startsWith("http") ? "arrowUpRight" : "arrowRight"}>{role.link.label}</IconLabel>
              </Link>
            </article>
          ))}
        </div>
      </Container>

      {/* Selected work (CMS One) */}
      <Container className={SECTION_GAP}>
        <section id="work" aria-labelledby="work-title" className="scroll-mt-6">
          <div className={`flex flex-wrap items-end justify-between gap-4 ${HEADING_GAP}`}>
            <SectionTitle id="work-title">Selected work</SectionTitle>
            <Link href={ROUTES.work} className="text-[15px] font-semibold hover:text-accent-text">
              <IconLabel>All projects</IconLabel>
            </Link>
          </div>

          {featured ? (
            <div className="flex flex-col gap-5 md:gap-6">
              <Link
                href={`${ROUTES.work}/${featured.slug}`}
                className="group flex flex-wrap items-center gap-6 rounded-3xl bg-navy p-5 text-white md:gap-8 md:p-6 reveal transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(12,22,51,0.35)]"
              >
                <Cover
                  src={featured.featuredImage}
                  alt={featured.featuredImageAlt || `${featured.title} screenshot`}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  tone="dark"
                  rounded="rounded-[14px]"
                  className="min-w-0 flex-[1_1_420px]"
                />
                <div className="flex flex-[1_1_380px] flex-col gap-3 p-1 md:p-2">
                  <DotList items={featured.note.eyebrow} className="text-xs font-semibold tracking-[0.14em] text-on-dark uppercase" />
                  <h3 className="m-0 text-[clamp(26px,3vw,34px)] leading-[1.1] font-semibold group-hover:underline group-hover:decoration-on-dark/50 group-hover:underline-offset-8">
                    {featured.note.cardTitle ?? featured.title}
                  </h3>
                  <p className="m-0 text-base leading-relaxed text-line-strong">{featured.excerpt}</p>
                </div>
              </Link>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 md:gap-6">
                {others.map((project) => (
                  <Link
                    key={project.slug}
                    href={`${ROUTES.work}/${project.slug}`}
                    className="group flex flex-col gap-3 rounded-3xl bg-surface p-5 md:p-6 reveal transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(12,22,51,0.35)]"
                  >
                    <Cover
                      src={project.featuredImage}
                      alt={project.featuredImageAlt || `${project.title} screenshot`}
                      sizes="(min-width: 1024px) 340px, 100vw"
                      rounded="rounded-[14px]"
                    />
                    <Kicker className="tracking-[0.14em]"><DotList items={project.note.eyebrow} /></Kicker>
                    <h3 className="m-0 text-[21px] font-semibold group-hover:text-accent-text">
                      {project.note.cardTitle ?? project.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-body">Projects are loading from CMS One. Please check back shortly.</p>
          )}
        </section>
      </Container>

      {/* Kind words */}
      <Container className={SECTION_GAP}>
        {lead && (
          <figure className="m-0 flex flex-wrap gap-4 border-t-2 border-ink pt-8 md:gap-10 md:pt-12">
            <span aria-hidden="true" className="text-[80px] leading-[0.7] text-accent md:text-[120px]">“</span>
            <div className="flex flex-[1_1_600px] flex-col gap-6">
              <blockquote className="m-0 text-[clamp(22px,3vw,36px)] leading-[1.3] tracking-[-0.01em]">{lead.quote}</blockquote>
              <figcaption className="flex flex-col gap-0.5 text-[15px] text-muted">
                <strong className="font-semibold text-ink">{lead.name}</strong>
                <span>{lead.role}, {lead.organization}</span>
              </figcaption>
            </div>
          </figure>
        )}
        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 md:mt-12 md:gap-6">
          {supporting.map((t) =>
            t ? (
              <figure key={t.name} className="m-0 flex flex-col gap-5 rounded-[20px] bg-surface p-6 md:p-8">
                <blockquote className="m-0 text-[19px] leading-[1.4] md:text-[21px]">“{t.quote}”</blockquote>
                <figcaption className="mt-auto flex flex-col gap-0.5 text-[15px] text-muted">
                  <strong className="font-semibold text-ink">{t.name}</strong>
                  <span>{t.role}, {t.organization}</span>
                </figcaption>
              </figure>
            ) : null,
          )}
        </div>
        <Link href={`${ROUTES.about}#recommendations`} className="mt-6 inline-block text-[15px] font-semibold text-accent-text hover:underline md:mt-8">
          <IconLabel>Read all recommendations</IconLabel>
        </Link>
      </Container>

      {/* Latest from the Hall of Fame */}
      <Container className={`flex flex-wrap gap-8 md:gap-14 ${SECTION_GAP}`}>
        <div className="flex flex-[1_1_300px] flex-col items-start gap-3">
          <SectionTitle>Hall of Fame</SectionTitle>
          <p className="m-0 text-base leading-relaxed text-muted">My latest awards, roles and committees.</p>
          <Link href={ROUTES.hallOfFame} className="mt-2 text-[15px] font-semibold text-accent-text hover:underline">
            <IconLabel>See the full Hall of Fame</IconLabel>
          </Link>
        </div>
        <ol className="m-0 flex flex-[999_1_560px] list-none flex-col border-t border-line p-0">
          {RECOGNITION.slice(0, LATEST_RECOGNITION).map((item) => (
            <li key={item.title} className="flex items-start gap-4 border-b border-line py-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                <Icon name={item.icon} size={20} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <strong className="text-[17px] font-semibold">{item.title}</strong>
                <span className="text-[15px] leading-normal text-body">{item.detail}</span>
              </span>
              <span className="shrink-0 pt-0.5 text-sm text-muted">{item.when}</span>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
