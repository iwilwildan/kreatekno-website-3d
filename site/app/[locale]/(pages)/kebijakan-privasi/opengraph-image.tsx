import { routing, type Locale } from "@/i18n/routing";
import { previewCard } from "@/lib/preview-card";

export { contentType, size } from "@/lib/preview-card";
export const alt = "Kreatekno · Kebijakan Privasi / Privacy Policy";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: Locale }> }) {
  return previewCard((await params).locale, "privacy");
}
