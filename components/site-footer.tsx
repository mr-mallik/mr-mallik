import localFont from "next/font/local";

import { Icon } from "@/components/icons";
import { EXTERNAL_LINKS, MAILTO_HREF, PROFILE, ROUTES, SITE } from "@/app/constants";

const FOOTER_LINKS = [
  { label: "Research", href: ROUTES.research },
  { label: "Hall of Fame", href: ROUTES.hallOfFame },
  { label: "Cosmokode", href: EXTERNAL_LINKS.cosmokode },
  { label: "GitHub", href: PROFILE.githubUrl },
  { label: "ORCID", href: PROFILE.orcidUrl },
];

/**
 * Brittany Signature by Creatype Studio, for the "signed" mark beside the call
 * to action. Its free licence covers personal use only; commercial use needs
 * a licence from https://creatypestudio.co/brittany-font. Not preloaded, since
 * it only appears at the bottom of the page.
 */
const signature = localFont({
  src: "../app/fonts/BrittanySignature.ttf",
  display: "swap",
  preload: false,
});

/** The dark "Let's talk" band that closes every page. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative mt-16 scroll-mt-4 overflow-hidden bg-navy text-white md:mt-24">
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pt-16 pb-24 sm:px-8 md:pt-24 md:pb-28">
        <h2 className="max-w-[900px] text-[clamp(40px,6vw,88px)] leading-none font-semibold tracking-[-0.03em]">
          Have a decision worth getting right?
        </h2>
        <p className="m-0 max-w-[600px] text-[17px] leading-relaxed text-balance text-on-dark md:text-[19px]">
          Tell me what you’re trying to decide, and I’ll tell you whether I can help.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href={MAILTO_HREF}
            className="inline-flex items-center gap-2.5 rounded-full bg-on-dark px-6 py-4 text-base font-semibold text-ink transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.97] md:px-7 md:py-[18px]"
          >
            <Icon name="mail" size={20} />
            {PROFILE.primaryEmail}
          </a>
          <a
            href={PROFILE.linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#3a4352] px-6 py-4 text-base font-medium text-white transition-colors hover:border-on-dark md:px-7 md:py-[18px]"
          >
            <Icon name="linkedin" size={20} />
            LinkedIn
          </a>
        </div>
        <span
          aria-hidden="true"
          className={`${signature.className} pointer-events-none -mt-4 self-end text-[clamp(56px,7vw,96px)] leading-none whitespace-nowrap text-on-dark/50 select-none -rotate-[8deg] md:absolute md:top-[40%] md:right-8 md:mt-0`}
        >
          mrmallik
        </span>
        <div className="mt-8 flex flex-wrap justify-between gap-4 md:mt-14 border-t border-navy-line pt-6 text-sm text-on-dark-muted">
          <span>
            © {year} {SITE.ownerName}
          </span>
          <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <span key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
