import SiteNotFound from "@/app/(site)/not-found";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

// Unmatched URLs render outside the (site) layout, so add the chrome here.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <SiteNotFound />
      </main>
      <SiteFooter />
    </>
  );
}
