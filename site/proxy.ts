import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const localize = createMiddleware(routing);
const localizeHome = createMiddleware({ ...routing, localePrefix: "always" });

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/") {
    const country = request.headers.get("x-vercel-ip-country")?.trim().toUpperCase();
    const abroad = country && /^[A-Z]{2}$/.test(country) && !["ID", "XX", "ZZ"].includes(country);
    const destination = request.nextUrl.clone();
    destination.pathname = abroad ? "/en" : "/id";
    return NextResponse.redirect(destination, {
      status: 307,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  // Under "as-needed", /id would redirect back to / and override a manual switch.
  return pathname === "/id" || pathname === "/en" ? localizeHome(request) : localize(request);
}

export const config = {
  // Everything except Next.js internals, Vercel internals and files with an extension.
  matcher: "/((?!_next|_vercel|.*\\..*).*)",
};
