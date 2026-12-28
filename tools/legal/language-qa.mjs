// Run against a production build started with --hostname localhost.
// BASE=http://localhost:3300 node tools/legal/language-qa.mjs
import assert from "node:assert/strict";
import { BASE, launch } from "../render/lib.mjs";

const home = { id: "/", en: "/en" };
const query = "?utm_source=test&k=K0";
const get = (path, headers) =>
  fetch(BASE + path, { headers, redirect: "manual" });

for (const country of ["ID", "SG", "US", "", "XX", "invalid"]) {
  for (const [locale, path] of Object.entries(home)) {
    const other = locale === "id" ? "en" : "id";
    const res = await get(path + query, {
      ...(country && { "x-vercel-ip-country": country }),
      "accept-language": other,
      cookie: "NEXT_LOCALE=" + other,
    });
    assert.equal(res.status, 200, path);
    assert.equal(res.headers.has("location"), false);
    assert.equal(res.headers.has("set-cookie"), false);
    assert.ok((await res.text()).includes(`<html lang="${locale}"`));
  }
}
console.log(
  "12 home requests OK, including conflicting cookies and browser language",
);

const xml = await (await get("/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]));
const paths = new Set(urls.map((url) => url.pathname));
assert.equal(paths.size, 54);
assert.ok(paths.has("/") && paths.has("/en") && !paths.has("/id"));

const aliases = new Map([
  ["/id", "/"],
  ["/about", "/tentang"],
  ["/id/solusi/hasil", "/solusi/hasil"],
  ["/en/solusi/hasil", "/en/solutions/results"],
]);
for (const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const path = new URL(block[1].match(/<loc>(.*?)<\/loc>/)[1]).pathname;
  const pair = Object.fromEntries(
    [...block[1].matchAll(/hreflang="(id|en)" href="([^"]+)"/g)].map(
      ([, lang, href]) => [lang, new URL(href).pathname],
    ),
  );
  assert.ok(paths.has(pair.id) && paths.has(pair.en), path);
  const en = path === pair.en;
  assert.equal(en ? pair.en : pair.id, path);
  const res = await get(path, { "x-vercel-ip-country": en ? "ID" : "US" });
  assert.equal(res.status, 200, path);
  const html = await res.text();
  assert.ok(html.includes(`<html lang="${en ? "en" : "id"}"`), path);
  for (const pattern of [
    /<link rel="canonical" href="([^"]+)"/,
    /<meta property="og:url" content="([^"]+)"/,
  ]) {
    assert.equal(new URL(html.match(pattern)[1]).pathname, path);
  }
  const httpLinks = res.headers.get("link") || "";
  const article = pair.id.startsWith("/artikel/");
  for (const [lang, target] of Object.entries({
    ...pair,
    "x-default": pair.id,
  })) {
    const tag = html.match(
      new RegExp(
        `<link rel="alternate" hreflang="${lang}" href="([^"]+)"`,
        "i",
      ),
    );
    assert.equal(new URL(tag[1]).pathname, target, path);
    if (lang !== "x-default") {
      assert.ok(html.includes(`<a href="${target}" hrefLang="${lang}"`), path);
    }
    if (!article) {
      assert.ok(
        httpLinks.includes(
          `<${BASE}${target}>; rel="alternate"; hreflang="${lang}"`,
        ),
        path,
      );
    }
  }
  if (article) {
    assert.doesNotMatch(httpLinks, /hreflang=/, path);
    const idSlug = pair.id.split("/").pop();
    const enSlug = pair.en.split("/").pop();
    aliases.set("/artikel/" + enSlug, pair.id);
    aliases.set("/en/articles/" + idSlug, pair.en);
    aliases.set("/id/artikel/" + enSlug, pair.id);
    aliases.set("/en/artikel/" + idSlug, pair.en);
    aliases.set("/en/artikel/" + enSlug, pair.en);
  }
  if (!en && path !== "/") {
    aliases.set("/id" + path, path);
    if (!article) aliases.set("/en" + path, pair.en);
  }
  if (path === "/" || path === "/en") {
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    assert.match(
      html,
      /<p class="hero-kicker">[^<]+<\/p><h1 id="h-hero" class="hero-title">[^<]+<\/h1>/,
      path,
    );
  }
  if (path.startsWith("/en/solutions/")) {
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )[1];
    assert.ok(description.length < 145, path);
    assert.ok(
      html.includes(`property="og:description" content="${description}"`),
      path,
    );
    assert.ok(
      html.includes(`name="twitter:description" content="${description}"`),
      path,
    );
    assert.match(html, /<title>[^|]+ \| Kreatekno<\/title>/, path);
  }
  const images = [
    ...html.matchAll(/<meta property="og:image" content="([^"]+)"/g),
  ];
  assert.equal(images.length, 1, path);
  const image = new URL(images[0][1]);
  assert.ok(
    html.includes(`name="twitter:image" content="${image.href}"`),
    path,
  );
  const og = await get(image.pathname + image.search);
  assert.equal(og.status, 200, image.href);
  assert.match(og.headers.get("content-type"), /^image\/png/);
  const png = Buffer.from(await og.arrayBuffer());
  assert.equal(png.readUInt32BE(16), 1200, path);
  assert.equal(png.readUInt32BE(20), 630, path);
}
console.log(
  paths.size,
  "sitemap URLs, metadata, switches and OG/Twitter images OK",
);

