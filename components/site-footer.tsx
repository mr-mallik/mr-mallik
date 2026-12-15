import { EXTERNAL_LINKS, MAILTO_HREF, PROFILE, ROUTES, SITE } from "@/app/constants";

const FOOTER_LINKS = [
  { label: "Research", href: ROUTES.research },
  { label: "Cosmokode", href: EXTERNAL_LINKS.cosmokode },
  { label: "GitHub", href: PROFILE.githubUrl },
  { label: "ORCID", href: PROFILE.orcidUrl },
];

/** The dark "Let's talk" band that closes every page. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="mt-16 scroll-mt-4 sm:mt-24 bg-navy text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pt-16 pb-10 sm:px-8 sm:pb-12 sm:pt-28">
        <h2 className="max-w-[900px] text-[clamp(40px,6vw,88px)] leading-none font-semibold tracking-[-0.03em]">
          Have a decision worth getting right?
        </h2>
        <div className="flex flex-wrap gap-3.5">
          <a
            href={MAILTO_HREF}
            className="rounded-full bg-on-dark px-6 py-4 sm:px-7 sm:py-[18px] text-base font-semibold text-ink transition-opacity hover:opacity-90"
          >
            {PROFILE.primaryEmail}
          </a>
          <a
            href={PROFILE.linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#3a4352] px-6 py-4 sm:px-7 sm:py-[18px] text-base font-medium text-white transition-colors hover:border-on-dark"
          >
            LinkedIn
          </a>
        </div>
        <div className="mt-8 flex flex-wrap sm:mt-14 justify-between gap-4 border-t border-navy-line pt-6 text-sm text-on-dark-muted">
          <span>
            {SITE.ownerName} · Huddersfield, UK · From Goa, India · © {year}
          </span>
          <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-2">
            {FOOTER_LINKS.map((link, index) => (
              <span key={link.label}>
                {index > 0 && <span aria-hidden="true">· </span>}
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
