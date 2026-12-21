// Gabarit commun : <head>, en-tête, pied de page.
export const SITE_URL = "https://mediation-et-maitrise.vercel.app";
export const CONTACT_EMAIL = "contact@m8m-asbl.be";
export const LANGS = ["fr", "en", "nl"];

export const base = (lang) => (lang === "fr" ? "" : `/${lang}`);
export const href = (lang, slug = "") => `${base(lang)}/${slug ? slug + "/" : ""}`;

const brand = (t, lang, footer = false) => `
  <a class="brand" href="${href(lang)}" aria-label="${t.common.brandAria}">
    <span class="brand-mark" aria-hidden="true">M8M</span>
    <span class="brand-text">
      <strong>Médiation ∞ Maîtrise</strong>
      <small>${t.common.brandSub}</small>
    </span>
  </a>`;

// Agrandit le symbole ∞ dans le texte visible, sans toucher aux attributs
const bigInfinity = (html) =>
  html.split(/(<[^>]+>)/).map((part) => (part.startsWith("<") ? part : part.replace(/∞/g, '<span class="inf">∞</span>'))).join("");

export function layout({ t, lang, slug, title, description, body, noindex = false }) {
  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${t.common.hreflang[l]}" href="${SITE_URL}${href(l, slug)}" />`
  ).join("\n  ");
  const n = t.common.nav;
  const h = (anchor) => `${href(lang)}#${anchor}`;
  const switcher = LANGS.map(
    (l) =>
      `<a href="${href(l, slug)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`
  ).join("");

  const page = `<!doctype html>
<html lang="${t.common.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  ${noindex ? '<meta name="robots" content="noindex" />' : ""}
  <meta name="theme-color" content="#ff90e8" />
  <script>document.documentElement.classList.add("js")</script>
  <link rel="canonical" href="${SITE_URL}${href(lang, slug)}" />
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${SITE_URL}${href("fr", slug)}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${t.common.ogLocale}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <a class="skip" href="#contenu">${t.common.skip}</a>

  <header class="site-header" id="top">
    <div class="wrap nav">
      ${brand(t, lang)}
      <nav aria-label="${t.common.navAria}">
        <ul class="nav-links" id="nav-links">
          <li><a href="${h("parcours")}">${n.parcours}</a></li>
          <li><a href="${href(lang, "talent-id")}">${n.pass}</a></li>
          <li><a href="${h("tarifs")}">${n.tarifs}</a></li>
          <li><a href="${h("a-propos")}">${n.about}</a></li>
          <li><a href="${h("soutenir")}">${n.support}</a></li>
          <li><a href="${h("faq")}">${n.faq}</a></li>
          <li class="mobile-only"><a href="${h("contact")}">${n.cta}</a></li>
        </ul>
      </nav>
      <div class="nav-cta">
        <div class="lang-switch" role="group" aria-label="${t.common.langAria}">${switcher}</div>
        <a class="btn btn-dark" href="${h("contact")}">${n.cta}</a>
        <button class="menu-toggle" type="button" aria-label="${t.common.menuOpen}" data-label-open="${t.common.menuOpen}" data-label-close="${t.common.menuClose}" aria-expanded="false" aria-controls="nav-links"><span></span></button>
      </div>
    </div>
  </header>

  <main id="contenu">
${body}
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          ${brand(t, lang, true)}
          <p class="footer-desc">${t.common.footerDesc}</p>
        </div>
        <div>
          <h4>${t.common.footer.asbl}</h4>
          <ul>
            <li><a href="${h("a-propos")}">${n.about}</a></li>
            <li><a href="${h("valeurs")}">${t.common.footer.values}</a></li>
            <li><a href="${h("nom")}">${t.common.footer.name}</a></li>
            <li><a href="${h("soutenir")}">${n.support}</a></li>
          </ul>
        </div>
        <div>
          <h4>${t.common.footer.offer}</h4>
          <ul>
            <li><a href="${h("parcours")}">${n.parcours}</a></li>
            <li><a href="${href(lang, "talent-id")}">${n.pass}</a></li>
            <li><a href="${h("tarifs")}">${n.tarifs}</a></li>
            <li><a href="${h("partenaires")}">${t.common.footer.partners}</a></li>
          </ul>
        </div>
        <div>
          <h4>${t.common.footer.contact}</h4>
          <ul>
            <li><a href="${h("contact")}">${t.common.footer.write}</a></li>
            <li><a href="${h("faq")}">${n.faq}</a></li>
            <li><a href="${href(lang, "mentions-legales")}">${t.common.footer.legal}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-word" aria-hidden="true">Médiation ∞ Maîtrise</div>
      <div class="footer-bottom">
        <span>© <span id="year">2026</span> M8M ASBL — Médiation ∞ Maîtrise. ${t.common.footer.status}</span>
        <span>${t.common.footer.m8m}</span>
      </div>
    </div>
  </footer>

  <script src="/main.js" defer></script>
</body>
</html>
`;
  const i = page.indexOf("<body>");
  return page.slice(0, i) + bigInfinity(page.slice(i));
}
