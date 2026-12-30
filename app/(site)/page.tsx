import Image from "next/image";
import Link from "next/link";

import { PROFILE, ROUTES, SITE } from "@/app/constants";
import { buildWebPageJsonLd, sanitizeJsonLd, SITE_DESCRIPTION } from "@/app/seo";
import { ForYou } from "@/components/for-you";
import { Icon } from "@/components/icons";
import { Lanyard } from "@/components/lanyard";
import { PhotoReel } from "@/components/photo-reel";
import { Container, Cover, DotList, HEADING_GAP, IconLabel, JsonLd, Kicker, SECTION_GAP, SectionTitle } from "@/components/ui";
import { getHomePhotos, getRecognition } from "@/lib/collections";
import { VISITORS, type Recognition, type Visitor, type VisitorPick } from "@/lib/content";
import { findTestimonial, getProjects, type Project } from "@/lib/work";

export const revalidate = 600;

/** How many Hall of Fame entries the home page shows. */
const LATEST_RECOGNITION = 5;

/** Talks and events are already in the photos above the list, and committees are on the full page. */
const NOT_ON_HOME: Array<Recognition["category"]> = ["Talk", "Event", "Committee"];

export default async function HomePage() {
  const [projects, recognition, photos] = await Promise.all([getProjects(), getRecognition(), getHomePhotos()]);
  const [leadPhoto, ...reel] = photos;
  const latest = recognition.filter((item) => !NOT_ON_HOME.includes(item.category)).slice(0, LATEST_RECOGNITION);
  // People who aren’t already quoted in the visitor choices above (see VISITORS).
  const lead = findTestimonial("Ashley Cusack");
  const supporting = ["Gary Allen", "Veda Salkar"].map(findTestimonial).filter(Boolean);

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
            I research AI that explains itself.{" "}
            <span className="block"><em className="highlight text-accent not-italic">Then I build it</em>.</span>
          </h1>
          <p className="m-0 max-w-[600px] text-[17px] leading-relaxed text-body md:text-[19px]">
            I’m a PhD researcher at the University of Huddersfield, and the engineer who turns that research into software
            people use. Most of my projects start with someone who has messy data and a decision they’ll have to defend.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#for-you"
              className="rounded-full bg-navy px-5 py-3.5 text-[15px] font-medium text-white transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97] md:px-6 md:py-4"
            >
              See my work for you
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

      {/* Work, ordered for the visitor */}
      <Container>
        <section id="for-you" aria-labelledby="for-you-title" className="scroll-mt-6">
          <SectionTitle id="for-you-title">Now ask what I can do for you.</SectionTitle>
          <p className="mt-4 mb-8 max-w-[640px] text-[17px] leading-relaxed text-body md:text-[19px]">
            That depends on why you’re here. Pick the one that sounds like you, and I’ll show you three things I’d want you to see and why I chose them.
          </p>
          <ForYou
            panels={VISITORS.map((visitor) => ({
              id: visitor.id,
              label: visitor.label,
              content: <VisitorPanel visitor={visitor} projects={projects} />,
            }))}
          />
        </section>
      </Container>

      {/* Event photos (CMS One): the first runs full width, the rest scroll */}
      {leadPhoto && (
        <section aria-labelledby="room-title" className={SECTION_GAP}>
          <Container>
            <SectionTitle id="room-title" className={HEADING_GAP}>{leadPhoto.title || "Good decisions need people in the room."}</SectionTitle>
          </Container>
          <div className="relative aspect-[3/2] max-h-[860px] w-full bg-slot md:aspect-[1.9]">
            <Image src={leadPhoto.src} alt={leadPhoto.alt} fill sizes="100vw" className="object-cover object-[50%_60%]" />
          </div>
          {leadPhoto.caption && (
            <Container>
              <p className="mt-5 mb-0 max-w-[640px] text-[17px] leading-relaxed text-body md:text-[19px]">{leadPhoto.caption}</p>
            </Container>
          )}
        </section>
      )}
      {reel.length > 0 && (
        <section aria-labelledby="reel-title" className={SECTION_GAP}>
          <PhotoReel heading={<SectionTitle id="reel-title">From that day, and a few before it.</SectionTitle>}>
            {reel.map((photo) => (
              <figure key={photo.src} className="m-0 w-[min(84vw,620px)] shrink-0 snap-start">
                <Cover src={photo.src} alt={photo.alt} ratio="3 / 2" sizes="(min-width: 740px) 620px, 84vw" rounded="rounded-[18px]" />
                <figcaption className="mt-3.5 leading-relaxed text-body">
                  {photo.title && <strong className="block text-xl font-semibold text-ink">{photo.title}</strong>}
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </PhotoReel>
        </section>
      )}

      {/* Latest from the Hall of Fame */}
      <Container className={`flex flex-wrap gap-8 md:gap-14 ${SECTION_GAP}`}>
        <div className="flex flex-[1_1_300px] flex-col items-start gap-3">
          <SectionTitle>Hall of Fame</SectionTitle>
          <p className="m-0 text-base leading-relaxed text-muted">The talks are in the photos above. These are my latest awards, roles and funded research.</p>
          <Link href={ROUTES.hallOfFame} className="mt-2 text-[15px] font-semibold text-accent-text hover:underline">
            <IconLabel>See the full Hall of Fame</IconLabel>
          </Link>
        </div>
        <ol className="m-0 flex flex-[999_1_560px] list-none flex-col border-t border-line p-0">
          {latest.map((item) => (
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

      {/* Recommendations */}
      <Container className={SECTION_GAP}>
        <SectionTitle>Ask the people I’ve worked with.</SectionTitle>
        <p className="mt-4 mb-8 max-w-[640px] text-[17px] leading-relaxed text-body md:mb-10 md:text-[19px]">
          So far you’ve mostly heard from me. Here are a research fellow and a senior lecturer at the university, and my
          co-founder at Cosmokode.
        </p>
        {lead && (
          <figure className="m-0 flex flex-col gap-5 rounded-3xl bg-accent p-6 text-white md:p-12">
            <blockquote className="m-0 text-[clamp(23px,3vw,37px)] leading-[1.28] font-medium tracking-[-0.01em]">“{lead.quote}”</blockquote>
            <figcaption className="flex flex-col gap-0.5">
              <strong className="font-semibold">{lead.name}</strong>
              <span>{lead.role}, {lead.organization}</span>
            </figcaption>
          </figure>
        )}
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-10">
          {supporting.map((t) =>
            t ? (
              <figure key={t.name} className="m-0 flex flex-col gap-3">
                <blockquote className="m-0 text-[19px] leading-normal">“{t.quote}”</blockquote>
                <figcaption className="flex flex-col gap-0.5 text-[15px] text-muted">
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

      {/* Ask me */}
      <Container className={SECTION_GAP}>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-accent-tint p-6 md:p-12">
          <div className="flex flex-col gap-3">
            <h2 className="m-0 text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.02em]">Still have a question?</h2>
            <p className="m-0 text-[17px] leading-relaxed text-body">I may have answered it already.</p>
          </div>
          <Link
            href={ROUTES.ask}
            className="rounded-full bg-navy px-6 py-4 text-[15px] font-medium text-white transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97]"
          >
            See the questions
          </Link>
        </div>
      </Container>
    </>
  );
}

const PLACES = ["first", "second", "third", "fourth", "fifth"];

type Shown = { title: string; href: string; image?: string | null; imageAlt?: string; blurb: string; why: string };

/** Puts the top project in CMS One (featured, or else the newest) ahead of the hand-picked ones. */
function orderPicks(visitor: Visitor, projects: Project[]): VisitorPick[] {
  const [top] = projects;
  if (!visitor.leadsWithTopProject || !top) return visitor.picks;
  const own = visitor.picks.find((pick) => pick.project === top.slug);
  // A project that isn't one of this visitor's picks may still have a title and blurb written elsewhere.
  const written = own ?? VISITORS.flatMap((v) => v.picks).find((pick) => pick.project === top.slug);
  const reason = top.featured ? "It’s the work I’m featuring at the moment." : "It’s my most recent work.";
  const lead: VisitorPick = {
    project: top.slug,
    title: written?.title,
    blurb: written?.blurb ?? top.excerpt,
    why: [reason, own?.why].filter(Boolean).join(" "),
  };
  return [lead, ...visitor.picks.filter((pick) => pick !== own)].slice(0, visitor.picks.length);
}

/** One visitor's picks. A project that isn't published in CMS One is left out. */
function VisitorPanel({ visitor, projects }: { visitor: Visitor; projects: Project[] }) {
  const picks = orderPicks(visitor, projects).flatMap((pick): Shown[] => {
    const { blurb, why } = pick;
    if (!pick.project) return pick.title && pick.href ? [{ ...pick, title: pick.title, href: pick.href }] : [];
    const project = projects.find((p) => p.slug === pick.project);
    if (!project) return [];
    return [
      {
        title: pick.title ?? project.title,
        href: `${ROUTES.work}/${project.slug}`,
        image: project.featuredImage,
        imageAlt: project.featuredImageAlt || `${project.title} screenshot`,
        blurb,
        why,
      },
    ];
  });
  const quote = findTestimonial(visitor.quote);
  const [first, ...rest] = picks;
  if (!first) return <p className="text-body">Projects are loading from CMS One. Please check back shortly.</p>;

  return (
    <>
      <article className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-11">
        {visitor.quoteLeads && quote ? (
          <figure className="m-0 flex min-h-[260px] flex-col justify-center gap-5 rounded-[22px] bg-accent p-6 text-white md:min-h-[340px] md:p-12">
            <blockquote className="m-0 text-[clamp(20px,2.5vw,31px)] leading-[1.32] font-medium">“{quote.quote}”</blockquote>
            <figcaption>{quote.name}, {quote.role}, {quote.organization}</figcaption>
          </figure>
        ) : (
          <Cover src={first.image} alt={first.imageAlt ?? first.title} sizes="(min-width: 1024px) 620px, 100vw" rounded="rounded-[22px]" />
        )}
        <Pick pick={first} place={0} large />
      </article>
      {rest.length > 0 && (
        <ul className="mt-8 mb-0 grid list-none gap-x-11 border-t border-line p-0 md:grid-cols-2">
          {rest.map((pick, index) => (
            <li key={pick.href} className="border-b border-line py-6">
              <Pick pick={pick} place={index + 1} />
            </li>
          ))}
        </ul>
      )}
      {quote && !visitor.quoteLeads && (
        <figure className="mx-0 mt-8 mb-0 flex flex-col gap-3">
          <blockquote className="m-0 max-w-[880px] text-[clamp(20px,2.4vw,29px)] leading-[1.4] font-medium">“{quote.quote}”</blockquote>
          <figcaption className="text-muted">{quote.name}, {quote.role}, {quote.organization}</figcaption>
        </figure>
      )}
    </>
  );
}

function Pick({ pick, place, large = false }: { pick: Shown; place: number; large?: boolean }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <h3 className={`m-0 leading-tight font-semibold tracking-[-0.01em] ${large ? "text-[clamp(26px,3vw,38px)]" : "text-[22px]"}`}>
        {pick.title}
      </h3>
      <p className="m-0 leading-relaxed text-body md:text-[17px]">{pick.blurb}</p>
      <p className="m-0 w-full rounded-[14px] bg-accent-tint px-4 py-3.5 leading-relaxed">
        <strong className="font-semibold text-accent-text">Why it’s {PLACES[place]}:</strong> {pick.why}
      </p>
      <Link
        href={pick.href}
        aria-label={`Read more about ${pick.title}`}
        className="inline-flex min-h-11 items-center font-semibold text-accent-text hover:underline"
      >
        <IconLabel>Read more</IconLabel>
      </Link>
    </div>
  );
}
