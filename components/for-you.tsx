"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Panel = { id: string; label: string; content: ReactNode };

/**
 * "Now ask what I can do for you": buttons that swap which work is shown.
 * Every panel is in the page's HTML, so search engines can read them all. A
 * panel's id also works as a link, such as mrmallik.com/#speaking.
 */
export function ForYou({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(panels[0]?.id);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function openFromHash() {
      const id = window.location.hash.slice(1);
      if (!panels.some((panel) => panel.id === id)) return;
      setActive(id);
      rootRef.current?.closest("section")?.scrollIntoView();
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [panels]);

  function choose(id: string) {
    setActive(id);
    // Keep Next's own history state, so Back still works.
    window.history.replaceState(window.history.state, "", `#${id}`);
  }

  return (
    <div ref={rootRef}>
      <div role="group" aria-label="What brings you here" className="mb-8 grid grid-cols-2 gap-2.5 md:mb-10 md:grid-cols-4">
        {panels.map((panel) => (
          <button
            key={panel.id}
            type="button"
            aria-pressed={panel.id === active}
            onClick={() => choose(panel.id)}
            className={`min-h-[58px] cursor-pointer rounded-[14px] px-4 py-2.5 text-left text-base leading-tight font-semibold transition-colors ${
              panel.id === active ? "bg-accent text-white" : "bg-surface hover:bg-accent-tint"
            }`}
          >
            {panel.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {panels.map((panel) => (
          <div key={panel.id} hidden={panel.id !== active} className="panel-in">
            {panel.content}
          </div>
        ))}
      </div>
    </div>
  );
}
