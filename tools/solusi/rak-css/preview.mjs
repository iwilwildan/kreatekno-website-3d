// Archived A/B review: node tools/solusi/rak-css/preview.mjs <pre-migration .next directory>
// Serve the original page and its compiled assets. Nothing is written to .next or public.
import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const site = new URL("../../../site/", import.meta.url);
const build = process.argv[2]
  ? pathToFileURL(resolve(process.argv[2]) + sep)
  : new URL(".next/", site);
const page = await readFile(
  new URL("server/app/id/solusi.html", build),
  "utf8",
);
if (!page.includes('data-kind="solution"'))
  throw new Error(
    "Pass the .next directory from before the CSS shelf migration.",
  );
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
};
const base = "http://127.0.0.1:3376";

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, base);
    const path =
      url.pathname === "/_next/image"
        ? url.searchParams.get("url") || ""
        : url.pathname;
    if (path === "/" || path === "/solusi") {
      const extras =
        '<link rel="stylesheet" href="/rak.css"><script src="/review.js" defer></script>';
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(page.replace("</head>", extras + "</head>"));
      return;
    }
    let file;
    if (path === "/rak.css" || path === "/review.js")
      file = new URL(path.slice(1), import.meta.url);
    else if (url.pathname.startsWith("/_next/static/")) {
      file = new URL(url.pathname.slice(7), build);
      if (!existsSync(file))
        file = new URL(".next/" + url.pathname.slice(7), site);
    } else if (path === "/icon.png") file = new URL("app/icon.png", site);
    else if (
      /^\/(solusi\/[a-z0-9-]+|artikel|tentang|kebijakan-privasi)$/.test(path)
    )
      file = new URL(".next/server/app/id" + path + ".html", site);
    else if (/^\/[a-zA-Z0-9_/-]+\.(svg|png|webp)$/.test(path))
      file = new URL("public" + path, site);
    if (file) {
      const data = await readFile(file);
      res.writeHead(200, {
        "Content-Type": types[extname(path)] || "text/html; charset=utf-8",
      });
      res.end(data);
      return;
    }
  } catch {
    // Next may prefetch routes outside this review.
  }
  res.writeHead(404).end();
}).listen(3376, "127.0.0.1", () => console.log(base + "/solusi"));
