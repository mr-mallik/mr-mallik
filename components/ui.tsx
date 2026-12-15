import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/icons";
import { smartCrop } from "@/lib/images";

/**
 * One spacing scale for the whole site, so every gap matches at every size.
 * SECTION_GAP sits between page sections; HEADING_GAP sits under a section
 * heading. Both are full class strings so Tailwind can see them.
 */
export const SECTION_GAP = "pt-16 md:pt-24";
export const HEADING_GAP = "mb-8 md:mb-10";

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

/** A small round dot, used in place of a typed "·" separator. */
export function Dot({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="4" height="4" viewBox="0 0 4 4" className={`shrink-0 ${className}`}>
      <circle cx="2" cy="2" r="2" fill="currentColor" />
    </svg>
  );
}

/** Short labels with a dot icon between each, for eyebrows and metadata lines. */
export function DotList({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  const shown = items.filter((item) => item !== null && item !== undefined && item !== false && item !== "");
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${className}`}>
      {shown.map((item, index) => (
        <span key={index} className="inline-flex items-center gap-x-2.5">
          {index > 0 && <Dot className="opacity-60" />}
          {item}
        </span>
      ))}
    </span>
  );
}

/** Eyebrow, big headline and lede that open every inner page. */
export function PageIntro({ eyebrow, title, lede }: { eyebrow: ReactNode; title: ReactNode; lede?: ReactNode }) {
  return (
    <Container className="flex flex-col gap-4 pt-8 pb-10 md:gap-5 md:pt-12 md:pb-12 stagger">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="m-0 max-w-[900px] text-[clamp(40px,6vw,76px)] leading-[1.02] font-semibold tracking-[-0.025em]">
        {title}
      </h1>
      {lede && <p className="m-0 max-w-[640px] text-[17px] md:text-[19px] leading-relaxed text-body">{lede}</p>}
    </Container>
  );
}

export function SectionTitle({ className = "", children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className={`reveal m-0 text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.02em] ${className}`}>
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
 * CMS image in a rounded frame with a fixed aspect ratio. Cloudinary images
 * are cropped around their subject so faces and slides stay in frame. With no
 * image it shows a quiet labelled placeholder instead of a broken frame.
 * For a photo shown at its own shape, use NaturalCover.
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
  crop = true,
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
  /** Crop Cloudinary images around their subject. Off when the image already fits the frame. */
  crop?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden ${rounded} ${tone === "dark" ? "bg-navy-raised" : "bg-slot"} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image
          src={crop && fit === "cover" ? smartCrop(src, ratio) : src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`transition-[scale] duration-500 ease-out group-hover:scale-[1.03] ${fit === "contain" ? "object-contain" : "object-cover"}`}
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
