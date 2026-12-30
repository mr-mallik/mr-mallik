import Link from "next/link";

import { ROUTES } from "@/app/constants";
import { buildCollectionPageJsonLd, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { Container, Cover, DotList, FilterChip, JsonLd, Kicker, PageIntro, SECTION_GAP } from "@/components/ui";
import { formatDate, listFeaturedFirst, topTags } from "@/lib/cms";

export const revalidate = 600;

const DESCRIPTION = "Posts by Gulger Mallik about PhD life, applied AI and building software.";

export const metadata = createPageMetadata({
  title: "Writing",
  description: DESCRIPTION,
  path: ROUTES.writing,
  keywords: ["Gulger Mallik blog", "applied AI writing", "PhD life"],
});

export default async function WritingPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { tag } = await searchParams;
  const posts = await listFeaturedFirst("blog");
  const chips = topTags(posts, 6);
  const active = tag && chips.includes(tag) ? tag : undefined;
  const shown = active ? posts.filter((p) => p.tags.some((t) => t.name === active)) : posts;
  const [lead, ...rest] = shown;

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildCollectionPageJsonLd({
            title: "Writing",
            description: DESCRIPTION,
            path: ROUTES.writing,
            items: posts.map((p) => ({
              name: p.title,
              path: `${ROUTES.writing}/${p.slug}`,
              description: p.excerpt,
              image: p.featuredImage,
            })),
          }),
        )}
      />
      <PageIntro
        eyebrow="Writing"
        title="What I’m learning, written down as I go."
        lede="Mostly posts about applied AI and building software, including the stories behind some of my projects. A few are about getting here from Goa and starting a PhD."
      />

      <Container className="flex flex-wrap gap-2.5 pb-8 md:pb-10">
        <FilterChip href={ROUTES.writing} active={!active}>All</FilterChip>
        {chips.map((name) => (
          <FilterChip key={name} href={`${ROUTES.writing}?tag=${encodeURIComponent(name)}`} active={active === name}>
            {name}
          </FilterChip>
        ))}
      </Container>

      {!lead && (
        <Container>
          <p className="border-t-2 border-ink pt-9 text-body">
            {posts.length === 0 ? "Posts are loading from CMS One. Please check back shortly." : "No posts with this topic yet."}
          </p>
        </Container>
      )}

      {lead && (
        <Container>
          <Link href={`${ROUTES.writing}/${lead.slug}`} className="group flex flex-wrap items-center gap-6 border-t-2 border-ink pt-8 md:gap-10 md:pt-10 reveal">
            <Cover
              src={lead.featuredImage}
              alt={lead.featuredImageAlt || lead.title}
              sizes="(min-width: 1024px) 580px, 100vw"
              priority
              rounded="rounded-[20px]"
              className="min-w-0 flex-[1_1_460px]"
            />
            <div className="flex flex-[1_1_400px] flex-col gap-3.5">
              <Kicker><DotList items={[lead.featured ? "Featured" : "Latest", ...lead.tags.slice(0, 2).map((t) => t.name)]} /></Kicker>
              <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] leading-[1.1] font-semibold tracking-[-0.02em] group-hover:text-accent-text">
                {lead.title}
              </h2>
              <p className="m-0 text-[17px] leading-relaxed text-body">{lead.excerpt}</p>
              <span className="text-sm text-muted">{formatDate(lead.publishedAt)}</span>
            </div>
          </Link>
        </Container>
      )}

      {rest.length > 0 && (
        <Container className={SECTION_GAP}>
          <ol className="m-0 list-none border-t border-line p-0">
            {rest.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`${ROUTES.writing}/${post.slug}`}
                  className="group flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-line py-5 md:py-6 reveal"
                >
                  <span className="flex-[0_0_120px] text-sm text-muted">{formatDate(post.publishedAt)}</span>
                  <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-1.5">
                    <h3 className="m-0 text-[clamp(20px,2vw,24px)] leading-[1.25] font-semibold group-hover:text-accent-text">{post.title}</h3>
                    {post.excerpt && <p className="m-0 text-[15px] leading-normal text-body">{post.excerpt}</p>}
                  </div>
                  {post.tags.length > 0 && (
                    <span className="flex-[0_0_auto] text-[13px] font-semibold text-accent-text">
                      <DotList items={post.tags.slice(0, 2).map((t) => t.name)} />
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      )}
    </>
  );
}
