// Médiation ∞ Maîtrise — M8M ASBL
// L'adresse de contact se règle dans src/layout.mjs (CONTACT_EMAIL).
(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Menu mobile
  const setMenu = (open) => {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
  };
  toggle?.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
  document.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // Pré-sélection du sujet du formulaire
  const subject = document.getElementById("f-subject");
  if (subject) {
    const i = Number(new URLSearchParams(location.search).get("sujet"));
    if (Number.isInteger(i) && subject.options[i]) subject.selectedIndex = i;
    document.querySelectorAll("[data-sujet]").forEach((a) =>
      a.addEventListener("click", () => { subject.value = a.dataset.sujet; })
    );
  }

  // Envoi : ouvre la messagerie avec la demande pré-remplie
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      status.hidden = false;
      status.style.background = "#ff90e8";
      status.textContent = form.dataset.msgInvalid;
      (!name ? form.elements.name : form.elements.email).focus();
      return;
    }
    const lines = [];
    form.querySelectorAll("input, select").forEach((el) => {
      const label = form.querySelector(`label[for="${el.id}"]`);
      if (el.value.trim()) lines.push(`${label ? label.firstChild.textContent.trim() : el.name} : ${el.value.trim()}`);
    });
    lines.push("", form.elements.message.value.trim());
    const subj = `[M8M ASBL] ${subject.value}`;
    location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines.join("\n"))}`;
    status.hidden = false;
    status.style.background = "";
    status.textContent = form.dataset.msgOk;
  });

  // Apparition au défilement
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }
})();
