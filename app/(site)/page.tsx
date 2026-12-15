import Image from "next/image";
import Link from "next/link";

import { PROFILE, ROUTES, SITE } from "@/app/constants";
import { buildWebPageJsonLd, sanitizeJsonLd, SITE_DESCRIPTION } from "@/app/seo";
import { Container, Cover, IconLabel, JsonLd, Kicker } from "@/components/ui";
import { NOW, RECOGNITION, ROLES } from "@/lib/content";
import { findTestimonial, getProjects } from "@/lib/work";

export const revalidate = 600;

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

      {/* Hero */}
      <Container className="flex flex-wrap items-center gap-10 pt-6 pb-14 sm:gap-14 sm:pt-12 sm:pb-18">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6 sm:gap-7">
          <p className="m-0 text-[13px] font-semibold tracking-[0.16em] text-muted uppercase">
            PhD researcher · Founder · Engineer
          </p>
          <h1 className="m-0 text-[clamp(40px,6vw,84px)] leading-[1.02] font-semibold tracking-[-0.025em]">
            I build AI people can trust with <em className="text-accent not-italic">real decisions</em>.
          </h1>
          <p className="m-0 max-w-[580px] text-[17px] sm:text-[19px] leading-relaxed text-body">
            I’m a PhD researcher in explainable AI at the University of Huddersfield and co-founder of Cosmokode. I turn
            messy data into decisions organisations can defend, in housing, energy and supply chains.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <Link href="#work" className="rounded-full bg-navy px-5 py-3.5 sm:px-[26px] sm:py-4 text-[15px] font-medium text-white transition-opacity hover:opacity-90">
              See selected work
            </Link>
            <Link href={ROUTES.contact} className="rounded-full border border-line-strong px-5 py-3.5 sm:px-[26px] sm:py-4 text-[15px] font-medium transition-colors hover:border-ink">
              Work with me
            </Link>
          </div>
        </div>

        <div className="flex flex-[1_1_360px] justify-center">
          <div className="lanyard flex w-[300px] max-w-full sm:w-[340px] flex-col items-center">
            <div aria-hidden="true" className="h-16 w-7 sm:h-[120px] border-x-2 border-dashed border-accent bg-navy" />
            <div aria-hidden="true" className="relative z-10 -mt-1 -mb-2.5 h-7 w-10 rounded-[8px_8px_14px_14px] border-4 border-[#98a0ac]" />
            <div className="flex w-full flex-col gap-4 rounded-[22px] bg-white px-[18px] pt-[18px] pb-6 shadow-[0_24px_50px_rgba(14,17,22,0.14)]">
              <div aria-hidden="true" className="h-2 w-14 self-center rounded-full bg-line" />
              <Image
                src={PROFILE.headshot}
                alt={`${SITE.ownerName}, headshot`}
                width={608}
                height={608}
                priority
                sizes="(min-width: 640px) 304px, 80vw"
                className="aspect-square w-full object-cover object-[50%_25%] mix-blend-multiply"
              />
              <div className="flex flex-col gap-1 px-1">
                <Kicker>Currently</Kicker>
                <span className="text-[26px] font-medium tracking-[-0.01em]">{SITE.ownerName}</span>
                <span className="text-[15px] font-semibold">PhD · Univ. of Huddersfield</span>
                <span className="text-sm text-muted">Explainable hybrid AI · Co-founder, Cosmokode</span>
              </div>
              <div aria-hidden="true" className="h-1.5 rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </Container>

      {/* Now strip */}
      <section aria-label="What I’m doing now" className="border-y border-line bg-surface">
        <Container className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-7 py-7">
          {NOW.map((item, index) => (
            <div key={`${item.when}-${index}`} className="flex flex-col gap-1.5">
              <Kicker className="tracking-[0.14em]">{index === 0 ? `Now · ${item.when}` : item.when}</Kicker>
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
      <Container className="pt-16 pb-6 sm:pt-28 sm:pb-12">
        <h2 className="m-0 mb-8 max-w-[760px] sm:mb-12 text-[clamp(32px,4vw,52px)] leading-tight font-semibold tracking-[-0.02em]">
          Three hats, one question: how do we make better decisions with data?
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
          {ROLES.map((role, index) => (
            <article key={role.title} className="flex flex-col gap-3.5 rounded-[20px] bg-surface p-6 sm:p-9">
              <span className="text-[36px] text-accent sm:text-[44px]">{String(index + 1).padStart(2, "0")}</span>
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
      <Container className="scroll-mt-6 py-12 sm:py-18">
        <section id="work" aria-labelledby="work-title" className="scroll-mt-6">
          <div className="mb-8 flex flex-wrap items-end sm:mb-10 justify-between gap-4">
            <h2 id="work-title" className="m-0 text-[clamp(32px,4vw,52px)] font-semibold tracking-[-0.02em]">Selected work</h2>
            <Link href={ROUTES.work} className="text-[15px] font-semibold hover:text-accent-text"><IconLabel>All projects</IconLabel></Link>
          </div>

          {featured ? (
            <div className="flex flex-col gap-5">
              <Link
                href={`${ROUTES.work}/${featured.slug}`}
                className="group flex flex-wrap items-center gap-6 rounded-3xl bg-navy sm:gap-8 p-5 text-white sm:p-7"
              >
                <Cover
                  src={featured.featuredImage}
                  alt={featured.featuredImageAlt || `${featured.title} screenshot`}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  tone="dark"
                  rounded="rounded-[14px]"
                  className="min-w-0 flex-[1_1_420px]"
                />
                <div className="flex flex-[1_1_380px] flex-col gap-3.5 p-2">
                  <span className="text-xs font-semibold tracking-[0.14em] text-on-dark uppercase">{featured.note.eyebrow}</span>
                  <h3 className="m-0 text-[clamp(28px,3vw,34px)] leading-[1.1] font-semibold group-hover:underline group-hover:decoration-on-dark/50 group-hover:underline-offset-8">
                    {featured.note.cardTitle ?? featured.title}
                  </h3>
                  <p className="m-0 text-base leading-relaxed text-line-strong">{featured.excerpt}</p>
                </div>
              </Link>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
                {others.map((project) => (
                  <Link
                    key={project.slug}
                    href={`${ROUTES.work}/${project.slug}`}
                    className="group flex flex-col gap-3 rounded-3xl bg-surface p-5 sm:p-7"
                  >
                    <Cover
                      src={project.featuredImage}
                      alt={project.featuredImageAlt || `${project.title} screenshot`}
                      sizes="(min-width: 1024px) 340px, 100vw"
                      rounded="rounded-[14px]"
                    />
                    <Kicker className="tracking-[0.14em]">{project.note.eyebrow}</Kicker>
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
      <Container className="py-12 sm:py-18">
        {lead && (
          <figure className="m-0 flex flex-wrap gap-4 border-t-2 border-ink pt-8 sm:gap-10 sm:pt-12">
            <span aria-hidden="true" className="text-[80px] leading-[0.7] text-accent sm:text-[120px]">“</span>
            <div className="flex flex-[1_1_600px] flex-col gap-6">
              <blockquote className="m-0 text-[clamp(24px,3vw,38px)] leading-[1.3] tracking-[-0.01em]">{lead.quote}</blockquote>
              <figcaption className="text-[15px] text-muted">
                <strong className="font-semibold text-ink">{lead.name}</strong> · {lead.role}, {lead.organization}
              </figcaption>
            </div>
          </figure>
        )}
        <div className="mt-8 grid sm:mt-12 grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
          {supporting.map((t) =>
            t ? (
              <figure key={t.name} className="m-0 flex flex-col gap-5 rounded-[20px] bg-surface p-6 sm:p-9">
                <blockquote className="m-0 text-[19px] leading-[1.4] sm:text-[22px]">“{t.quote}”</blockquote>
                <figcaption className="mt-auto text-[15px] text-muted">
                  <strong className="font-semibold text-ink">{t.name}</strong> · {t.role}, {t.organization}
                </figcaption>
              </figure>
            ) : null,
          )}
        </div>
        <Link href={`${ROUTES.about}#recommendations`} className="mt-7 inline-block text-[15px] font-semibold text-accent-text hover:underline">
          <IconLabel>Read all recommendations</IconLabel>
        </Link>
      </Container>

      {/* Recognition */}
      <Container className="flex flex-wrap gap-8 py-12 sm:gap-14 sm:py-18">
        <div id="recognition" className="flex-[1_1_320px] scroll-mt-8">
          <h2 className="m-0 mb-3 text-[32px] sm:text-[40px] font-semibold tracking-[-0.02em]">Recognition</h2>
          <p className="m-0 text-base leading-relaxed text-muted">Awards, elected roles and committees.</p>
        </div>
        <ol className="m-0 flex flex-[999_1_560px] list-none flex-col p-0">
          {RECOGNITION.map((item) => (
            <li key={item.title} className="flex gap-4 border-b border-line py-5 sm:gap-6">
              <span className="w-[60px] shrink-0 pt-0.5 text-sm text-muted sm:w-[90px]">{item.year}</span>
              <span className="text-base sm:text-[17px]">
                <strong className="font-semibold">{item.title}</strong> · {item.detail}
              </span>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
