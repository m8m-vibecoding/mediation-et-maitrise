import { href } from "../layout.mjs";
import { passCard } from "./shared.mjs";

const BLOCK_COLORS = ["#ff90e8", "#ffc900", "#90a8ed", "#b4e66e", "#ff7051", "#23a094", "#ffffff", "#ffc900"];

export function pass(t, lang) {
  const P = t.pass;
  const contact = (i) => `${href(lang)}?sujet=${i}#contact`;
  const head = (s) => `
        <div class="section-head reveal">
          <div><span class="kicker">${s.kicker}</span><h2>${s.title}</h2></div>
          <p>${s.intro}</p>
        </div>`;

  return `
    <!-- HERO -->
    <section class="hero hero-pass-page">
      <div class="wrap hero-inner">
        <div>
          <span class="kicker"><span class="dot" aria-hidden="true" style="background:#ffc900"></span> ${P.hero.kicker}</span>
          <h1>${P.hero.title}</h1>
          <p class="lead">${P.hero.lead}</p>
          <div class="hero-actions">
            <a class="btn btn-dark" href="${contact(1)}">${P.hero.cta1} <span class="arrow" aria-hidden="true">→</span></a>
            <a class="btn" href="#obtenir">${P.hero.cta2}</a>
          </div>
        </div>
        <div class="pass-stage">${passCard(t, { name: P.demo.name, role: P.demo.role, big: true })}</div>
      </div>
    </section>

    <!-- CONTENU DU PROFIL -->
    <section class="section bg-paper" id="contenu-profil">
      <div class="wrap">
        ${head(P.blocks)}
        <div class="blocks">
          ${P.blocks.items
            .map(
              (b, i) => `
          <div class="block reveal">
            <span class="block-dot" style="background:${BLOCK_COLORS[i]}"></span>
            <h3>${b[0]}</h3>
            <p>${b[1]}</p>
          </div>`
            )
            .join("")}
        </div>
        <div class="examples reveal">
          <h3>${P.blocks.examplesTitle}</h3>
          <div class="example-grid">
            ${P.blocks.examples
              .map((e) => `<div class="example"><strong>${e[0]}</strong><div class="m8-skills">${e[1].map((s) => `<span>${s}</span>`).join("")}</div></div>`)
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <!-- DEUX INTERFACES -->
    <section class="section bg-blue" id="interfaces">
      <div class="wrap">
        ${head(P.views)}
        <div class="views">
          <article class="view reveal">
            <div class="view-label"><span class="tag">${P.views.public.tag}</span><h3>${P.views.public.title}</h3><p>${P.views.public.desc}</p></div>
            <div class="mock" aria-hidden="true">
              <div class="mock-bar"><i></i><i></i><i></i><span>talent-id / ${P.demo.slug}</span></div>
              <div class="mock-body">
                <div class="mock-profile">
                  <div class="m8-avatar">${P.demo.name.split(" ").map((w) => w[0]).join("")}</div>
                  <div><strong>${P.demo.name}</strong><small>${P.demo.role}</small></div>
                  <span class="mock-badge">${P.views.public.badge}</span>
                </div>
                <p class="mock-summary">${P.demo.summary}</p>
                <div class="mock-tabs">${P.views.public.tabs.map((x, i) => `<span${i === 0 ? ' class="on"' : ""}>${x}</span>`).join("")}</div>
                <div class="mock-gallery"><i style="background:#ff90e8"></i><i style="background:#ffc900"></i><i style="background:#23a094"></i><i style="background:#90a8ed"></i><i style="background:#ff7051"></i><i style="background:#b4e66e"></i></div>
                <div class="m8-skills">${P.demo.skills.map((s) => `<span>${s}</span>`).join("")}</div>
              </div>
            </div>
          </article>
          <article class="view reveal">
            <div class="view-label"><span class="tag">${P.views.admin.tag}</span><h3>${P.views.admin.title}</h3><p>${P.views.admin.desc}</p></div>
            <div class="mock" aria-hidden="true">
              <div class="mock-bar"><i></i><i></i><i></i><span>${P.views.admin.bar}</span></div>
              <div class="mock-body">
                ${P.views.admin.fields
                  .map(
                    (f, i) => `<div class="mock-field"><span>${f}</span><div class="mock-line${i % 2 ? " short" : ""}"></div><em>${P.views.admin.edit}</em></div>`
                  )
                  .join("")}
                <div class="mock-progress"><span>${P.views.admin.progress}</span><div class="progress"><i></i></div></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- LA CARTE -->
    <section class="section bg-ink" id="carte">
      <div class="wrap split">
        <div class="pass-stage reveal">${passCard(t, { name: P.demo.name, role: P.demo.role, big: true })}</div>
        <div class="reveal">
          <span class="kicker" style="color:#000">${P.card.kicker}</span>
          <h2 style="margin:22px 0 24px">${P.card.title}</h2>
          <p class="lead" style="margin-bottom:28px">${P.card.lead}</p>
          <ul class="pill-list">${P.card.uses.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <!-- EMPLOYEURS -->
    <section class="section bg-paper" id="employeurs">
      <div class="wrap">
        ${head(P.employers)}
        <div class="steps emp-steps reveal">
          ${P.employers.steps.map((s, i) => `<div class="step"><div class="step-num">${i + 1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("")}
        </div>
        <div class="funding reveal"><div class="funding-ico" aria-hidden="true">€</div><p>${P.employers.note}</p></div>
        <p style="margin-top:24px"><a class="btn btn-dark" href="${contact(4)}">${P.employers.cta} <span class="arrow" aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <!-- OBTENIR -->
    <section class="section bg-yellow" id="obtenir">
      <div class="wrap">
        ${head(P.get)}
        <div class="pricing">
          <article class="plan plan-main reveal">
            <span class="tag plan-badge">${P.get.p1.badge}</span>
            <h3>${P.get.p1.title}</h3>
            <div class="price">${P.get.p1.price}</div>
            <p>${P.get.p1.desc}</p>
            <a class="btn btn-dark" href="${contact(0)}">${P.get.p1.cta} <span class="arrow" aria-hidden="true">→</span></a>
          </article>
          <article class="plan reveal">
            <span class="tag plan-badge">${P.get.p2.badge}</span>
            <h3>${P.get.p2.title}</h3>
            <div class="price">${P.get.p2.price}</div>
            <p>${P.get.p2.desc}</p>
            <a class="btn" href="${contact(1)}">${P.get.p2.cta} <span class="arrow" aria-hidden="true">→</span></a>
          </article>
        </div>
        <div class="funding reveal"><div class="funding-ico" aria-hidden="true">€</div><p>${t.home.pricing.funding}</p></div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section" id="faq-pass">
      <div class="wrap">
        ${head(P.faq)}
        <div class="faq">
          ${P.faq.items.map((q) => `<details class="reveal"><summary>${q[0]}</summary><div class="answer">${q[1]}</div></details>`).join("")}
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="wrap reveal">
        <h2>${P.final.title}</h2>
        <p>${P.final.lead}</p>
        <div class="hero-actions">
          <a class="btn btn-dark" href="${contact(1)}">${P.final.cta1} <span class="arrow" aria-hidden="true">→</span></a>
          <a class="btn" href="${href(lang)}#parcours">${P.final.cta2}</a>
        </div>
      </div>
    </section>`;
}
