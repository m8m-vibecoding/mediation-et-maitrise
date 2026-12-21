// Génère le site statique trilingue dans dist/ :  node build.mjs
import fs from "node:fs";
import path from "node:path";
import { layout, href, LANGS, SITE_URL } from "./src/layout.mjs";
import { home } from "./src/pages/home.mjs";
import { pass } from "./src/pages/pass.mjs";
import { legal } from "./src/pages/legal.mjs";
import fr from "./src/i18n/fr.mjs";
import en from "./src/i18n/en.mjs";
import nl from "./src/i18n/nl.mjs";

const DICT = { fr, en, nl };
const OUT = "dist";

// Copie récursive manuelle (fs.cpSync plante sous Windows avec des accents dans le chemin)
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    entry.isDirectory() ? copyDir(s, d) : fs.writeFileSync(d, fs.readFileSync(s));
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
copyDir("public", OUT);

const pages = [
  { slug: "", render: home, meta: (t) => t.home.meta },
  { slug: "talent-id", render: pass, meta: (t) => t.pass.meta },
  { slug: "mentions-legales", render: legal, meta: (t) => t.legal.meta, noindex: true },
];

const urls = [];
for (const lang of LANGS) {
  const t = DICT[lang];
  for (const p of pages) {
    const { title, description } = p.meta(t);
    const html = layout({ t, lang, slug: p.slug, title, description, noindex: p.noindex, body: p.render(t, lang) });
    const file = path.join(OUT, href(lang, p.slug), "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    if (!p.noindex) urls.push(SITE_URL + href(lang, p.slug));
  }
}

fs.writeFileSync(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`
);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`✓ ${urls.length + LANGS.length} pages générées dans ${OUT}/`);
