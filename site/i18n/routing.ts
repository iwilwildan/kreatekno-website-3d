import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["id", "en"],
  defaultLocale: "id",
  // Only the home page uses a prefix for both languages (see proxy.ts).
  localePrefix: "as-needed",
  // Explicit URLs win over browser preferences. Only "/" uses the visitor's country.
  localeDetection: false,
  // A language choice lives in the URL, never in a cookie.
  localeCookie: false,
  pathnames: {
    "/": "/",
    "/solusi": { id: "/solusi", en: "/solutions" },
    "/solusi/hasil": { id: "/solusi/hasil", en: "/solutions/results" },
    "/solusi/[slug]": { id: "/solusi/[slug]", en: "/solutions/[slug]" },
    "/artikel": { id: "/artikel", en: "/articles" },
    // Article slugs differ per language (content/articles/slugs.ts); LangSwitch translates them.
    "/artikel/[slug]": { id: "/artikel/[slug]", en: "/articles/[slug]" },
    "/tentang": { id: "/tentang", en: "/about" },
    "/kebijakan-privasi": { id: "/kebijakan-privasi", en: "/privacy-policy" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type Pathname = keyof typeof routing.pathnames;
