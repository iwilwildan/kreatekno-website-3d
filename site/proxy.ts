import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const localize = createMiddleware(routing);
// Only HTML and the sitemap know the translated article slug. Automatic Link
// headers would advertise the source slug under the other language's folder.
const localizeArticle = createMiddleware({ ...routing, alternateLinks: false });

export default function proxy(request: NextRequest) {
  const article = /^\/(?:artikel|en\/articles)\/[^/]+$/.test(request.nextUrl.pathname);
  return article ? localizeArticle(request) : localize(request);
}

export const config = {
  // Generated OG images use Next's internal locale and folder names.
  matcher: "/((?!_next|_vercel|.*\\..*|(?:id|en)/(?:[^/]+/)*opengraph-image(?:-[^/]+)?$).*)",
};
