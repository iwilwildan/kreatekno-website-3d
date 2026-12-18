// P6.1 only. Run from the repo root with node tools/pustaka/rak-css/preview.mjs [build-directory] [Wi-Fi IPv4].
// The optional build is a snapshot of .next/static and .next/server/app/{id,en}/artikel*.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { networkInterfaces } from "node:os";
import { extname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const site = new URL("../../../site/", import.meta.url);
const build = process.argv[2]
  ? pathToFileURL(resolve(process.argv[2]) + sep)
  : new URL(".next/", site);
const port = 3377;
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};
const extras =
  '<link rel="stylesheet" href="/p6.css"><script defer src="/p6.js"></script>';
const pages = new Map();
for (const [locale, path] of [
  ["id", "/artikel"],
  ["en", "/en/articles"],
]) {
  const html = await readFile(
    new URL("server/app/" + locale + "/artikel.html", build),
    "utf8",
  );
  if (!html.includes('data-kind="article"'))
    throw new Error("P6.1 requires a build with the original 3D shelf.");
  pages.set(path, html.replace("</head>", extras + "</head>"));
}

async function serve(req, res) {
  try {
    const url = new URL(req.url, "http://localhost");
    const path =
      url.pathname === "/_next/image"
        ? url.searchParams.get("url")
        : url.pathname;
    if (pages.has(path)) {
      res.writeHead(200, { "Content-Type": types[".html"] });
      res.end(pages.get(path));
      return;
    }
    let file;
    if (path === "/p6.css" || path === "/p6.js")
      file = new URL(path.slice(1), import.meta.url);
    else if (/^\/_next\/static\/[\w./~-]+$/.test(path) && !path.includes(".."))
      file = new URL(path.slice(7), build);
    else if (/^\/(apple-)?icon\.png$/.test(path))
      file = new URL("app" + path, site);
    else if (/^\/[\w/-]+\.(png|svg|webp|jpg)$/.test(path))
      file = new URL("public" + path, site);
    else if (/^\/(artikel|en\/articles)\/[\w-]+$/.test(path)) {
      const lang = path.startsWith("/en/") ? "en" : "id";
      file = new URL(
        "server/app/" + lang + "/artikel/" + path.split("/").at(-1) + ".html",
        build,
      );
    }
    if (file) {
      const data = await readFile(file);
      res.writeHead(200, {
        "Content-Type":
          types[extname(file.pathname)] || "application/octet-stream",
      });
      res.end(data);
      return;
    }
    if (/^\/[\w/-]*$/.test(path)) {
      if (req.headers.rsc) return res.writeHead(204).end();
      const target = path
        .replace(/^\/en(?=\/|$)/, "")
        .replace(/^\/solutions/, "/solusi")
        .replace(/^\/about/, "/tentang")
        .replace(/^\/privacy-policy/, "/kebijakan-privasi");
      const locale = /^\/en(\/|$)/.test(path) ? "en" : "id";
      const data = await readFile(
        new URL(
          "server/app/" + locale + target.replace(/\/$/, "") + ".html",
          new URL(".next/", site),
        ),
      );
      res.writeHead(200, { "Content-Type": types[".html"] }).end(data);
      return;
    }
  } catch {
    // Unknown routes and missing files are not served.
  }
  res.writeHead(404).end();
}

const wifi = process.argv[3];
if (
  wifi &&
  !Object.values(networkInterfaces())
    .flat()
    .some((x) => x.family === "IPv4" && !x.internal && x.address === wifi)
)
  throw new Error("Supply the laptop's active Wi-Fi IPv4 address.");
for (const host of ["127.0.0.1", ...(wifi ? [wifi] : [])]) {
  const prefix = host.slice(0, host.lastIndexOf(".") + 1);
  createServer((req, res) => {
    if (!req.socket.remoteAddress?.startsWith(prefix))
      return res.writeHead(403).end();
    res.setHeader("Cache-Control", "no-store");
    serve(req, res);
  }).listen(port, host, () =>
    console.log("http://" + host + ":" + port + "/artikel"),
  );
}
