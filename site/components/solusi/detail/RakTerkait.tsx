"use client";

import { SOLUSI } from "@/content/solusi";
import type { SolusiLocale, SolusiSlug } from "@/content/solusi/schema";
import { TIM } from "@/content/solusi/taksonomi";
import { RakBox } from "../RakBox";
import { RakTrack } from "../RakTrack";

/** One catalogue tier with a compact frame and each solution in its own team's colour. */
export function RakTerkait({
  slugs,
  locale,
  labels,
}: {
  slugs: SolusiSlug[];
  locale: SolusiLocale;
  labels: { shelf: string; previous: string; next: string };
}) {
  const href = (slug: string) => (locale === "id" ? `/solusi/${slug}` : `/en/solutions/${slug}`);
  const items = slugs.map((slug) => SOLUSI.find((s) => s.slug === slug)!).filter(Boolean);
  return (
    <div className="etalase is-mini">
      <div className="counter">
        <div className="frame">
          <div className="tiers">
            <div className="tier">
              <RakTrack previous={labels.previous} next={labels.next}>
                {items.map((solution) => (
                  <RakBox
                    key={solution.slug}
                    solution={solution}
                    locale={locale}
                    href={href(solution.slug)}
                    color={TIM.find((team) => team.id === solution.tim[0])?.color ?? "#CDB8F8"}
                  />
                ))}
              </RakTrack>
              <div className="plank">
                <span>{labels.shelf}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="plinth" />
    </div>
  );
}
