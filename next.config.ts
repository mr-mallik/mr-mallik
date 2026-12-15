import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  experimental: {
    // Crossfade between pages with the browser View Transitions API.
    viewTransition: true,
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  // Old URLs from the 2026 site, kept alive for search engines and shared links.
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/blogs", destination: "/writing", permanent: true },
      { source: "/blogs/:slug", destination: "/writing/:slug", permanent: true },
      { source: "/publications", destination: "/research#publications", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/resume", destination: "/about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
