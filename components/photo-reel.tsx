"use client";

import { useRef, type ReactNode } from "react";

import { Icon } from "@/components/icons";

/** A row of photos that scrolls sideways, by touch, keyboard or the two buttons. */
export function PhotoReel({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const reelRef = useRef<HTMLDivElement>(null);

  function move(direction: 1 | -1) {
    const reel = reelRef.current;
    const step = (reel?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reel?.scrollBy({ left: direction * (step + 20), behavior: calm ? "auto" : "smooth" });
  }

  const button =
    "flex size-12 cursor-pointer items-center justify-center rounded-full border border-line-strong transition-colors hover:border-ink";

  return (
    <>
      <div className="mx-auto mb-8 flex w-full max-w-[1200px] items-end justify-between gap-5 px-5 sm:px-8 md:mb-10">
        {heading}
        <div className="hidden shrink-0 gap-2 md:flex">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={button}>
            <Icon name="arrowLeft" size={18} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next photo" className={button}>
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </div>
      <div ref={reelRef} tabIndex={0} role="region" aria-label="Event photos" className="photo-reel flex gap-5 overflow-x-auto">
        {children}
      </div>
    </>
  );
}
