// BASE=http://localhost:3300 node tools/legal/structured-qa.mjs
import assert from "node:assert/strict";
import { BASE, launch } from "../render/lib.mjs";

async function get(path) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  assert.equal(res.status, 200, path);
  return res.text();
}

async function checkMarkup(browser) {
  const xml = await get("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]),
  );
  assert.equal(new Set(urls.map((url) => url.pathname)).size, 54);
  const parser = await browser.newPage();
  let solutions = 0,
    articles = 0;
  for (const { pathname: path, origin, href } of urls) {
    const en = path.startsWith("/en");
    const { data, heading, text, mains, link, answers } = await parser.evaluate(
      (html) => {
        // Parse the server response without hydration or running scripts.
        const doc = new DOMParser().parseFromString(html, "text/html");
        const data = Array.from(
          doc.querySelectorAll('script[type="application/ld+json"]'),
          (el) => JSON.parse(el.textContent),
        );
        doc.querySelectorAll("script,style").forEach((el) => el.remove());
        return {
          data,
          heading: doc.querySelector("h1")?.textContent,
          text: doc.body.textContent,
          mains: doc.querySelectorAll("main").length,
          link: doc.querySelector(".detail-crumb a")?.textContent.trim(),
          answers: Array.from(
            doc.querySelectorAll(".note-a p"),
            (el) => el.textContent,
          ),
        };
      },
      await get(path),
    );
    const one = (type) => {
      const list = data.filter((item) => item["@type"] === type);
      assert.equal(list.length, 1, path + " " + type);
      assert.equal(list[0]["@context"], "https://schema.org");
      return list[0];
    };
    const org = one("Organization");
    assert.equal(org["@id"], origin + "/#organization");
    assert.equal(org.name, "Kreatekno");
    assert.match(org.telephone, /^\+[1-9]\d{6,14}$/);
    assert.match(org.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    assert.deepEqual(org.sameAs, [
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
        "https://www.instagram.com/kreatekno_/",
    ]);
    assert.doesNotMatch(
      JSON.stringify(data),
      /ProfessionalService|LocalBusiness|#business|openingHours/,
      path,
    );
    if (path === "/" || path === "/en") {
      assert.ok(answers.length, path);
      assert.deepEqual(
        one("FAQPage").mainEntity.map((q) => q.acceptedAnswer.text),
        answers,
        path,
      );
    }
    const index = en ? "/en/solutions" : "/solusi";
    if (path === index || path.startsWith(index + "/")) {
      const title = en ? "Solutions" : "Solusi";
      const trail = [
        [en ? "Home" : "Beranda", origin + (en ? "/en" : "/")],
        [title, origin + index],
      ];
      if (path !== index) {
        assert.ok(heading, path);
        assert.equal(link, title, path);
        assert.equal(mains, 1, path);
        assert.ok(one("FAQPage").mainEntity.length, path);
        trail.push([heading, href]);
      }
      assert.deepEqual(
        one("BreadcrumbList").itemListElement,
        trail.map(([name, item], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item,
        })),
        path,
      );
      solutions++;
    }
    if (path.startsWith(en ? "/en/articles/" : "/artikel/")) {
      const article = one("BlogPosting");
      assert.equal(article.author["@type"], "Organization");
      assert.equal(article.author.name, org.name);
      assert.equal(article.author["@id"], org["@id"]);
      assert.equal(article.publisher["@id"], org["@id"]);
      assert.ok(text.includes(en ? "Kreatekno team" : "Tim Kreatekno"), path);
      articles++;
    }
  }
  await parser.close();
  assert.equal(solutions, 36);
  assert.equal(articles, 10);
  console.log(
    "Organization on 54 pages, both home FAQs, 36 solution trails and 10 article bylines OK",
  );
}

async function checkStories(browser, home) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  await page.goto(BASE + home + "?k=K6", { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-mode="live"],[data-mode="stills"]', {
    timeout: 45000,
  });
  await page.evaluate(() => {
    document.addEventListener("focusin", (event) => {
      const dialog = event.target.closest(".story-dialog");
      if (dialog)
        window.focusedName ??= dialog.querySelector("#story-name").textContent;
    });
  });
  for (const i of [1, 2, 0, 0, 1]) {
    const trigger = page.locator("[data-story]").nth(i);
    const name = await page.locator(".polaroid-name").nth(i).textContent();
    await page.evaluate(() => {
      window.focusedName = null;
    });
    if (i === 1) await trigger.click({ timeout: 15000 });
    else await trigger.press("Enter");
    await page
      .getByRole("dialog", { name, exact: true })
      .waitFor({ timeout: 5000 });
    assert.equal(await page.evaluate(() => window.focusedName), name);
    assert.equal(
      await page.locator(".story-photo img").getAttribute("alt"),
      "",
    );
    if (i === 2) await page.locator(".story-close").click();
    else await page.keyboard.press("Escape");
    // Reopen as soon as focus returns, even if the previous close event is still queued.
    await page.waitForSelector('[data-story="' + i + '"]:focus');
  }
  await page.close();
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await mobile.goto(BASE + home);
  const cards = mobile.locator(".polaroid figure");
  assert.equal(await cards.count(), 3);
  for (const card of await cards.all()) {
    assert.equal(await card.getByRole("img").count(), 0);
    const snapshot = await card.ariaSnapshot();
    for (const field of [".polaroid-name", ".polaroid-biz"])
      assert.ok(
        snapshot.includes(await card.locator(field).textContent()),
        snapshot,
      );
  }
  await mobile.close();
  console.log(home, "dialog focus, repeat opening and mobile captions OK");
}

async function checkTable(browser, path) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await page.goto(BASE + path);
  const region = page.getByRole("region", {
    name: await page.locator("#comparison-title").textContent(),
  });
  await region.scrollIntoViewIfNeeded();
  assert.equal(await region.getAttribute("tabindex"), "0");
  await region.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(
    () => document.querySelector(".detail-table-wrap").scrollLeft > 0,
  );
  await page.close();
  console.log(path, "mobile table keyboard scrolling OK");
}

const browser = await launch({ gpu: true });
try {
  await checkMarkup(browser);
  for (const path of ["/solusi/cs-klinik", "/en/solutions/order-grup"])
    await checkTable(browser, path);
  for (const home of ["/", "/en"]) await checkStories(browser, home);
} finally {
  await browser.close();
}
