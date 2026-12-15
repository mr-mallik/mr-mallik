import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PROFILE, ROUTES, SITE } from "@/app/constants";
import {
  absoluteUrl,
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  createPageMetadata,
  sanitizeJsonLd,
} from "@/app/seo";
import { ArticleAside } from "@/components/article-aside";
import { RichText } from "@/components/rich-text";
import { Container, Cover, Eyebrow, IconLabel, JsonLd, Kicker } from "@/components/ui";
import { formatDate, getArticle, listArticles, withHeadingIds, type ArticleSummary } from "@/lib/cms";

export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await listArticles("blog");
  return posts.map((p) => ({ slug: p.slug }));
}

async function getPost(slug: string) {
  const article = await getArticle(slug);
  return article && article.type !== "project" ? article : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return createPageMetadata({
    title: post.seo.metaTitle || post.title,
    description: post.seo.metaDescription || post.excerpt,
    path: `${ROUTES.writing}/${slug}`,
    image: post.featuredImage,
    imageAlt: post.featuredImageAlt || post.title,
    keywords: post.tags.map((t) => t.name),
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    section: "Writing",
    tags: post.tags.map((t) => t.name),
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPost(slug), listArticles("blog")]);
  if (!post) notFound();

  const { doc, toc } = withHeadingIds(post.doc);
  const path = `${ROUTES.writing}/${slug}`;
  const url = absoluteUrl(path);

  // Related posts from CMS One first, topped up with the latest posts.
  const related: ArticleSummary[] = [];
  for (const candidate of [...post.related.filter((r) => r.type !== "project"), ...allPosts]) {
    if (related.length === 3) break;
    if (candidate.slug !== slug && !related.some((r) => r.slug === candidate.slug)) {
      related.push(allPosts.find((p) => p.slug === candidate.slug) ?? candidate);
    }
  }

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd(
          buildBlogPostingJsonLd({
            title: post.title,
            description: post.excerpt,
            path,
            image: post.featuredImage,
            publishedTime: post.publishedAt,
            modifiedTime: post.updatedAt,
            keywords: post.tags.map((t) => t.name),
          }),
        )}
      />
      <JsonLd
        data={sanitizeJsonLd(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Writing", path: ROUTES.writing },
            { name: post.title, path },
          ]),
        )}
      />

      <article>
        <Container className="pt-6 sm:pt-10">
          <header className="mx-auto flex max-w-[860px] flex-col items-center gap-[22px] text-center">
            <Link href={ROUTES.writing} className="text-[15px] text-muted hover:text-ink"><IconLabel icon="arrowLeft" before>All writing</IconLabel></Link>
            {post.tags.length > 0 && (
              <Eyebrow className="font-bold">{post.tags.slice(0, 3).map((t) => t.name).join(" · ")}</Eyebrow>
            )}
            <h1 className="m-0 text-[clamp(36px,5.4vw,68px)] leading-[1.05] font-bold tracking-[-0.025em]">{post.title}</h1>
            {post.excerpt && <p className="m-0 max-w-[700px] text-[17px] leading-relaxed text-body sm:text-[21px]">{post.excerpt}</p>}
            <div className="flex flex-col items-center gap-3 text-[15px] text-muted sm:flex-row sm:gap-5">
              <span className="flex items-center gap-2.5">
                <Image src={PROFILE.headshot} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                <strong className="font-semibold text-ink">{SITE.ownerName}</strong>
              </span>
              <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-5">
                {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
                {post.publishedAt && <span aria-hidden="true">·</span>}
                <span>{post.readingMinutes} min read</span>
                {post.readCount ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{post.readCount.toLocaleString("en-GB")} reads</span>
                  </>
                ) : null}
              </span>
            </div>
          </header>
        </Container>

        {post.featuredImage && (
          <Container className="pt-12">
            <Cover
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              ratio="2 / 1"
              sizes="(min-width: 1200px) 1136px, 100vw"
              priority
              rounded="rounded-3xl"
            />
          </Container>
        )}

        <Container className="flex flex-col-reverse items-start gap-10 pt-10 sm:pt-16 lg:flex-row lg:gap-14">
          <div className="w-full lg:w-[240px] lg:shrink-0 lg:self-stretch">
            <ArticleAside toc={toc} url={url} title={post.title} />
          </div>
          <div className="flex w-full max-w-[720px] min-w-0 flex-col gap-6">
            <RichText doc={doc} />

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-line pt-6">
                {post.tags.map((tag) => (
                  <Link
                    key={tag.slug}
                    href={`${ROUTES.writing}?tag=${encodeURIComponent(tag.name)}`}
                    className="rounded-full bg-surface px-3.5 py-2 text-sm font-medium text-body hover:bg-slot"
                  >
                    {tag.name}
                  </Link>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-6 rounded-3xl bg-surface p-6 sm:p-7">
              <Image src={PROFILE.headshot} alt={SITE.ownerName} width={84} height={84} className="size-[84px] rounded-full object-cover" />
              <div className="flex flex-[1_1_300px] flex-col gap-1.5">
                <span className="text-lg font-bold">{SITE.ownerName}</span>
                <p className="m-0 text-[15px] leading-relaxed text-body">
                  PhD researcher in explainable AI at the University of Huddersfield and co-founder of Cosmokode.
                </p>
              </div>
              <Link href={ROUTES.about} className="rounded-full border border-ink px-5 py-3 text-[15px] font-semibold hover:bg-ink hover:text-white">
                More about me
              </Link>
            </div>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <Container className="pt-16 sm:pt-24">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-8">
            <h2 className="m-0 text-[30px] font-bold sm:text-[36px] tracking-[-0.02em]">Keep reading</h2>
            <Link href={ROUTES.writing} className="text-[15px] font-semibold text-accent-text hover:underline"><IconLabel>All writing</IconLabel></Link>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
            {related.map((item) => (
              <Link key={item.slug} href={`${ROUTES.writing}/${item.slug}`} className="group flex flex-col gap-3">
                <Cover src={item.featuredImage} alt={item.featuredImageAlt || item.title} sizes="(min-width: 1024px) 360px, 100vw" />
                {item.tags.length > 0 && <Kicker className="font-bold">{item.tags.slice(0, 2).map((t) => t.name).join(" · ")}</Kicker>}
                <h3 className="m-0 text-[21px] leading-[1.3] font-bold group-hover:text-accent-text">{item.title}</h3>
                <span className="text-sm text-muted">{formatDate(item.publishedAt)}</span>
              </Link>
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
