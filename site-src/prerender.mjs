// Turns the built shell into finished HTML files, one per public address.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pages, render } from "./.ssr/entry-server.js";

const shell = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const { id, head, path, files } of pages) {
  const url = `https://hyper9media.com${path}`;
  const tags = `<title>${esc(head.title)}</title>
    <meta name="description" content="${esc(head.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(head.title)}" />
    <meta property="og:description" content="${esc(head.description)}" />
    <meta property="og:image" content="https://hyper9media.com/assets/og-hyper9.png" />
    <meta name="twitter:card" content="summary_large_image" />`;
  const html = shell
    .replace("<!--head-->", () => tags)
    .replace('data-page="home"', `data-page="${id}"`)
    .replace("<!--app-->", () => render(id));
  for (const f of files) writeFileSync(`dist/${f}`, html);
}
rmSync(".ssr", { recursive: true, force: true });
