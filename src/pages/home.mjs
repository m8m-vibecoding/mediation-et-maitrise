import { href, CONTACT_EMAIL } from "../layout.mjs";
import { passCard, ICONS } from "./shared.mjs";

const VOLET_COLORS = ["#ffc900", "#90a8ed", "#ff90e8"];
const AUD_COLORS = ["#ff90e8", "#ffc900", "#90a8ed", "#23a094", "#ff7051", "#b4e66e"];
const VAL_SHAPES = [
  '<circle cx="24" cy="24" r="21" fill="#ff90e8" stroke="#000" stroke-width="2.5"/>',
  '<rect x="3" y="3" width="42" height="42" rx="6" fill="#ffc900" stroke="#000" stroke-width="2.5"/>',
  '<path d="M24 3 L45 42 H3 Z" fill="#23a094" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>',
  '<path d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z" fill="#ff7051" stroke="#000" stroke-width="2.5"/>',
  '<rect x="3" y="12" width="42" height="24" rx="12" fill="#b4e66e" stroke="#000" stroke-width="2.5"/>',
  '<circle cx="17" cy="24" r="14" fill="#fff" stroke="#000" stroke-width="2.5"/><circle cx="31" cy="24" r="14" fill="#90a8ed" stroke="#000" stroke-width="2.5" fill-opacity="0.7"/>',
];

