import Image from "next/image";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";

import { MAILTO_HREF, PROFILE, ROUTES, SITE } from "@/app/constants";
import { buildWebPageJsonLd, createPageMetadata, DEFAULT_OG_IMAGE_PATH, sanitizeJsonLd } from "@/app/seo";
import { Icon, type IconName } from "@/components/icons";
import { IconLabel, JsonLd } from "@/components/ui";
import { buildContactVcard } from "@/lib/vcard";

const DESCRIPTION = `Contact details and links for ${SITE.ownerName}: email, LinkedIn, YouTube and website.`;

export const metadata = createPageMetadata({
  title: "Links",
  description: DESCRIPTION,
  path: ROUTES.links,
  keywords: ["Gulger Mallik links", "mrmallik", "contact", "link in bio"],
});

// Scanning the code offers to save the contact; compact so it stays scannable.
const qrVcard = buildContactVcard({ compact: true });

const LINKS: Array<{ label: string; detail: string; href: string; icon: IconName; external?: boolean }> = [
  { label: "Email", detail: PROFILE.primaryEmail, href: MAILTO_HREF, icon: "mail" },
  { label: "Work email", detail: PROFILE.workEmail, href: `mailto:${PROFILE.workEmail}`, icon: "briefcase" },
  { label: "LinkedIn", detail: PROFILE.linkedInDisplay, href: PROFILE.linkedInUrl, icon: "linkedin", external: true },
  { label: "Website", detail: PROFILE.websiteLabel, href: ROUTES.home, icon: "globe" },
  { label: "YouTube", detail: PROFILE.youtubeDisplay, href: PROFILE.youTubeUrl, icon: "youtube", external: true },
];

export default function LinksPage() {
  return (
    <main className="flex min-h-dvh justify-center bg-white px-5 py-12 sm:py-16">
      <JsonLd
        data={sanitizeJsonLd(
          buildWebPageJsonLd({ title: `Links | ${SITE.ownerName}`, description: DESCRIPTION, path: ROUTES.links, image: DEFAULT_OG_IMAGE_PATH, type: "ProfilePage" }),
        )}
      />
      <div className="flex w-full max-w-md flex-col items-center">
        <Image
          src={PROFILE.headshot}
          alt={`${SITE.ownerName}, headshot`}
          width={192}
          height={192}
          priority
          className="size-28 rounded-full object-cover ring-4 ring-accent-tint"
        />
        <h1 className="mt-6 mb-0 text-[28px] font-semibold tracking-[-0.01em]">
          {SITE.ownerName}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-2 mb-0 text-center text-[15px] text-muted">
          PhD researcher at the {PROFILE.affiliationName}
          <br />
          Co-founder of Cosmokode
        </p>

        <a
          href={ROUTES.contactCard}
          className="mt-9 flex w-full items-center justify-center gap-2.5 rounded-full bg-navy px-6 py-4 text-[15px] font-medium text-white transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97]"
        >
          <Icon name="card" size={18} />
          Save contact
        </a>

        <ul className="m-0 mt-4 flex w-full list-none flex-col gap-3 p-0">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-line px-4 py-3.5 transition-colors hover:border-accent hover:bg-accent-tint/50"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink group-hover:text-accent">
                  <Icon name={link.icon} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[15px] font-semibold">{link.label}</span>
                  <span className="truncate text-sm text-muted">{link.detail}</span>
                </span>
                <Icon name="arrowUpRight" size={16} className="shrink-0 text-muted group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>

        <figure className="m-0 mt-10 flex flex-col items-center gap-3">
          <div className="rounded-2xl border border-line p-4">
            <QRCodeSVG value={qrVcard} size={148} fgColor="#0c1633" level="M" title={`Contact card for ${SITE.ownerName}`} />
          </div>
          <figcaption className="text-sm text-muted">Scan to save my contact</figcaption>
        </figure>

        <Link href={ROUTES.home} className="mt-10 text-sm font-semibold text-accent-text hover:underline">
          <IconLabel>{PROFILE.websiteLabel}</IconLabel>
        </Link>
      </div>
    </main>
  );
}
