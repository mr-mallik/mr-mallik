import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/icons";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <p className={`m-0 text-[13px] font-semibold tracking-[0.16em] text-accent-text uppercase ${className}`}>
      {children}
    </p>
  );
}

export function Kicker({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <span className={`text-xs font-semibold tracking-[0.12em] text-accent-text uppercase ${className}`}>
      {children}
    </span>
  );
}

/** Eyebrow, big headline and lede that open every inner page. */
export function PageIntro({ eyebrow, title, lede }: { eyebrow: ReactNode; title: ReactNode; lede?: ReactNode }) {
  return (
    <Container className="flex flex-col gap-4 pt-8 pb-10 sm:gap-5 sm:pt-14 sm:pb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="m-0 max-w-[900px] text-[clamp(40px,6vw,76px)] leading-[1.02] font-semibold tracking-[-0.025em]">
        {title}
      </h1>
      {lede && <p className="m-0 max-w-[640px] text-[17px] sm:text-[19px] leading-relaxed text-body">{lede}</p>}
    </Container>
  );
}

export function SectionTitle({ className = "", children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className={`m-0 text-[clamp(32px,4vw,40px)] font-semibold tracking-[-0.02em] ${className}`}>
      {children}
    </h2>
  );
}

/** Filter pill that links to a query string, so filtering works without JS. */
export function FilterChip({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`rounded-full px-[18px] py-2.5 text-sm font-medium transition-colors ${
        active ? "bg-ink text-white" : "bg-surface text-body hover:bg-slot"
      }`}
    >
      {children}
    </Link>
  );
}

/**
 * CMS image in a rounded frame with a fixed aspect ratio. With no image it
 * shows a quiet labelled placeholder instead of a broken frame.
 */
export function Cover({
  src,
  alt,
  ratio = "16 / 10",
  sizes,
  priority,
  className = "",
  rounded = "rounded-2xl",
  tone = "light",
  fit = "cover",
}: {
  src: string | null | undefined;
  alt: string;
  ratio?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  rounded?: string;
  tone?: "light" | "dark";
  fit?: "cover" | "contain";
}) {
  return (
    <div
      className={`relative overflow-hidden ${rounded} ${tone === "dark" ? "bg-navy-raised" : "bg-slot"} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`absolute inset-0 flex items-center justify-center px-6 text-center text-sm ${
            tone === "dark" ? "text-on-dark-muted" : "text-muted"
          }`}
        >
          {alt}
        </span>
      )}
    </div>
  );
}

/** Link text followed (or preceded) by a line icon, in place of a text arrow. */
export function IconLabel({
  children,
  icon = "arrowRight",
  before = false,
  size = 16,
  className = "",
}: {
  children: ReactNode;
  icon?: IconName;
  before?: boolean;
  size?: number;
  className?: string;
}) {
  const glyph = (
    <Icon
      name={icon}
      size={size}
      className={`shrink-0 transition-transform ${
        before ? "group-hover/il:-translate-x-0.5" : icon === "arrowUpRight" ? "group-hover/il:translate-x-0.5 group-hover/il:-translate-y-0.5" : "group-hover/il:translate-x-0.5"
      }`}
    />
  );
  return (
    <span className={`group/il inline-flex items-center gap-1.5 ${className}`}>
      {before && glyph}
      {children}
      {!before && glyph}
    </span>
  );
}

export function JsonLd({ data }: { data: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