for (const [source, target] of aliases) {
  const res = await get(source + query);
  assert.equal(res.status, 308, source);
  assert.equal(
    new URL(res.headers.get("location"), BASE).href,
    BASE + target + query,
    source,
  );
  const dest = await get(target + query);
  assert.equal(dest.status, 200, target);
  await dest.arrayBuffer();
}
for (const dir of ["/artikel", "/en/articles", "/solusi", "/en/solutions"]) {
  assert.equal((await get(dir + "/slug-tidak-ada")).status, 404, dir);
}
console.log(
  aliases.size,
  "one-hop redirects with query and 4 unknown slugs OK",
);

const browser = await launch();
try {
  for (const [width, height, country] of [
    [390, 844, "SG"],
    [768, 1024, "ID"],
    [1440, 900, "US"],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
      locale: "en-US",
      extraHTTPHeaders: { "x-vercel-ip-country": country },
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const checkPage = async (path, locale) => {
      await page.waitForURL(BASE + path);
      await page.waitForSelector(
        `html[lang="${locale}"] header > a[href="${home[locale]}"]`,
      );
      await page.waitForSelector("#mobile-menu", { state: "attached" });
      assert.equal(
        await page
          .locator('header a[aria-current="true"]')
          .getAttribute("lang"),
        locale,
      );
      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      assert.equal(new URL(canonical).pathname, path);
      assert.deepEqual(await context.cookies(), []);
      assert.equal(
        await page.evaluate(() => localStorage.length + sessionStorage.length),
        0,
      );
    };
    const changeLanguage = async (target, locale) => {
      if (width <= 960) {
        await page.locator('button[aria-controls="mobile-menu"]').click();
      }
      const link = page.locator(`a[hreflang="${locale}"]:visible`);
      assert.equal(await link.getAttribute("href"), target);
      await link.click();
      await checkPage(target, locale);
    };
    for (const pair of [
      home,
      { id: "/solusi/cs-klinik", en: "/en/solutions/cs-klinik" },
      {
        id: "/artikel/melatih-staf-bekerja-bareng-ai",
        en: "/en/articles/training-staff-to-work-with-ai",
      },
    ]) {
      await page.goto(BASE + pair.id);
      await checkPage(pair.id, "id");
      await changeLanguage(pair.en, "en");
      await page.reload();
      await checkPage(pair.en, "en");
      await changeLanguage(pair.id, "id");
    }
    for (const [locale, privacy] of [
      ["id", "/kebijakan-privasi"],
      ["en", "/en/privacy-policy"],
    ]) {
      await page.goto(BASE + home[locale]);
      await checkPage(home[locale], locale);
      await page.locator(`footer a[href="${privacy}"]`).click();
      await checkPage(privacy, locale);
      await page.locator("header > a").click();
      await checkPage(home[locale], locale);
    }
    assert.deepEqual(errors, []);
    console.log(width, country, "ID -> EN -> ID, reload, footer and logo OK");
    await context.close();
  }
} finally {
  await browser.close();
}
