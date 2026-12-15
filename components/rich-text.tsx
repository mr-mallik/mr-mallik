import Image from "next/image";
import type { ReactNode } from "react";

import type { RichDoc, RichMark, RichNode } from "@/lib/cms";

/**
 * Renders CMS One rich text (TipTap JSON) in the Editorial Ink reading style.
 * Unknown node types fall back to rendering their children, so new block
 * types in the editor degrade to plain text instead of disappearing.
 */
export function RichText({ doc, className = "" }: { doc: RichDoc | null; className?: string }) {
  if (!doc || doc.content.length === 0) return null;
  return <div className={`flex flex-col gap-6 ${className}`}>{fixHeadingOrder(doc.content).map((node, i) => renderBlock(node, i))}</div>;
}

/**
 * The page title is the only h1, so body headings must start at h2. A sub-heading
 * that comes before any section heading is promoted, so levels never skip.
 */
function fixHeadingOrder(nodes: RichNode[]): RichNode[] {
  let seenSection = false;
  return nodes.map((node) => {
    if (node.type !== "heading") return node;
    const level = Number(node.attrs?.level ?? 2);
    if (level <= 2) {
      seenSection = true;
      return node;
    }
    return seenSection ? node : { ...node, attrs: { ...node.attrs, level: 2 } };
  });
}

function safeHref(href: unknown): string | null {
  if (typeof href !== "string") return null;
  const value = href.trim();
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(value)) return value;
  return null;
}

function applyMark(mark: RichMark, child: ReactNode, key: number): ReactNode {
  switch (mark.type) {
    case "bold":
    case "strong":
      return <strong key={key} className="font-semibold text-ink">{child}</strong>;
    case "italic":
    case "em":
      return <em key={key}>{child}</em>;
    case "underline":
      return <u key={key}>{child}</u>;
    case "strike":
      return <s key={key}>{child}</s>;
    case "code":
      return (
        <code key={key} className="rounded-md bg-accent-tint px-2 py-0.5 font-mono text-[0.82em] text-accent-text">
          {child}
        </code>
      );
    case "link": {
      const href = safeHref(mark.attrs?.href);
      if (!href) return child;
      const external = /^https?:/i.test(href);
      return (
        <a
          key={key}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="font-medium text-accent-text underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        >
          {child}
        </a>
      );
    }
    default:
      return child;
  }
}

function renderInline(nodes: RichNode[] | undefined): ReactNode[] {
  return (nodes ?? []).map((node, i) => {
    if (node.type === "hardBreak") return <br key={i} />;
    if (node.type !== "text") return <span key={i}>{renderInline(node.content)}</span>;
    let out: ReactNode = node.text ?? "";
    (node.marks ?? []).forEach((mark, m) => {
      out = applyMark(mark, out, m);
    });
    return <span key={i}>{out}</span>;
  });
}

const bodyText = "m-0 text-[18px] leading-[1.8] text-body sm:text-[19px]";

function renderListItem(item: RichNode, i: number): ReactNode {
  // A list item usually holds one paragraph; render paragraphs inline and nest lists.
  return (item.content ?? []).map((child, j) =>
    child.type === "paragraph" ? (
      <p key={`${i}-${j}`} className={`${bodyText} [&+p]:mt-2`}>
        {renderInline(child.content)}
      </p>
    ) : (
      renderBlock(child, j)
    ),
  );
}

function renderBlock(node: RichNode, key: number): ReactNode {
  switch (node.type) {
    case "paragraph": {
      if (!node.content || node.content.length === 0) return null;
      return <p key={key} className={bodyText}>{renderInline(node.content)}</p>;
    }
    case "heading": {
      const level = Number(node.attrs?.level ?? 2);
      const id = typeof node.attrs?.id === "string" ? node.attrs.id : undefined;
      if (level <= 2) {
        return (
          <h2 key={key} id={id} className="mt-6 mb-0 scroll-mt-8 text-[30px] leading-tight font-bold tracking-[-0.015em] text-ink first:mt-0">
            {renderInline(node.content)}
          </h2>
        );
      }
      return (
        <h3 key={key} id={id} className="mt-3 mb-0 scroll-mt-8 text-[22px] leading-snug font-semibold text-ink">
          {renderInline(node.content)}
        </h3>
      );
    }
    case "blockquote":
      return (
        <blockquote key={key} className="my-2 border-l-[3px] border-accent py-1 pl-7 text-[24px] leading-[1.4] font-semibold text-ink italic sm:text-[27px] [&_p]:text-inherit [&_p]:leading-[inherit]">
          {(node.content ?? []).map((child, i) =>
            child.type === "paragraph" ? <p key={i} className="m-0">{renderInline(child.content)}</p> : renderBlock(child, i),
          )}
        </blockquote>
      );
    case "bulletList":
      return (
        <ul key={key} className="m-0 flex list-none flex-col gap-3 p-0">
          {(node.content ?? []).map((item, i) => (
            <li key={i} className="relative pl-6 before:absolute before:top-[0.8em] before:left-1 before:size-1.5 before:rounded-full before:bg-accent">
              {renderListItem(item, i)}
            </li>
          ))}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key} className="rich-ol m-0 list-none border-t border-line p-0">
          {(node.content ?? []).map((item, i) => (
            <li key={i} className="flex gap-[18px] border-b border-line py-[18px]">
              <div className="flex min-w-0 flex-1 flex-col gap-3">{renderListItem(item, i)}</div>
            </li>
          ))}
        </ol>
      );
    case "codeBlock":
    case "code_block":
      return (
        <pre key={key} tabIndex={0} className="m-0 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-2xl bg-navy p-6 font-mono text-[14px] leading-relaxed text-[#e4e7ec]">
          <code>{node.content?.map((c) => c.text ?? "").join("")}</code>
        </pre>
      );
    case "image": {
      const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
      if (!src) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      const caption = typeof node.attrs?.title === "string" ? node.attrs.title : "";
      return (
        <figure key={key} className="m-0 flex flex-col gap-3">
          <Image
            src={src}
            alt={alt}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 720px, 100vw"
            // Only Cloudinary is allowed for optimisation; other hosts are served as-is.
            unoptimized={!src.startsWith("https://res.cloudinary.com/")}
            className="h-auto w-full rounded-2xl bg-slot"
          />
          {caption && <figcaption className="text-sm text-muted">{caption}</figcaption>}
        </figure>
      );
    }
    case "horizontalRule":
      return <hr key={key} className="my-4 border-0 border-t border-line" />;
    default:
      return node.content ? <div key={key} className="flex flex-col gap-6">{node.content.map(renderBlock)}</div> : null;
  }
}
