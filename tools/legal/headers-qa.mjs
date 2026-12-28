// Run against next start. BASE=http://localhost:3300 node tools/legal/headers-qa.mjs
import assert from "node:assert/strict";
import { BASE, launch } from "../render/lib.mjs";

const assets = new Set();
const expected = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
};

function checkHeaders(headers, path) {
  for (const [key, value] of Object.entries(expected))
    assert.equal(headers.get(key), value, path + " " + key);
}

async function check(path, status, mime, method = "GET") {
  const response = await fetch(BASE + path, { redirect: "manual", method });
  assert.equal(response.status, status, path);
  checkHeaders(response.headers, path);
  if (mime) assert.match(response.headers.get("content-type"), mime, path);
  // Next preloads fonts through Link response headers instead of HTML tags.
  const links = response.headers.get("link") || "";
  for (const [, font] of links.matchAll(/<(\/_next\/static\/[^>]+\.woff2)>/g))
    assets.add(font);
  return response.text();
}

const sitemap = await check("/sitemap.xml", 200, /^application\/xml/);
const paths = new Set(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  ),
);
assert.equal(paths.size, 54);
assert.ok(paths.has("/"));

for (const path of paths) {
  const html = await check(path, 200, /^text\/html/);
  for (const tag of html.matchAll(
    /(?:href|src)="(\/_next\/static\/[^"]+\.(?:js|css|woff2))(?:\?[^"]*)?"/g,
  ))
    assets.add(tag[1]);
}
await check("/", 200, /^text\/html/, "HEAD");
// next start discards custom headers on config redirects. Check the hop and
// the headers on the document the browser actually opens.
const alias = await fetch(BASE + "/id", { redirect: "manual" });
assert.equal(alias.status, 308);
assert.equal(new URL(alias.headers.get("location"), BASE).href, BASE + "/");
await alias.body?.cancel();
await check("/slug-tidak-ada", 404, /^text\/html/);
await check("/robots.txt", 200, /^text\/plain/);
await check("/brand/kreatekno-logo.png", 200, /^image\/png/);
const types = {
  js: /^(application|text)\/javascript/,
  css: /^text\/css/,
  woff2: /^font\/woff2/,
};
for (const [ext, mime] of Object.entries(types)) {
  const files = [...assets].filter((path) => path.endsWith("." + ext));
  assert.ok(files.length, ext);
  for (const path of files) await check(path, 200, mime, "HEAD");
  console.log(files.length, ext, "headers and MIME types OK");
}
console.log(
  paths.size,
  "sitemap pages, redirect, 404, robots, sitemap and logo OK",
);

const browser = await launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(BASE + "/?utm_source=header-test");
  const permissions = await page.evaluate(() =>
    ["camera", "microphone", "geolocation"].map((name) =>
      document.featurePolicy.allowsFeature(name),
    ),
  );
  assert.deepEqual(permissions, [false, false, false]);
  const contact = page
    .locator('a[data-contact][href^="https://wa.me/"]:visible')
    .first();
  const url = new URL(await contact.getAttribute("href"));
  assert.ok(url.searchParams.get("text"));
  // Intercept the request before it leaves the browser. No real chat is opened.
  await page
    .context()
    .route("https://wa.me/**", (r) =>
      r.fulfill({ contentType: "text/html", body: "OK" }),
    );
  const [request, popup] = await Promise.all([
    page.context().waitForEvent("request", (r) => r.url() === url.href),
    page.waitForEvent("popup"),
    contact.click(),
  ]);
  assert.equal(
    await request.headerValue("referer"),
    new URL(BASE).origin + "/",
  );
  await popup.close();
  await page.close();
  console.log("Permissions and cross-origin consultation referrer OK");
} finally {
  await browser.close();
}
