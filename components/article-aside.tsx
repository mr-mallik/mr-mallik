"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/icons";
import type { TocItem } from "@/lib/cms";

/** "On this page" with the current section marked, plus share buttons. */
export function ArticleAside({ toc, url, title }: { toc: TocItem[]; url: string; title: string }) {
  const [active, setActive] = useState(toc[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (toc.length === 0) return;
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const onScroll = () => {
      // The current section is the last heading that has passed the top third of the screen.
      const line = window.innerHeight / 3;
      let current = headings[0]?.id ?? "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const shareButton =
    "flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-accent hover:text-accent-text";

  return (
    <aside className="flex flex-col gap-8 lg:sticky lg:top-8">
      {toc.length > 1 && (
        <nav aria-label="On this page" className="hidden flex-col lg:flex">
          <span className="mb-2.5 text-xs font-bold tracking-[0.14em] text-muted uppercase">On this page</span>
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={`block border-l-2 py-2.5 pl-3.5 text-[15px] transition-colors ${
                active === item.id ? "border-accent font-bold text-ink" : "border-line text-muted hover:text-ink"
              }`}
            >
              {item.text}
            </a>
          ))}
        </nav>
      )}
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Share</span>
        <div className="flex gap-2">
          <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"} className={`${shareButton} cursor-pointer`}>
            <Icon name={copied ? "check" : "link"} size={18} />
          </button>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on LinkedIn"
            className={shareButton}
          >
            <Icon name="linkedin" size={18} />
          </a>
          <a
            href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on X"
            className={shareButton}
          >
            <Icon name="x" size={18} />
          </a>
        </div>
        <span role="status" className="sr-only">{copied ? "Link copied" : ""}</span>
      </div>
    </aside>
  );
}
