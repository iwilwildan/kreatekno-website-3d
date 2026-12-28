import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { ARTICLE_SLUGS } from "./content/articles/slugs";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Long-form content (articles, privacy policy) lives in content/**/*.mdx and is imported as modules, not routes,
// so pageExtensions stays as is. No remark/rehype plugins: metadata is an `export const meta` checked with zod.
const withMDX = createMDX({});

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    // List previews share the same path depth as detail pages.
    const detail = ":slug((?!opengraph-image(?:-|$))[^/]+)";
    // Resolve mixed slugs before folder aliases so even prefixed links take one hop.
    const articles = Object.values(ARTICLE_SLUGS).flatMap(({ id, en }: { id: string; en: string }) =>
      id === en
        ? []
        : [
            { source: `/artikel/${en}`, destination: `/artikel/${id}` },
            { source: `/en/articles/${id}`, destination: `/en/articles/${en}` },
            { source: `/id/artikel/${en}`, destination: `/artikel/${id}` },
            { source: `/en/artikel/${id}`, destination: `/en/articles/${en}` },
          ],
    );
    return [
      ...articles,
      // Match the permanent legacy redirect on the production domain.
      { source: "/about", destination: "/tentang" },
      { source: "/id", destination: "/" },
      { source: "/id/solusi", destination: "/solusi" },
      { source: `/id/solusi/${detail}`, destination: "/solusi/:slug" },
      { source: "/id/artikel", destination: "/artikel" },
      { source: `/id/artikel/${detail}`, destination: "/artikel/:slug" },
      { source: "/id/tentang", destination: "/tentang" },
      { source: "/id/kebijakan-privasi", destination: "/kebijakan-privasi" },
      { source: "/en/solusi", destination: "/en/solutions" },
      { source: "/en/solusi/hasil", destination: "/en/solutions/results" },
      { source: `/en/solusi/${detail}`, destination: "/en/solutions/:slug" },
      { source: "/en/artikel", destination: "/en/articles" },
      { source: `/en/artikel/${detail}`, destination: "/en/articles/:slug" },
      { source: "/en/tentang", destination: "/en/about" },
      { source: "/en/kebijakan-privasi", destination: "/en/privacy-policy" },
    ].map((rule) => ({ ...rule, permanent: true }));
  },
  experimental: {
    cpus: 2,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(withMDX(nextConfig));
