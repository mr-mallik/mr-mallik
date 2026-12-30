"use client";

import { useState, type ReactNode } from "react";

import { MAILTO_HREF, PROFILE } from "@/app/constants";
import { Icon } from "@/components/icons";

export type AskItem = { slug: string; question: string; text: string; visitors: string[]; answer: ReactNode };

/** Lower case, without accents or punctuation, so "you're" matches "youre". */
function simplify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ");
}

/** The Ask me page: search, a "why are you here" choice, and the answers. */
export function AskList({
  items,
  visitors,
  intro,
}: {
  items: AskItem[];
  visitors: Array<{ id: string; label: string }>;
  intro: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [visitor, setVisitor] = useState<string | null>(null);

  const words = simplify(query).split(" ").filter(Boolean);
  const found = items.filter((item) => {
    const labels = visitors.filter((v) => item.visitors.includes(v.id)).map((v) => v.label);
    const text = simplify([item.question, item.text, ...labels].join(" "));
    return words.every((word) => text.includes(word));
  });
  const first = visitor ? found.filter((item) => item.visitors.includes(visitor)) : [];
  const shown = [...first, ...found.filter((item) => !first.includes(item))];

  return (
    <>
      <div className="bg-accent-tint">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 px-5 pt-8 pb-12 text-center sm:px-8 md:pt-12 md:pb-16">
          {intro}
          <div className="relative mt-2 w-full max-w-[680px]">
            <Icon name="search" size={21} className="pointer-events-none absolute top-1/2 left-6 -translate-y-1/2 text-accent" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search the questions"
              placeholder="Try “housing” or “speaker”"
              autoComplete="off"
              className="h-16 w-full rounded-full border-2 border-accent bg-white pr-6 pl-14 text-lg font-medium placeholder:text-muted placeholder:opacity-100"
            />
          </div>
          <div role="group" aria-label="What brings you here" className="flex flex-wrap justify-center gap-2">
            {visitors.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={visitor === v.id}
                onClick={() => {
                  setVisitor(visitor === v.id ? null : v.id);
                  setQuery("");
                }}
                className={`min-h-11 cursor-pointer rounded-full px-[18px] py-2 text-base font-semibold transition-colors ${
                  visitor === v.id ? "bg-accent text-white" : "bg-white hover:text-accent-text"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section aria-label="Questions and answers" className="mx-auto max-w-[1000px] px-5 pt-6 sm:px-8 md:pt-8">
        <p role="status" className="sr-only">
          {words.length > 0 ? `${shown.length} ${shown.length === 1 ? "question matches" : "questions match"}` : ""}
        </p>
        {shown.map((item, index) => (
          // The key changes with the visitor's choice, so the top answer opens for them.
          <details key={`${visitor ?? "all"}-${item.slug}`} id={item.slug} open={index === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 transition-colors hover:text-accent-text md:py-6 [&::-webkit-details-marker]:hidden">
              <h2 className="m-0 text-[clamp(22px,3vw,34px)] leading-tight font-semibold tracking-[-0.018em]">{item.question}</h2>
              <Icon
                name="chevronDown"
                size={26}
                className="shrink-0 text-accent transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div className="pt-1 pb-9">{item.answer}</div>
          </details>
        ))}
        {shown.length === 0 && (
          <p className="m-0 py-10 text-lg leading-relaxed text-body">
            I haven’t written an answer to that one yet. Email me at{" "}
            <a href={MAILTO_HREF} className="font-semibold text-accent-text underline underline-offset-4">
              {PROFILE.primaryEmail}
            </a>{" "}
            and ask me there.
          </p>
        )}
      </section>
    </>
  );
}
