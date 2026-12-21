// Éléments réutilisés entre les pages.

// Carte Talent ID (maquette visuelle de la carte physique)
export function passCard(t, { name, role, big = false }) {
  const P = t.common.passCard;
  // motif décoratif déterministe
  const cells = Array.from({ length: 25 }, (_, i) => ((i * 7 + 3) % 5 < 2 || i % 6 === 0 ? 1 : 0));
  return `
  <div class="m8-card${big ? " m8-card-big" : ""}" aria-hidden="true">
    <div class="m8-card-top">
      <span class="m8-logo">Talent<span>ID</span></span>
      <span class="m8-chip"></span>
    </div>
    <div class="m8-card-mid">
      <div class="m8-avatar">${name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
      <div>
        <strong>${name}</strong>
        <small>${role}</small>
      </div>
    </div>
    <div class="m8-card-bottom">
      <div class="m8-skills">${P.skills.map((s) => `<span>${s}</span>`).join("")}</div>
      <div class="m8-code">${cells.map((c) => `<i${c ? ' class="on"' : ""}></i>`).join("")}</div>
    </div>
    <div class="m8-card-foot">${P.foot}</div>
  </div>`;
}

// Icônes des publics (FILL est remplacé par une couleur)
export const ICONS = [
  '<circle cx="22" cy="22" r="20" fill="FILL" stroke="#000" stroke-width="2.5"/><path d="M14 23 l6 6 11-13" fill="none" stroke="#000" stroke-width="3"/>',
  '<rect x="3" y="3" width="38" height="38" rx="6" fill="FILL" stroke="#000" stroke-width="2.5"/><path d="M12 30 L22 12 L32 30 Z" fill="#fff" stroke="#000" stroke-width="2.5"/>',
  '<path d="M22 2 L27 17 L42 22 L27 27 L22 42 L17 27 L2 22 L17 17 Z" fill="FILL" stroke="#000" stroke-width="2.5"/>',
  '<circle cx="22" cy="22" r="20" fill="FILL" stroke="#000" stroke-width="2.5"/><circle cx="22" cy="22" r="8" fill="#fff" stroke="#000" stroke-width="2.5"/>',
  '<rect x="3" y="10" width="38" height="24" rx="12" fill="FILL" stroke="#000" stroke-width="2.5"/><circle cx="15" cy="22" r="5" fill="#fff" stroke="#000" stroke-width="2.5"/><circle cx="29" cy="22" r="5" fill="#fff" stroke="#000" stroke-width="2.5"/>',
  '<rect x="3" y="3" width="38" height="38" rx="19" fill="FILL" stroke="#000" stroke-width="2.5"/><path d="M22 12 V32 M12 22 H32" stroke="#000" stroke-width="3"/>',
];
