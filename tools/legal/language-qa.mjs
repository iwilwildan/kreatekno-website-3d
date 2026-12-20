// Run against a local production build. Vercel supplies the country header in production.
// BASE=http://localhost:3391 node tools/legal/language-qa.mjs
import assert from "node:assert/strict";
import { BASE, launch } from "../render/lib.mjs";

for (const [country, locale] of [
  ["ID", "id"],
  ["SG", "en"],
  ["US", "en"],
  ["", "id"],
  ["XX", "id"],
  ["invalid", "id"],
]) {
  const headers = country ? { "x-vercel-ip-country": country } : {};
  const query = "?utm_source=test&k=K0";
  const res = await fetch(BASE + "/" + query, { headers, redirect: "manual" });
  assert.equal(res.status, 307);
  assert.equal(
    new URL(res.headers.get("location"), BASE).href,
    BASE + "/" + locale + query,
  );
  assert.match(res.headers.get("cache-control"), /no-store/);
  assert.equal(res.headers.has("set-cookie"), false);
  console.log(country || "no header", "->", locale);
}

const browser = await launch();
try {
  for (const [width, height, country, initial, chosen] of [
    [390, 844, "SG", "en", "id"],
    [768, 1024, "ID", "id", "en"],
    [1440, 900, "US", "en", "id"],
    [1440, 900, "ID", "id", "en"],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
      locale: chosen === "id" ? "id-ID" : "en-US",
      extraHTTPHeaders: { "x-vercel-ip-country": country },
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const checkPage = async (path, locale) => {
      await page.waitForURL(BASE + path);
      await page.waitForSelector(
        `html[lang="${locale}"] header > a[href="/${locale}"]`,
      );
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

    await page.goto(BASE + "/");
    await checkPage("/" + initial, initial);
    if (width <= 960) {
      await page.waitForSelector("#mobile-menu", { state: "attached" });
      await page.locator('button[aria-controls="mobile-menu"]').click();
    }
    await page.locator(`a[hreflang="${chosen}"]:visible`).click();
    await checkPage("/" + chosen, chosen);
    await page.reload();
    await checkPage("/" + chosen, chosen);

    const privacy =
      chosen === "id" ? "/kebijakan-privasi" : "/en/privacy-policy";
    await page.locator(`footer a[href="${privacy}"]`).click();
    await checkPage(privacy, chosen);
    await page.locator("header > a").click();
    await checkPage("/" + chosen, chosen);
    await page.goto(BASE + "/");
    await checkPage("/" + initial, initial);
    assert.deepEqual(errors, []);
    console.log(width, country, initial, "->", chosen, "->", initial, "OK");
    await context.close();
  }
} finally {
  await browser.close();
}
