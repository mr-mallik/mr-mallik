"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS, ROUTES, SITE } from "@/app/constants";

export function SiteHeader() {
  const pathname = usePathname();

  // Phones: name and "Let's talk" share the top row, links sit below.
  // Wider screens: one row, links then the button.
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-7 gap-y-4 px-5 py-6 sm:px-8 sm:py-7">
      <Link href={ROUTES.home} className="text-[22px] font-semibold tracking-[-0.01em] sm:text-2xl">
        {SITE.ownerName}
        <span className="text-accent">.</span>
      </Link>
      <nav
        aria-label="Main"
        className="order-last flex w-full items-center gap-x-6 text-[15px] sm:order-none sm:ml-auto sm:w-auto sm:gap-x-7"
      >
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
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
      </nav>
      <Link
        href={ROUTES.contact}
        className="rounded-full bg-navy px-5 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
      >
        Let’s talk
      </Link>
    </header>
  );
}
