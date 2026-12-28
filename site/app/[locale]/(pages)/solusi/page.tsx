import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import { SolusiPage } from "@/components/solusi/SolusiPage";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta.solutions");
  return pageMetadata({
    locale: await getLocale(),
    href: "/solusi",
    title: t("title"),
    description: t("description"),
  });
}

export default async function SolutionsPage() {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <>
      <SolusiPage />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("legal.home"), url: absoluteUrl(locale, "/") },
          { name: t("pages.solutions.title"), url: absoluteUrl(locale, "/solusi") },
        ])}
      />
    </>
  );
}
