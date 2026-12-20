import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Keep all home links (including the language switch and SEO URLs) out of the country redirect.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation({
  ...routing,
  pathnames: { ...routing.pathnames, "/": { id: "/id", en: "/" } },
});
