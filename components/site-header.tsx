"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { MAILTO_HREF, NAV_ITEMS, PROFILE, ROUTES, SITE } from "@/app/constants";
import { Icon } from "@/components/icons";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // Close if the window grows past the breakpoint while open.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="relative z-40 mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-4 sm:px-8 md:py-6">
      <Link href={ROUTES.home} className="text-[22px] font-semibold tracking-[-0.01em] whitespace-nowrap lg:text-2xl">
        {SITE.ownerName}
        <span className="text-accent">.</span>
      </Link>

      {/* Tablet and desktop */}
      <nav aria-label="Main" className="hidden items-center gap-x-2.5 text-[15px] whitespace-nowrap md:flex lg:gap-x-7">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`border-b-2 py-1.5 transition-colors hover:text-accent-text ${
                active ? "border-accent font-semibold" : "border-transparent"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href={ROUTES.contact}
          className="rounded-full bg-navy px-5 py-3 font-medium text-white transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97]"
        >
          Let’s talk
        </Link>
      </nav>

      {/* Phones */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-surface md:hidden"
      >
        <Icon name="menu" size={26} />
      </button>

      <div className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-navy/40 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Panel */}
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-3/4 flex-col bg-white px-7 pt-5 pb-8 shadow-[-24px_0_60px_rgba(12,22,51,0.18)] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              toggleRef.current?.focus();
            }}
            aria-label="Close menu"
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center self-end rounded-full text-ink transition-colors hover:bg-surface"
          >
            <Icon name="x" size={24} />
          </button>

          <nav aria-label="Main" className="mt-8 flex flex-col items-end gap-1">
            {NAV_ITEMS.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  style={{ transitionDelay: open ? `${120 + index * 50}ms` : "0ms" }}
                  className={`py-2 text-right text-[34px] leading-tight font-semibold tracking-[-0.02em] transition-[opacity,transform,color] duration-300 ${
                    open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                  } ${active ? "text-accent" : "text-ink hover:text-accent-text"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col items-end gap-4 border-t border-line pt-6 text-right">
            <Link
              href={ROUTES.contact}
              onClick={() => setOpen(false)}
              className="rounded-full bg-navy px-6 py-3.5 text-[15px] font-medium text-white"
            >
              Let’s talk
            </Link>
            <a href={MAILTO_HREF} className="text-sm break-all text-muted hover:text-ink">
              {PROFILE.primaryEmail}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