export function home(t, lang) {
  const H = t.home;
  const c = H.contact;
  const sectionHead = (s) => `
        <div class="section-head reveal">
          <div>
            <span class="kicker">${s.kicker}</span>
            <h2>${s.title}</h2>
          </div>
          <p>${s.intro}</p>
        </div>`;

  // Frise des 8 semaines : volet 1 = S1-2, volet 2 = S3-4, volet 3 = S5-8
  const weekVolet = [0, 0, 1, 1, 2, 2, 2, 2];
  const timeline = weekVolet
    .map((v, i) => `<div class="tl-week" style="background:${VOLET_COLORS[v]}"><span>${H.parcours.weekShort}${i + 1}</span></div>`)
    .join("");
  const timelineLabels = H.parcours.volets
    .map((v, i) => `<div class="tl-label" style="grid-column:${i === 0 ? "1 / 3" : i === 1 ? "3 / 5" : "5 / 9"}"><strong>${H.parcours.voletWord} ${i + 1}</strong> · ${v.short}</div>`)
    .join("");

  return `
    <!-- HERO -->
    <section class="hero">
      <svg class="sparkle s1" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 0 L38 26 L64 32 L38 38 L32 64 L26 38 L0 32 L26 26 Z" fill="#ffc900" stroke="#000" stroke-width="2.5"/></svg>
      <div class="wrap hero-inner">
        <div>
          <span class="kicker"><span class="dot" aria-hidden="true"></span> ${H.hero.kicker}</span>
          <h1>${H.hero.title}</h1>
          <p class="lead">${H.hero.lead}</p>
          <div class="hero-actions">
            <a class="btn btn-dark" href="#parcours">${H.hero.cta1} <span class="arrow" aria-hidden="true">→</span></a>
            <a class="btn" href="${href(lang, "m8-pass")}">${H.hero.cta2}</a>
          </div>
          <div class="hero-meta">${H.hero.tags.map((x) => `<span class="tag">${x}</span>`).join("")}</div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="stack-card c1">
            <h4>${H.hero.card1.title}</h4>
            <div class="mini-tl">${weekVolet.map((v, i) => `<i style="background:${VOLET_COLORS[v]}${i < 5 ? "" : ";opacity:.35"}"></i>`).join("")}</div>
            <p><strong>${H.hero.card1.progress}</strong></p>
          </div>
          <div class="stack-card c2">
            <h4>${H.hero.card2.title}</h4>
            <ul class="check-list">${H.hero.card2.items.map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>
          <div class="hero-pass">${passCard(t, { name: H.hero.passName, role: H.hero.passRole })}</div>
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        ${[...H.marquee, ...H.marquee].map((x) => `<span>${x}</span>`).join("")}
      </div>
    </div>

    <!-- NOM -->
    <section class="section bg-paper" id="nom">
      <div class="wrap">
        ${sectionHead(H.name)}
        <div class="name-grid">
          <article class="word-card pink reveal">
            <div><div class="word">${H.name.w1}</div><p class="def">${H.name.d1}</p></div>
            <p>${H.name.p1}</p>
          </article>
          <article class="word-card yellow reveal">
            <div><div class="word">${H.name.w2}</div><p class="def">${H.name.d2}</p></div>
            <p>${H.name.p2}</p>
          </article>
        </div>
        <div class="m8m-note reveal">
          <div class="badge-big" aria-hidden="true">M<span>∞</span>M</div>
          <p>${H.name.note}</p>
        </div>
      </div>
    </section>

    <!-- PARCOURS -->
    <section class="section" id="parcours">
      <div class="wrap">
        ${sectionHead(H.parcours)}

        <div class="timeline reveal" role="img" aria-label="${H.parcours.timelineAria}">
          <div class="tl-row">${timeline}</div>
          <div class="tl-row tl-labels">${timelineLabels}</div>
        </div>

        <div class="volets">
          ${H.parcours.volets
            .map(
              (v, i) => `
          <article class="volet reveal${i === 2 ? " volet-big" : ""}">
            <header class="volet-head" style="background:${VOLET_COLORS[i]}">
              <span class="volet-num">${i + 1}</span>
              <div>
                <span class="volet-weeks">${v.weeks}</span>
                <h3>${v.title}</h3>
              </div>
              ${i === 2 ? `<span class="tag">${H.parcours.longest}</span>` : ""}
            </header>
            <div class="volet-body">
              <p>${v.desc}</p>
              <ul class="check-list">${v.items.map((x) => `<li>${x}</li>`).join("")}</ul>
              <p class="volet-outcome"><strong>${H.parcours.outcomeWord}</strong> ${v.outcome}</p>
            </div>
          </article>`
            )
            .join("")}
        </div>

        <div class="included reveal">
          <h3>${H.parcours.includedTitle}</h3>
          <ul>${H.parcours.included.map((x) => `<li><strong>${x[0]}</strong><span>${x[1]}</span></li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <!-- TARIFS -->
    <section class="section bg-yellow" id="tarifs">
      <div class="wrap">
        ${sectionHead(H.pricing)}
        <div class="pricing">
          <article class="plan plan-main reveal">
            <span class="tag plan-badge">${H.pricing.p1.badge}</span>
            <h3>${H.pricing.p1.title}</h3>
            <div class="price">${H.pricing.p1.price}</div>
            <p>${H.pricing.p1.desc}</p>
            <ul class="check-list">${H.pricing.p1.items.map((x) => `<li>${x}</li>`).join("")}</ul>
            <a class="btn btn-dark" href="#contact" data-sujet="${c.subjects[0]}">${H.pricing.p1.cta} <span class="arrow" aria-hidden="true">→</span></a>
          </article>
          <article class="plan reveal">
            <span class="tag plan-badge">${H.pricing.p2.badge}</span>
            <h3>${H.pricing.p2.title}</h3>
            <div class="price">${H.pricing.p2.price}</div>
            <p>${H.pricing.p2.desc}</p>
            <ul class="check-list">${H.pricing.p2.items.map((x) => `<li>${x}</li>`).join("")}</ul>
            <a class="btn" href="${href(lang, "m8-pass")}">${H.pricing.p2.cta} <span class="arrow" aria-hidden="true">→</span></a>
          </article>
        </div>
        <div class="funding reveal">
          <div class="funding-ico" aria-hidden="true">€</div>
          <p>${H.pricing.funding}</p>
        </div>
      </div>
    </section>

    <!-- M8 PASS -->
    <section class="section bg-ink" id="m8-pass">
      <div class="wrap split">
        <div class="reveal">
          <span class="kicker" style="color:#000">${H.passTeaser.kicker}</span>
          <h2 style="margin:22px 0 24px">${H.passTeaser.title}</h2>
          <p class="lead" style="margin-bottom:28px">${H.passTeaser.lead}</p>
          <ul class="pill-list">${H.passTeaser.chips.map((x) => `<li>${x}</li>`).join("")}</ul>
          <a class="btn btn-pink" href="${href(lang, "m8-pass")}">${H.passTeaser.cta} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
        <div class="reveal pass-stage">${passCard(t, { name: H.hero.passName, role: H.hero.passRole, big: true })}</div>
      </div>
    </section>

    <!-- PUBLICS -->
    <section class="section bg-paper" id="publics">
      <div class="wrap">
        ${sectionHead(H.audience)}
        <div class="audience">
          ${H.audience.items
            .map(
              (a, i) => `
          <div class="aud reveal">
            <svg class="aud-icon" viewBox="0 0 44 44" aria-hidden="true">${ICONS[i % ICONS.length].replace("FILL", AUD_COLORS[i % AUD_COLORS.length])}</svg>
            <div><h3>${a[0]}</h3><p>${a[1]}</p></div>
          </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- PARTENAIRES -->
    <section class="section bg-blue" id="partenaires">
      <div class="wrap split">
        <div class="reveal">
          <span class="kicker">${H.partners.kicker}</span>
          <h2 style="margin:22px 0 24px">${H.partners.title}</h2>
          <p class="lead" style="margin-bottom:32px">${H.partners.lead}</p>
          <a class="btn btn-dark" href="#contact" data-sujet="${c.subjects[2]}">${H.partners.cta} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
        <div class="partner-list">
          ${H.partners.items
            .map(
              (p, i) => `<div class="partner reveal"><div class="p-ico" style="background:${["#ff90e8", "#ffc900", "#b4e66e", "#ffffff"][i]}">0${i + 1}</div><div><h3>${p[0]}</h3><p>${p[1]}</p></div></div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- À PROPOS -->
    <section class="section" id="a-propos">
      <div class="wrap">
        ${sectionHead(H.about)}
        <div class="about-grid">
          <div class="about-text reveal">
            ${H.about.paras.map((p) => `<p>${p}</p>`).join("")}
            <div class="facts">${H.about.facts.map((f) => `<div class="fact"><strong>${f[0]}</strong><span>${f[1]}</span></div>`).join("")}</div>
          </div>
          <div class="founders">
            ${H.about.founders
              .map(
                (f, i) => `
            <article class="founder reveal">
              <div class="avatar" style="background:${i ? "#ffc900" : "#ff90e8"}">0${i + 1}</div>
              <h3>${f[0]}</h3>
              <p class="role">${f[1]}</p>
              <p>${f[2]}</p>
            </article>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <!-- VALEURS -->
    <section class="section bg-paper" id="valeurs">
      <div class="wrap">
        ${sectionHead(H.values)}
        <div class="values reveal">
          ${H.values.items
            .map(
              (v, i) => `
          <div class="value">
            <svg class="v-shape" viewBox="0 0 48 48" aria-hidden="true">${VAL_SHAPES[i]}</svg>
            <span class="v-num">0${i + 1}</span>
            <h3>${v[0]}</h3>
            <p>${v[1]}</p>
          </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- SOUTENIR -->
    <section class="section bg-pink" id="soutenir">
      <div class="wrap">
        ${sectionHead(H.support)}
        <div class="support-grid">
          <div class="engage-card yellow reveal">
            <h3>${H.support.c1.title}</h3>
            <p>${H.support.c1.desc}</p>
            <a class="btn btn-dark" href="#contact" data-sujet="${c.subjects[3]}">${H.support.c1.cta}</a>
          </div>
          <div class="engage-card reveal">
            <h3>${H.support.c2.title}</h3>
            <p>${H.support.c2.desc}</p>
            <a class="btn" href="#contact" data-sujet="${c.subjects[3]}">${H.support.c2.cta}</a>
          </div>
          <div class="funds reveal">
            <h3>${H.support.fundsTitle}</h3>
            <ul class="check-list">${H.support.funds.map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section" id="faq">
      <div class="wrap">
        ${sectionHead(H.faq)}
        <div class="faq">
          ${H.faq.items.map((q) => `<details class="reveal"><summary>${q[0]}</summary><div class="answer">${q[1]}</div></details>`).join("")}
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="section bg-paper" id="contact">
      <div class="wrap contact-grid">
        <div class="reveal">
          <span class="kicker">${c.kicker}</span>
          <h2 style="margin:22px 0 24px">${c.title}</h2>
          <p class="lead" style="margin-bottom:32px">${c.lead}</p>
          <div class="contact-info">
            <div class="info"><small>${c.emailLabel}</small><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></div>
            <div class="info"><small>${c.whereLabel}</small><span style="font-weight:600;font-size:1.1rem">${c.where}</span></div>
          </div>
        </div>
        <form class="card-form reveal" id="contact-form" novalidate
          data-email="${CONTACT_EMAIL}" data-msg-invalid="${c.invalid}" data-msg-ok="${c.ok}"
          data-l-name="${c.name}" data-l-email="${c.email}" data-l-phone="${c.phone}">
          <div class="row-2">
            <div class="field"><label for="f-name">${c.name}</label><input id="f-name" name="name" autocomplete="name" required /></div>
            <div class="field"><label for="f-email">${c.email}</label><input id="f-email" name="email" type="email" autocomplete="email" required /></div>
          </div>
          <div class="row-2">
            <div class="field"><label for="f-phone">${c.phone} <span style="font-weight:400">${c.optional}</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" /></div>
            <div class="field">
              <label for="f-subject">${c.subject}</label>
              <select id="f-subject" name="subject">${c.subjects.map((s) => `<option>${s}</option>`).join("")}</select>
            </div>
          </div>
          <div class="field">
            <label for="f-cpas">${c.fundingQ}</label>
            <select id="f-cpas" name="funding">${c.fundingOptions.map((s) => `<option>${s}</option>`).join("")}</select>
          </div>
          <div class="field"><label for="f-msg">${c.message}</label><textarea id="f-msg" name="message" placeholder="${c.placeholder}"></textarea></div>
          <button class="btn btn-dark" type="submit">${c.send} <span class="arrow" aria-hidden="true">→</span></button>
          <p class="form-note">${c.privacy}</p>
          <p class="form-status" id="form-status" role="status" hidden></p>
        </form>
      </div>
    </section>

    <!-- CTA FINAL -->
    <section class="final-cta">
      <div class="wrap reveal">
        <h2>${H.final.title}</h2>
        <p>${H.final.lead}</p>
        <div class="hero-actions">
          <a class="btn btn-dark" href="#contact" data-sujet="${c.subjects[0]}">${H.final.cta1} <span class="arrow" aria-hidden="true">→</span></a>
          <a class="btn" href="${href(lang, "m8-pass")}">${H.final.cta2}</a>
        </div>
      </div>
    </section>`;
}
