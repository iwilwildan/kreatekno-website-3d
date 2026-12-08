import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties, ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import { CLIENTS } from "@/lib/clients";
import { aboutPageJsonLd, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import { COMPANY, OFFICE_ADDRESS } from "@/lib/site";
import { MuseumCanvas } from "./MuseumCanvas";
import { MuseumLift } from "./MuseumLift";
import "./about.css";

/** The museum's labels and signs use the same mono face as the library (/artikel). */
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

/** Company Profile Kreatekno 2026 (Sekilas, Visi Misi & Nilai, Layanan, Tim, Lampiran Legalitas). */
const FACT_ROWS = ["entity", "brand", "legal", "seat", "area", "field"] as const;
const LEGAL = [
  { key: "pt", color: "#9f0ed6" },
  { key: "oss", color: "#23897e" },
  { key: "tax", color: "#2f4f8a" },
] as const;
const VALUES = ["honest", "guide", "grow", "near", "share"] as const;
/** Pedestal heights under the five value plaques: a low-high-low row, as in the museum reference. */
const PEDESTALS = [36, 60, 84, 60, 36];
const SERVICES = [
  { key: "agent", color: "#8a5cc8" },
  { key: "strategy", color: "#2f4f8a" },
  { key: "build", color: "#23897e" },
  { key: "training", color: "#e8641f" },
] as const;
const STEPS = ["talk", "map", "build", "launch"] as const;
/** Group photo from the Company Profile (page 9), left to right as seated: Wildan, Riandi (standing), Heru. */
const TEAM_PHOTO = { src: "/team/tim-kreatekno.webp", width: 1600, height: 900 };
const TEAM = [
  { key: "wildan", name: "Wildan Adli" },
  { key: "riandi", name: "Riandi Darman" },
  { key: "heru", name: "Heru Nuraditya", founder: true },
] as const;

/** Anchors of the floors, per locale (the lift links to them). */
const FLOOR_IDS = {
  id: { balcony: "balkon", 4: "lantai-4", 3: "lantai-3", 2: "lantai-2", 1: "lantai-1", lobby: "lobi" },
  en: { balcony: "balcony", 4: "floor-4", 3: "floor-3", 2: "floor-2", 1: "floor-1", lobby: "lobby" },
} as const;
type FloorKey = "4" | "3" | "2" | "1" | "lobby";

/** A spotlit exhibit: the lamp on the ceiling and its cone of light behind the object. */
function Exhibit({
  labelledBy,
  className = "",
  children,
}: {
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mu-ex ${className}`} role="group" aria-labelledby={labelledBy}>
      <span className="mu-cone" aria-hidden />
      <span className="mu-fix" aria-hidden />
      {children}
    </div>
  );
}

/** The museum check badge on the framed legal documents. */
function Seal({ color }: { color: string }) {
  return (
    <svg width="44" height="44" viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="18" fill={color} />
      <circle cx="20" cy="20" r="13" fill="none" stroke="#f3dc78" strokeWidth="1.5" strokeDasharray="2 3" />
      <path
        d="M13 20l5 5 9-10"
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * About as the Kreatekno Museum (Museum M1, docs/plans/tentang/PLAN-MUSEUM.md): Wildan the museum guard greets
 * from the balcony (CSS until the first 3D frame), then the visitor goes down floor by floor:
 * 4 overview and why, 3 legal and team, 2 vision, mission and values, 1 services and how we work, the lobby with
 * clients, office and the closing call to action. The copy is pages.about; the lift (MuseumLift) jumps between floors.
 */
export async function AboutPage() {
  const locale = await getLocale();
  const t = await getTranslations("pages.about");
  const tm = await getTranslations("pages.about.museum");
  const tHome = await getTranslations("home");
  const tLegal = await getTranslations("legal");
  const tCta = await getTranslations("cta");
  const city = `${COMPANY.address.addressLocality}, ${COMPANY.address.addressRegion} ${COMPANY.address.postalCode}`;
  const ids = FLOOR_IDS[locale === "en" ? "en" : "id"];

  const floor = (key: FloorKey, children: ReactNode, className = "") => {
    const isLobby = key === "lobby";
    const label = isLobby ? tm("lobby") : tm("floor");
    const mark = isLobby ? "L" : key;
    return (
      <section id={ids[key]} className={`mu-floor ${className}`} data-floor={ids[key]} aria-label={tm(`floors.${key}`)}>
        <div className="mu-ceil" aria-hidden />
        <div className="mu-room">
          <p className="mu-lvl" aria-hidden>
            {label.toUpperCase()}
            <span>{mark}</span>
          </p>
          {children}
        </div>
        {isLobby ? (
          <div className="mu-ground" aria-hidden />
        ) : (
          <div className="mu-slab" aria-hidden>
            <b>
              {label.toUpperCase()} {mark}
            </b>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className={`museum ${mono.variable}`}>
      <section id={ids.balcony} className="mu-hero" data-floor={ids.balcony} aria-labelledby="mu-h1">
        <div className="mu-scene no3d" role="img" aria-label={tm("stage")}>
          <div className="mu-lamp" aria-hidden />
          <div className="mu-banner is-blue" aria-hidden />
          <div className="mu-banner is-green" aria-hidden />
          <p className="mu-sign" aria-hidden>
            KREATEKNO<span>{tm("sign")}</span>
          </p>
          <div className="mu-wil" data-wildan aria-hidden>
            <i className="w-body" />
            <i className="w-tee" />
            <i className="w-lan is-left" />
            <i className="w-lan is-right" />
            <i className="w-card" />
            <i className="w-clip" />
            <i className="w-hand is-clip" />
            <i className="w-arm">
              <i className="w-hand">
                <i className="w-pen" />
              </i>
            </i>
            <i className="w-neck" />
            <i className="w-head">
              <i className="w-ear is-left" />
              <i className="w-ear is-right" />
              <i className="w-face" />
              <i className="w-hair is-cap" />
              <i className="w-hair is-quiff" />
              <i className="w-hair is-fade-left" />
              <i className="w-hair is-fade-right" />
              <i className="w-brow is-left" />
              <i className="w-brow is-right" />
              <i className="w-eye is-left" />
              <i className="w-eye is-right" />
              <i className="w-mouth" />
              <i className="w-beard" />
            </i>
          </div>
          <div className="mu-rail" aria-hidden>
            <i className="mu-rail-lip" />
          </div>
        </div>
        <MuseumCanvas label={tm("sign")} />
        <div className="mu-copy">
          <p className="mu-km">{t("story.title")}</p>
          <h1 id="mu-h1">{t("story.subtitle")}</h1>
          <p className="mu-lead">{t("story.p1")}</p>
          <WhatsAppButton section="about-hero" className="mu-hero-cta" />
        </div>
        <a className="mu-hint" href={`#${ids[4]}`} aria-label={tm("down")}>
          <ArrowDown aria-hidden weight="bold" />
        </a>
      </section>

      <MuseumLift
        label={tm("lift")}
        floors={[
          { id: ids.balcony, mark: "balcony", label: tm("balcony") },
          { id: ids[4], mark: "4", label: tm("floors.4") },
          { id: ids[3], mark: "3", label: tm("floors.3") },
          { id: ids[2], mark: "2", label: tm("floors.2") },
          { id: ids[1], mark: "1", label: tm("floors.1") },
          { id: ids.lobby, mark: "L", label: tm("floors.lobby") },
        ]}
      />

      {floor(
        "4",
        <>
          <Exhibit labelledBy="mu-glance">
            <h2 id="mu-glance" className="sr-only">
              {t("story.title")}
            </h2>
            <div className="mu-wsign about-reveal">
              <p>{t("story.p2")}</p>
            </div>
            <div className="mu-vitrin">
              <dl className="mu-plaques">
                {FACT_ROWS.map((row) => (
                  <div key={row}>
                    <dt>{t(`story.facts.${row}.label`)}</dt>
                    <dd>{t(`story.facts.${row}.value`)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mu-base" aria-hidden />
          </Exhibit>
          <Exhibit labelledBy="mu-why">
            <div className="mu-poster about-reveal">
              <h2 id="mu-why" className="mu-km">
                {t("story.why.title")}
              </h2>
              <p className="mu-stat">{t("story.why.stat")}</p>
              <p>{t("story.why.statBody")}</p>
              <hr />
              <p>{t("story.why.body")}</p>
            </div>
            <div className="mu-bench" aria-hidden />
          </Exhibit>
        </>,
      )}

      {floor(
        "3",
        <>
          <Exhibit labelledBy="mu-legal">
            <div className="mu-title is-center">
              <h2 id="mu-legal">{t("story.legalTitle")}</h2>
            </div>
            <div className="mu-vitrin">
              <ul className="mu-docs">
                {LEGAL.map(({ key, color }) => (
                  <li key={key} className="mu-frame about-reveal">
                    <div className="mu-doc">
                      <Seal color={color} />
                      <h3>{t(`story.legalItems.${key}.title`)}</h3>
                      <p>{t(`story.legalItems.${key}.body`)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mu-base" aria-hidden />
          </Exhibit>
          <Exhibit labelledBy="mu-team">
            <div className="mu-title is-center">
              <h2 id="mu-team">{t("team.title")}</h2>
              <p>{t("team.intro")}</p>
            </div>
            <figure className="mu-frame mu-photo">
              <Image
                src={TEAM_PHOTO.src}
                alt={t("team.photoAlt")}
                width={TEAM_PHOTO.width}
                height={TEAM_PHOTO.height}
                sizes="(min-width: 960px) 852px, calc(100vw - 60px)"
              />
            </figure>
            <ul className="mu-stands">
              {TEAM.map((member) => (
                <li key={member.key} className="mu-stand about-reveal">
                  <p className="mu-km">{t(`team.${member.key}.position`)}</p>
                  <h3>{member.name}</h3>
                  <p className="mu-role">{t(`team.${member.key}.role`)}</p>
                  <p>{t(`team.${member.key}.bio`)}</p>
                </li>
              ))}
            </ul>
            <div className="mu-plinth" aria-hidden />
          </Exhibit>
        </>,
      )}

      {floor(
        "2",
        <>
          <Exhibit labelledBy="mu-belief">
            <div className="mu-title is-center">
              <p className="mu-km">{t("belief.kicker")}</p>
              <h2 id="mu-belief">{t("belief.title")}</h2>
              <p>{t("belief.body")}</p>
            </div>
            <div className="mu-stones">
              <div className="mu-stone about-reveal">
                <h3 className="mu-km">{t("belief.vision.label")}</h3>
                <p>{t("belief.vision.body")}</p>
              </div>
              <div className="mu-stone about-reveal">
                <h3 className="mu-km">{t("belief.mission.label")}</h3>
                <p>{t("belief.mission.body")}</p>
                <ul>
                  {(t.raw("belief.mission.points") as string[]).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mu-plinth is-flush" aria-hidden />
          </Exhibit>
          <Exhibit labelledBy="mu-values">
            <div className="mu-title is-center">
              <h3 id="mu-values" className="mu-values-title">
                {t("belief.valuesTitle")}
              </h3>
            </div>
            <ol className="mu-vals">
              {VALUES.map((key, index) => (
                <li key={key} className="about-reveal">
                  <div className="mu-plq">
                    <b aria-hidden>{String(index + 1).padStart(2, "0")}</b>
                    <h4>{t(`belief.${key}.title`)}</h4>
                    <p>{t(`belief.${key}.body`)}</p>
                  </div>
                  <div className="mu-ped" style={{ height: PEDESTALS[index] }} aria-hidden />
                </li>
              ))}
            </ol>
          </Exhibit>
        </>,
      )}

      {floor(
        "1",
        <>
          <Exhibit labelledBy="mu-services">
            <div className="mu-title is-center">
              <p className="mu-km">{t("services.kicker")}</p>
              <h2 id="mu-services">{t("services.title")}</h2>
              <p>{t("services.intro")}</p>
            </div>
            <div className="mu-cases">
              {SERVICES.map(({ key, color }, index) => (
                <article
                  key={key}
                  className="mu-case about-reveal"
                  style={{ "--c": color } as CSSProperties}
                  aria-labelledby={`mu-svc-${key}`}
                >
                  <div className={`mu-obj is-${key}`} aria-hidden>
                    <i />
                    <i />
                  </div>
                  <div className="mu-card">
                    {index === 0 && <p className="mu-tag">{t("services.main")}</p>}
                    <h3 id={`mu-svc-${key}`}>{t(`services.${key}.title`)}</h3>
                    <p>{t(`services.${key}.body`)}</p>
                    <ul>
                      {(t.raw(`services.${key}.items`) as string[]).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="mu-actions">
              <Link href="/solusi" className="btn btn-line text-white">
                {tCta("solutions")}
                <ArrowUpRight aria-hidden weight="bold" className="size-[18px]" />
              </Link>
            </p>
          </Exhibit>
          <Exhibit labelledBy="mu-process">
            <div className="mu-title is-center">
              <p className="mu-km">{tHome("journey.kicker")}</p>
              <h2 id="mu-process">{tHome("journey.title")}</h2>
            </div>
            <ol className="mu-steps">
              {STEPS.map((step, index) => (
                <li key={step} className="about-reveal">
                  <span className="mu-n" aria-hidden>
                    {index + 1}
                  </span>
                  <h3>{tHome(`journey.${step}.title`)}</h3>
                  <p>{tHome(`journey.${step}.body`)}</p>
                </li>
              ))}
            </ol>
          </Exhibit>
        </>,
      )}

      {floor(
        "lobby",
        <>
          <Exhibit labelledBy="mu-trusted">
            <div className="mu-title is-center">
              <h2 id="mu-trusted">{tHome("about.trusted")}</h2>
              <p>{t("trusted.body")}</p>
            </div>
            <ul className="mu-lwall">
              {CLIENTS.map((client) => (
                <li key={client.name}>
                  <Image src={client.src} alt="" width={client.width} height={client.height} sizes="150px" />
                  <span>{client.name}</span>
                </li>
              ))}
            </ul>
          </Exhibit>
          <div className="mu-ex mu-exit">
            <div className="mu-wood about-reveal">
              <h2 id="mu-office">{t("office.title")}</h2>
              <p>{t("office.body")}</p>
              <p className="mu-km">{t("office.address")}</p>
              <address>
                {COMPANY.legalName}
                <br />
                {OFFICE_ADDRESS ? `${OFFICE_ADDRESS}, ${city}` : city}
                {!OFFICE_ADDRESS && <span className="mu-pending"> ({tLegal("addressPending")})</span>}
              </address>
            </div>
            <div className="mu-door" aria-hidden>
              <div>
                <i />
                <i />
                <i />
              </div>
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </>,
        "is-lobby",
      )}

      <section className="mu-cta" aria-labelledby="mu-cta">
        <h2 id="mu-cta">{t("cta.title")}</h2>
        <p>{t("cta.body")}</p>
        <div className="mu-cta-row">
          <WhatsAppButton section="about-cta" />
          <Link href="/solusi" className="btn btn-line text-white">
            {tCta("solutions")}
            <ArrowUpRight aria-hidden weight="bold" className="size-[18px]" />
          </Link>
        </div>
      </section>

      <JsonLd
        data={aboutPageJsonLd({
          locale,
          name: t("title"),
          description: t("lead"),
          founders: TEAM.filter((m) => "founder" in m).map((m) => ({
            name: m.name,
            jobTitle: t(`team.${m.key}.role`),
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: tLegal("home"), url: absoluteUrl(locale, "/") },
          { name: t("title"), url: absoluteUrl(locale, "/tentang") },
        ])}
      />
    </div>
  );
}
