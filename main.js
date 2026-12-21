// Médiation & Maîtrise — M8M ASBL
// Adresse de réception des demandes : à modifier ici (et dans index.html) une fois l'adresse officielle créée.
const CONTACT_EMAIL = "contact@m8m-asbl.be";

(() => {
  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");

  // Année du pied de page
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Adresse e-mail centralisée
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = `mailto:${CONTACT_EMAIL}`;
    a.textContent = CONTACT_EMAIL;
  });

  // Menu mobile
  const closeMenu = () => {
    header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
  };
  toggle?.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  });
  document.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  // Filtres du catalogue
  const chips = document.querySelectorAll(".chip");
  const products = document.querySelectorAll(".product");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      products.forEach((p) => {
        p.hidden = !(f === "all" || p.dataset.cat === f);
        if (!p.hidden) p.classList.add("is-in");
      });
    })
  );

  // Pré-remplissage du formulaire depuis les boutons
  const subject = document.getElementById("f-subject");
  const formation = document.getElementById("f-formation");
  document.querySelectorAll("[data-formation]").forEach((a) =>
    a.addEventListener("click", () => {
      subject.value = "Inscription à une formation";
      formation.value = a.dataset.formation;
    })
  );
  document.querySelectorAll("[data-sujet]").forEach((a) =>
    a.addEventListener("click", () => { subject.value = a.dataset.sujet; })
  );

  // Envoi : ouvre le client mail avec un message pré-rempli
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      status.hidden = false;
      status.style.background = "#ff90e8";
      status.textContent = "Merci d'indiquer votre nom et une adresse e-mail valide.";
      (!name ? form.name : form.email).focus();
      return;
    }
    const lines = [
      `Nom : ${name}`,
      `E-mail : ${email}`,
      data.get("phone") ? `Téléphone : ${data.get("phone")}` : "",
      data.get("formation") ? `Formation : ${data.get("formation")}` : "",
      "",
      (data.get("message") || "").toString(),
    ].filter((l, i) => l !== "" || i === 4);
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[M8M ASBL] ${data.get("subject")}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    status.hidden = false;
    status.style.background = "";
    status.textContent = "Votre messagerie s'ouvre avec votre demande pré-remplie. Il ne reste qu'à cliquer sur « Envoyer ».";
  });

  // Apparition au défilement
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

})();
