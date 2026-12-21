import { CONTACT_EMAIL } from "../layout.mjs";

export function legal(t) {
  const L = t.legal;
  return `
    <section class="legal">
      <div class="wrap">
        <article class="doc">
          <h1>${L.title}</h1>
          ${L.sections
            .map(([h, ...ps]) => `<h2>${h}</h2>${ps.map((p) => `<p>${p.replace("{email}", `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`)}</p>`).join("")}`)
            .join("\n")}
        </article>
      </div>
    </section>`;
}
