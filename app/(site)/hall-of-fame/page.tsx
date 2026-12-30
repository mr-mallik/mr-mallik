import Link from "next/link";

import { ROUTES, SITE } from "@/app/constants";
import { buildWebPageJsonLd, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { Icon } from "@/components/icons";
import { NaturalCover } from "@/components/natural-cover";
import { Container, DotList, IconLabel, JsonLd, Kicker, PageIntro, SECTION_GAP } from "@/components/ui";
import { getRecognition } from "@/lib/collections";
import type { Recognition } from "@/lib/content";

export const revalidate = 600;

const DESCRIPTION =
  "Awards, talks, events, appointed roles, committees, research funding and academic results from Gulger Mallik’s work in AI research and software.";

export const metadata = createPageMetadata({
  title: "Hall of Fame",
  description: DESCRIPTION,
  path: ROUTES.hallOfFame,
  keywords: ["Gulger Mallik awards", "Gulger Mallik recognition", "HudHackHer", "Peer Commendation Award"],
});

/** Entries grouped by year, newest year first (entries arrive already sorted). */
function byYear(items: Recognition[]) {
  const groups = new Map<string, Recognition[]>();
  for (const item of items) {
    const year = item.date.slice(0, 4);
    groups.set(year, [...(groups.get(year) ?? []), item]);
  }
  return [...groups.entries()];
}

export default async function HallOfFamePage() {
  const recognition = await getRecognition();
  const awards = recognition.filter((r) => r.category === "Award").length;
  const roles = recognition.filter((r) => r.category === "Appointed role" || r.category === "Committee").length;
  const talks = recognition.filter((r) => r.category === "Talk" || r.category === "Event").length;

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildWebPageJsonLd({ title: `Hall of Fame | ${SITE.ownerName}`, description: DESCRIPTION, path: ROUTES.hallOfFame }),
        )}
      />
      <PageIntro
        eyebrow="Hall of Fame"
        title="The moments I’m proudest of."
        lede="Awards, talks, events, appointed roles, committees, funding and academic results, newest first. Each one came from work with people I’m grateful to."
      />

      <Container>
        <dl className="m-0 grid grid-cols-3 gap-4 border-y border-line py-6 md:gap-8 md:py-8">
          {[
            { value: awards, label: awards === 1 ? "award" : "awards" },
            { value: talks, label: talks === 1 ? "talk or event" : "talks and events" },
            { value: roles, label: "roles and committees" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="order-2 text-sm leading-snug text-muted md:text-[15px]">{stat.label}</dt>
              <dd className="order-1 m-0 text-[clamp(36px,5vw,56px)] leading-none font-semibold tracking-[-0.03em] text-accent">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      {byYear(recognition).map(([year, items], index) => (
        <Container key={year} className={`grid gap-6 md:grid-cols-[160px_minmax(0,1fr)] md:gap-10 ${index === 0 ? "pt-12 md:pt-16" : SECTION_GAP}`}>
          <h2 className="m-0 text-[clamp(30px,3.6vw,44px)] leading-none font-semibold tracking-[-0.02em] md:sticky md:top-8 md:self-start">
            {year}
          </h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5 p-0 md:gap-6">
            {items.map((item) => (
              <li key={item.title} className="flex flex-col gap-3 rounded-[20px] bg-surface p-6 md:p-8 reveal">
                {item.image ? (
                  <NaturalCover
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    sizes="(min-width: 1024px) 420px, 100vw"
                    rounded="rounded-[14px]"
                    className="mb-2"
                  />
                ) : (
                  <span className="flex size-12 items-center justify-center rounded-[14px] bg-accent-tint text-accent">
                    <Icon name={item.icon} size={22} />
                  </span>
                )}
                <Kicker className="mt-1">
                  <DotList items={[item.category, item.when]} />
                </Kicker>
                <h3 className="m-0 text-xl leading-snug font-semibold">{item.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-body">{item.detail}</p>
                {item.href &&
                  (item.href.startsWith("/") ? (
                    <Link href={item.href} className="mt-auto pt-1 text-[15px] font-semibold text-accent-text hover:underline">
                      <IconLabel>{item.linkLabel ?? "Learn more"}</IconLabel>
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto pt-1 text-[15px] font-semibold text-accent-text hover:underline"
                    >
                      <IconLabel icon="arrowUpRight">{item.linkLabel ?? "Learn more"}</IconLabel>
                    </a>
                  ))}
              </li>
            ))}
          </ol>
        </Container>
      ))}
    </>
  );
}
