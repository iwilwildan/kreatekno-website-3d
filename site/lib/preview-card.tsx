import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { displayFont } from "./og";
import { BRAND } from "./site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Section = "solutions" | "articles" | "about" | "privacy";

async function cardData(locale: Locale, section: Section, title?: string) {
  "use cache";
  cacheLife("max");
  const t = await getTranslations({ locale });
  const heading = title ?? t(`pages.${section}.title`);
  const label = title ? t("nav.solutions") : t("home.hero.kicker");
  const [mark, font] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/kreatekno-mark.png")),
    displayFont(`KREATEKNO${label.toUpperCase()}${heading}`),
  ]);
  return { heading, label, markSrc: `data:image/png;base64,${mark.toString("base64")}`, font };
}

export async function previewCard(locale: Locale, section: Section, title?: string) {
  const { heading, label, markSrc, font } = await cardData(locale, section, title);
  return new ImageResponse(
    <div
      style={{
        ...size,
        display: "flex",
        alignItems: "center",
        background: `radial-gradient(circle at 86% 50%, #4536a8, transparent 45%), ${BRAND.navy}`,
        color: "#fffdf6",
        fontFamily: font ? "Bricolage" : "sans-serif",
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", position: "absolute", left: 70, top: 58, fontSize: 32, letterSpacing: 3 }}>
        KREATEKNO
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, marginLeft: 70, marginTop: 54, width: 715 }}>
        <span style={{ fontSize: 28, color: BRAND.cyan, letterSpacing: 3 }}>{label.toUpperCase()}</span>
        <span style={{ fontSize: heading.length > 40 ? 62 : 74, lineHeight: 1.06, letterSpacing: -1.5 }}>
          {heading}
        </span>
      </div>
      <div style={{ display: "flex", position: "absolute", right: 46, width: 340, height: 340 }}>
        {[340, 440, 540, 640].map((diameter) => (
          <div
            key={diameter}
            style={{
              position: "absolute",
              width: diameter,
              height: diameter,
              top: (340 - diameter) / 2,
              left: (340 - diameter) / 2,
              borderRadius: "50%",
              border: "2px solid #bdb3ff",
              opacity: diameter === 340 ? 1 : 0.16,
              backgroundColor: diameter === 340 ? "#f3f4ff" : "transparent",
            }}
          />
        ))}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} width={254} height={254} style={{ margin: 43 }} alt="" />
      </div>
    </div>,
    { ...size, fonts: font ? [{ name: "Bricolage", data: font, weight: 700, style: "normal" }] : undefined },
  );
}
