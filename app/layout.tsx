import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Raleway } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";
import { PROFILE, SITE } from "@/app/constants";
import { ScrollToTop } from "@/components/scroll-to-top";
import {
  buildCosmokodeJsonLd,
  buildPersonJsonLd,
  buildWebSiteJsonLd,
  DEFAULT_OG_IMAGE_PATH,
  sanitizeJsonLd,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
} from "@/app/seo";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Code only: inline code chips and code blocks in articles.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.websiteUrl),
  title: {
    default: `${SITE.ownerName} | Explainable AI researcher and engineer`,
    template: `%s | ${SITE.ownerName}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE.brandName,
  category: "portfolio",
  authors: [{ name: SITE.ownerName, url: PROFILE.websiteUrl }],
  creator: SITE.ownerName,
  publisher: SITE.ownerName,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: PROFILE.websiteUrl,
    siteName: SITE.ownerName,
    locale: "en_GB",
    title: SITE.ownerName,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE_PATH, alt: `${SITE.ownerName} portfolio and research profile`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: PROFILE.twitterHandle,
    creator: PROFILE.twitterHandle,
    title: SITE.ownerName,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_PATH],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${raleway.variable} ${jetbrainsMono.variable} antialiased`}>
      <head>
        {[buildWebSiteJsonLd(), buildPersonJsonLd(), buildCosmokodeJsonLd()].map((data, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(data) }} />
        ))}
      </head>
      <body className="min-h-dvh bg-white text-ink">
        {children}
        <ScrollToTop />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
