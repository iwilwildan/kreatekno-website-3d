// 14B QA: Tentang / About, as the Kreatekno Museum since Museum M1 (docs/plans/tentang/PLAN-MUSEUM.md). One H1 on
// the balcony, no sideways scroll, the floors in order (balcony, 4, 3, 2, 1, lobby), team photo and client logos
// load, canonical + hreflang, JSON-LD AboutPage (founder) + BreadcrumbList, WhatsApp buttons carry their section, no
// em dash, no cookies or storage, reveal animation never hides content (reduced motion and after scrolling), the
// lift (hidden on the balcony and at the closing CTA, one aria-current floor, vertical on wide screens and a
// horizontal pill at the bottom below 980 px, links jump to their floor), axe on main + footer, console clean.
// Home plaque (K9b) lists the same client logos and links here.
// Usage: BASE=http://localhost:3000 node tools/legal/tentang-qa.mjs <output directory>
// (screenshots stay in that directory, never in the repo)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as wait } from "node:timers/promises";
import { launch } from "../render/lib.mjs";

const base = process.env.BASE || "http://localhost:3000";
const out = process.argv[2];
if (!out) throw new Error("Pass an output directory");
mkdirSync(out, { recursive: true });
const AXE = readFileSync(
  fileURLToPath(
    new URL("../../site/node_modules/axe-core/axe.min.js", import.meta.url),
  ),
  "utf8",
);

const report = { checks: [], errors: [] };
const check = (name, ok, detail = "") =>
  report.checks.push({ name, ok: Boolean(ok), detail });

const PAGES = [
  {
    locale: "id",
    path: "/tentang",
    other: "/en/about",
    title: "Partner AI yang mengerjakan, melatih, dan mendampingi.",
    floors: ["balkon", "lantai-4", "lantai-3", "lantai-2", "lantai-1", "lobi"],
  },
  {
    locale: "en",
    path: "/en/about",
    other: "/tentang",
    title: "An AI partner that builds, trains and supports.",
    floors: ["balcony", "floor-4", "floor-3", "floor-2", "floor-1", "lobby"],
  },
];
const VIEWPORTS = [
  { width: 360, height: 740 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
];
const SECTIONS = 10; // glance (visually hidden), why, legal, team, belief, services, process, trusted, office, cta
const LOGO_COUNT = 11;
const removedClient = /^(Dance School|Kringmie)$/;

const browser = await launch({ gpu: false });

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, document.body.scrollHeight);
  });
  await wait(600);
}

