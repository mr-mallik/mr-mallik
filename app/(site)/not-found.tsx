import Link from "next/link";

import { ROUTES } from "@/app/constants";
import { PageIntro, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <title>Page not found | Gulger Mallik</title>
      <PageIntro
        eyebrow="404"
        title="This page took a different decision."
        lede="It may have moved in the redesign. Try one of these instead."
      />
      <Container className="flex flex-wrap gap-3">
        {[
          { label: "Work", href: ROUTES.work },
          { label: "Research", href: ROUTES.research },
          { label: "Writing", href: ROUTES.writing },
          { label: "About", href: ROUTES.about },
        ].map((link) => (
          <Link key={link.href} href={link.href} className="rounded-full border border-line-strong px-6 py-3.5 font-medium hover:border-ink">
            {link.label}
          </Link>
        ))}
      </Container>
    </>
  );
}
