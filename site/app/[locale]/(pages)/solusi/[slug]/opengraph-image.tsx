import { notFound } from "next/navigation";
import { SOLUSI } from "@/content/solusi";
import { routing, type Locale } from "@/i18n/routing";
import { previewCard } from "@/lib/preview-card";

export { contentType, size } from "@/lib/preview-card";
export const alt = "Kreatekno · Solusi / Solutions";

export function generateStaticParams() {
  // Image handlers need both dynamic segments to be prerendered.
  return routing.locales.flatMap((locale) => SOLUSI.map(({ slug }) => ({ locale, slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const solution = SOLUSI.find((item) => item.slug === slug);
  if (!solution) notFound();
  return previewCard(locale, "solutions", (solution[locale] ?? solution.id).title);
}
