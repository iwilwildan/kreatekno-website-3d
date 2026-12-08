import type { ComponentProps } from "react";
import type { Link } from "@/i18n/navigation";

type Href = ComponentProps<typeof Link>["href"];

/** Main navigation, in the header and the footer's page list. */
export const NAV_ITEMS = [
  { key: "solutions", href: "/solusi" },
  { key: "articles", href: "/artikel" },
  { key: "about", href: "/tentang" },
] as const satisfies ReadonlyArray<{ key: string; href: Href }>;