for (const pg of PAGES) {
  for (const viewport of VIEWPORTS) {
    const tag = `${pg.locale} ${viewport.width}`;
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("pageerror", (e) => report.errors.push(`${tag}: ${e.message}`));
    page.on("console", (m) => {
      if (
        m.type() === "error" &&
        !/_vercel\/insights/.test(m.text() + m.location().url)
      )
        consoleErrors.push(m.text());
    });
    const res = await page.goto(base + pg.path, { waitUntil: "networkidle" });
    check(`${tag} status 200`, res?.status() === 200, String(res?.status()));
    await scrollThrough(page);

    const info = await page.evaluate(() => {
      const main = document.querySelector("main");
      const ld = [
        ...document.querySelectorAll('script[type="application/ld+json"]'),
      ].map((s) => JSON.parse(s.textContent));
      const about = ld.find((d) => d["@type"] === "AboutPage");
      const imgs = (sel) =>
        [...document.querySelectorAll(sel)].map((i) => ({
          ok: i.complete && i.naturalWidth > 0,
          alt: i.alt,
        }));
      // every reveal card fully shown once the page has been scrolled through
      const reveal = [...document.querySelectorAll(".about-reveal")].map((el) =>
        Number(getComputedStyle(el).opacity),
      );
      return {
        h1: document.querySelectorAll("h1").length,
        firstSectionTitle: main
          .querySelector(".museum > :first-child h1")
          ?.textContent.trim(),
        h2: main.querySelectorAll("h2").length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        canonical: document.querySelector('link[rel="canonical"]')?.href || "",
        hreflang: [
          ...document.querySelectorAll('link[rel="alternate"][hreflang]'),
        ].map((l) => [l.hreflang, new URL(l.href).pathname]),
        ldTypes: ld.map((d) => d["@type"] || "graph"),
        founders: about?.mainEntity?.founder?.map((f) => f.name) || [],
        team: imgs(".mu-photo img"),
        logos: imgs(".mu-lwall img"),
        clientNames: [...document.querySelectorAll(".mu-lwall li > span")].map(
          (name) => name.textContent.trim(),
        ),
        partnerBadges: document.querySelectorAll('img[alt="Odoo"]').length,
        wa: [...main.querySelectorAll("a[data-contact]")].map(
          (a) => `${a.dataset.src}:${a.dataset.intent}`,
        ),
        emDash: (main.innerText.match(/—/g) || []).length,
        storage: localStorage.length + sessionStorage.length,
        cookie: document.cookie,
        reveal,
        lang: document.documentElement.lang,
        floors: [...document.querySelectorAll("[data-floor]")].map(
          (el) => el.id,
        ),
      };
    });

    check(`${tag} one h1`, info.h1 === 1, String(info.h1));
    check(
      `${tag} opens with the company overview`,
      info.firstSectionTitle === pg.title,
      info.firstSectionTitle,
    );
    check(`${tag} sections`, info.h2 === SECTIONS, String(info.h2));
    check(
      `${tag} no sideways scroll`,
      info.overflow <= 0,
      `${info.overflow}px`,
    );
    check(
      `${tag} canonical`,
      new URL(info.canonical).pathname === pg.path,
      info.canonical,
    );
    check(
      `${tag} hreflang`,
      info.hreflang.some(([l, p]) => l === "id" && p === "/tentang") &&
        info.hreflang.some(([l, p]) => l === "en" && p === "/en/about"),
      JSON.stringify(info.hreflang),
    );
    check(
      `${tag} json-ld`,
      info.ldTypes.includes("AboutPage") &&
        info.ldTypes.includes("BreadcrumbList") &&
        info.founders.join() === "Heru Nuraditya",
      `${info.ldTypes.join(", ")} / ${info.founders.join()}`,
    );
    check(
      `${tag} team photo`,
      info.team.length === 1 &&
        info.team.every((i) => i.ok && i.alt.length > 10),
      JSON.stringify(info.team),
    );
    check(
      `${tag} logos`,
      info.logos.length === LOGO_COUNT &&
        info.logos.every((i) => i.ok) &&
        !info.clientNames.some((name) => removedClient.test(name)),
      `${info.logos.filter((i) => i.ok).length}/${info.logos.length}`,
    );
    check(
      `${tag} partner badges removed`,
      info.partnerBadges === 0,
      String(info.partnerBadges),
    );
    check(
      `${tag} whatsapp buttons`,
      info.wa.join() === "about-hero:chat,about-cta:chat",
      info.wa.join(", "),
    );
    check(`${tag} no em dash`, info.emDash === 0, String(info.emDash));
    check(`${tag} lang`, info.lang === pg.locale, info.lang);
    check(
      `${tag} floors in order`,
      info.floors.join() === pg.floors.join(),
      info.floors.join(),
    );

    // the lift: hidden on the balcony, shown on the floors with one current floor, hidden at the closing CTA
    const lift = async () =>
      page.evaluate(() => {
        const nav = document.querySelector(".mu-lift");
        const r = nav.getBoundingClientRect();
        const cur = [...nav.querySelectorAll("a[aria-current]")];
        return {
          links: nav.querySelectorAll("a").length,
          off: nav.classList.contains("is-off"),
          opacity: Number(getComputedStyle(nav).opacity),
          inert: nav.inert,
          current: cur.map((a) => [a.getAttribute("aria-current"), a.hash]),
          rect: [r.left, r.top, r.right, r.bottom],
          wide: r.width > r.height,
        };
      });
    await page.evaluate(() => window.scrollTo(0, 0));
    await wait(500);
    const top = await lift();
    check(`${tag} lift links`, top.links === 6, String(top.links));
    check(
      `${tag} lift hidden on the balcony`,
      top.off && top.inert,
      JSON.stringify(top),
    );
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      window.scrollTo(0, el.offsetTop + el.offsetHeight / 2 - innerHeight / 2);
    }, pg.floors[2]);
    // the observer reports on its own frame (slow under SwiftShader): wait for the floor, at most 3 s
    await page
      .waitForFunction(
        (id) =>
          document.querySelector(".mu-lift a[aria-current]")?.hash === `#${id}`,
        pg.floors[2],
        { timeout: 3000 },
      )
      .catch(() => {});
    await wait(400);
    const mid = await lift();
    const narrow = viewport.width < 980;
    check(
      `${tag} lift shown on floor 3 with one current floor`,
      !mid.off &&
        !mid.inert &&
        mid.current.length === 1 &&
        mid.current[0][0] === "true" &&
        mid.current[0][1] === `#${pg.floors[2]}`,
      JSON.stringify(mid.current),
    );
    check(
      `${tag} lift ${narrow ? "horizontal at the bottom" : "vertical on the right"} and inside the window`,
      mid.wide === narrow &&
        mid.rect[0] >= 0 &&
        mid.rect[1] >= 0 &&
        mid.rect[2] <= viewport.width &&
        mid.rect[3] <= viewport.height &&
        (narrow
          ? mid.rect[3] > viewport.height * 0.85
          : mid.rect[0] > viewport.width * 0.85),
      JSON.stringify(mid.rect),
    );
    if (viewport.width === 375 || viewport.width === 1440)
      await page.screenshot({
        path: join(out, `${pg.locale}-${viewport.width}-floor3.png`),
      });
    // a lift link takes the visitor to its floor
    await page.locator(`.mu-lift a[href="#${pg.floors[4]}"]`).click();
    await wait(1500);
    const jumped = await page.evaluate((id) => {
      const r = document.getElementById(id).getBoundingClientRect();
      return { hash: location.hash, top: Math.round(r.top) };
    }, pg.floors[4]);
    check(
      `${tag} lift jumps to floor 1`,
      jumped.hash === `#${pg.floors[4]}` && Math.abs(jumped.top) < 120,
      JSON.stringify(jumped),
    );
    await page.evaluate(() =>
      document.querySelector(".mu-cta").scrollIntoView({ block: "center" }),
    );
    await wait(600);
    const end = await lift();
    check(`${tag} lift hidden at the CTA`, end.off, JSON.stringify(end));
    check(
      `${tag} no cookies or storage`,
      info.storage === 0 &&
        info.cookie === "" &&
        (await context.cookies()).length === 0,
      `${info.storage} / "${info.cookie}"`,
    );
    check(
      `${tag} reveal leaves content visible`,
      info.reveal.every((o) => o > 0.99),
      info.reveal.map((o) => o.toFixed(2)).join(","),
    );

    if (viewport.width === 375 || viewport.width === 1440) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await wait(300);
      await page.screenshot({
        path: join(out, `${pg.locale}-${viewport.width}-top.png`),
      });
      // full page with motion off, so no card is caught mid-reveal
      await page.emulateMedia({ reducedMotion: "reduce" });
      await wait(200);
      await page.screenshot({
        path: join(out, `${pg.locale}-${viewport.width}-full.png`),
        fullPage: true,
      });
      await page.emulateMedia({ reducedMotion: "no-preference" });
    }

    if (viewport.width === 1280) {
      // axe reads colours mid-animation as faded: run it with the reveal animation off
      await page.emulateMedia({ reducedMotion: "reduce" });
      await wait(300);
      await page.addScriptTag({ content: AXE });
      const axe = await page.evaluate(async () => {
        const r = await window.axe.run(
          { include: [["main"], ["footer"]] },
          { resultTypes: ["violations"] },
        );
        return r.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.length,
          targets: v.nodes.slice(0, 6).map((n) => n.target.join(" ")),
        }));
      });
      const serious = axe.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
      check(
        `${tag} axe serious/critical`,
        serious.length === 0,
        JSON.stringify(axe),
      );

      // reduced motion: every reveal card visible without scrolling
      const rm = await browser.newContext({
        viewport,
        reducedMotion: "reduce",
      });
      const rp = await rm.newPage();
      await rp.goto(base + pg.path, { waitUntil: "networkidle" });
      const hidden = await rp.evaluate(
        () =>
          [...document.querySelectorAll(".about-reveal")].filter(
            (el) => Number(getComputedStyle(el).opacity) < 0.99,
          ).length,
      );
      check(`${tag} reduced motion shows all`, hidden === 0, String(hidden));
      await rm.close();

      // language switch keeps the visitor on About
      await page.evaluate(() => window.scrollTo(0, 0));
      const link = page.locator(`header a[href="${pg.other}"]`).first();
      if (await link.count()) {
        await link.click();
        await page.waitForURL(`**${pg.other}`);
        check(
          `${tag} lang switch`,
          new URL(page.url()).pathname === pg.other,
          page.url(),
        );
      } else check(`${tag} lang switch link`, false, "not found");
    }

    check(
      `${tag} console clean`,
      consoleErrors.length === 0,
      consoleErrors.join(" | "),
    );
    await context.close();
  }
}

// Home plaque (K9b) uses the client roster from About and links to that page.
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();
  await page.goto(base + "/", { waitUntil: "domcontentloaded" });
  const plaque = await page.evaluate(() => ({
    logos: document.querySelectorAll(".plaque-trusted li").length,
    link: [...document.querySelectorAll("a")].some(
      (a) => new URL(a.href).pathname === "/tentang",
    ),
  }));
  check("home plaque logos", plaque.logos === LOGO_COUNT, String(plaque.logos));
  check("home plaque links to /tentang", plaque.link);
  await context.close();
}

await browser.close();
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2));
const failed = report.checks.filter((c) => !c.ok);
console.log(
  `${report.checks.length - failed.length}/${report.checks.length} passed`,
);
for (const f of failed) console.log("FAIL", f.name, f.detail);
for (const e of report.errors) console.log("ERROR", e);
process.exit(failed.length || report.errors.length ? 1 : 0);
