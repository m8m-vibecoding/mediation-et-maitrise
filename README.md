# Médiation ∞ Maîtrise — M8M ASBL

Site de **M8M ASBL — Médiation ∞ Maîtrise** (M8M = Médiation ∞ Maîtrise), association belge de formation numérique.
Trilingue : français (`/`), anglais (`/en/`), néerlandais (`/nl/`).

- Une formation unique : 8 semaines, 3 volets (S1–2 bases numériques, S3–4 IA & outils, S5–8 projet pro & Talent ID), 149 €.
- **Talent ID** : le portefeuille de compétences (profil en ligne + carte physique), inclus dans la formation ou 49 € seul. Page `/talent-id/`.
- DA : néo-brutalisme éditorial dans l'esprit de Gumroad (crème, rose `#ff90e8`, jaune `#ffc900`, bordures noires, ombres décalées, police Archivo).

## Structure
- `src/i18n/fr.mjs`, `en.mjs`, `nl.mjs` : **tous les textes**, une langue par fichier
- `src/pages/` : gabarits des pages (accueil, Talent ID, mentions légales)
- `src/layout.mjs` : en-tête, pied de page, **adresse e-mail de contact** (`CONTACT_EMAIL`) et URL du site
- `public/` : styles, script, favicon
- `build.mjs` : génère le site dans `dist/`

## Commandes
```
node build.mjs          # génère dist/
npm run preview         # génère et prévisualise
```
Vercel lance `node build.mjs` automatiquement à chaque push sur `main` (voir `vercel.json`).
