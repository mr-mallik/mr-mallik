import Image from "next/image";
import Link from "next/link";

import { PROFILE, ROUTES, SITE } from "@/app/constants";
import { absoluteUrl, createPageMetadata, sanitizeJsonLd } from "@/app/seo";
import { AskList } from "@/components/ask-list";
import { RichText } from "@/components/rich-text";
import { Cover, IconLabel, JsonLd } from "@/components/ui";
import { getQuestions, type Question } from "@/lib/collections";
import { VISITORS } from "@/lib/content";
import { findTestimonial } from "@/lib/work";

export const revalidate = 600;

const DESCRIPTION =
  "Straight answers from Gulger Mallik about explainable AI, software, research, speaking and working together, with a search box to find yours.";

export const metadata = createPageMetadata({
  title: "Ask me",
  description: DESCRIPTION,
  path: ROUTES.ask,
  keywords: ["Gulger Mallik questions", "Gulger Mallik speaker", "hire Gulger Mallik"],
});

export default async function AskPage() {
  const questions = await getQuestions();

  return (
    <>
      <JsonLd
        data={sanitizeJsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": absoluteUrl(`${ROUTES.ask}#faq`),
          url: absoluteUrl(ROUTES.ask),
          name: `Ask me | ${SITE.ownerName}`,
          description: DESCRIPTION,
          mainEntity: questions.map((q) => ({
            "@type": "Question",
            name: q.question,
            acceptedAnswer: { "@type": "Answer", text: q.text },
          })),
        })}
      />
      <AskList
        visitors={VISITORS.map(({ id, label }) => ({ id, label }))}
        items={questions.map((q) => ({
          slug: q.slug,
          question: q.question,
          text: q.text,
          visitors: q.visitors,
          answer: <Answer question={q} />,
        }))}
        intro={
          <>
            <Image
              src={PROFILE.headshot}
              alt={`${SITE.ownerName}, headshot`}
              width={224}
              height={224}
              priority
              sizes="112px"
              className="size-28 rounded-full object-cover"
            />
            <h1 className="m-0 max-w-[12em] text-balance text-[clamp(38px,6vw,76px)] leading-[1.03] font-semibold tracking-[-0.025em]">
              Ask me what you’d ask in person.
            </h1>
            <p className="m-0 max-w-[600px] text-[17px] leading-relaxed text-body md:text-[19px]">
              I’m Gulger. I build AI people can trust with real decisions. Search for a question, or tell me why you’re here
              and I’ll put the right ones first.
            </p>
          </>
        }
      />
    </>
  );
}

function Answer({ question }: { question: Question }) {
  const { written, doc, image, imageAlt } = question;
  const quote = findTestimonial(written?.quote);
  const aside = Boolean(image || quote);

  return (
    <div className={`grid items-start gap-6 ${aside ? "md:grid-cols-2 md:gap-10" : ""}`}>
      <div className="max-w-[640px]">
        {written ? (
          <>
            <p className="m-0 text-lg leading-relaxed text-body">{written.answer}</p>
            <Link href={written.link.href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent-text hover:underline">
              <IconLabel>{written.link.label}</IconLabel>
            </Link>
          </>
        ) : (
          <RichText doc={doc} />
        )}
      </div>
      {image && <Cover src={image} alt={imageAlt ?? ""} sizes="(min-width: 768px) 460px, 100vw" />}
      {!image && quote && (
        <figure className="m-0 flex flex-col gap-4 rounded-2xl bg-accent p-6 text-white md:p-7">
          <blockquote className="m-0 text-xl leading-snug font-medium">“{quote.quote}”</blockquote>
          <figcaption>
            {quote.name}, {quote.role}, {quote.organization}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
