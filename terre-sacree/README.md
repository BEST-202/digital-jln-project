# Site Terre Sacrée

Site statique en français de Terre Sacrée, église et centre de formation de JLN, distinct de `jlnmission.org`. Seul le dossier `site/` est mis en ligne.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Qui sommes-nous (logo, histoire, foi, organisation) | `qui-sommes-nous.html` |
| Se former (École des membres, parcours, formations) | `formation.html` |
| Les cultes (semaine, Cliniques de l'âme, vidéos, temps forts) | `cultes.html` |
| Nos églises (adresses et pasteurs) | `eglises.html` |

## Modifier

- Les textes sont dans `src/pages/`, l'en-tête et le pied dans `src/gabarit.html`, les styles (Tailwind CSS 4) dans `src/styles/site.css`. Ne pas modifier `site/*.html` à la main.
- Puis `npm install` et `npm run site`.
- Le numéro WhatsApp est dans `construire.mjs`. Il est aussi écrit dans le gabarit et dans `eglises.html`.
- Les horaires des cultes sont dans `src/pages/cultes.html`, et dans `site/assets/js/site.js` pour « Prochain culte ».

## Parti pris

Les couleurs, le cadre arrondi et le S viennent du logo, tracé en vectoriel dans `src/logo.svg`. Ne pas ajouter de slogan, de chiffre ou d'activité que Terre Sacrée n'a pas annoncés.

## Sources

- Livret « Membres, Église Terre Sacrée » : vision, S.A.C.R.É.E., devise, sens du logo, histoire, confession de foi, École des membres, parcours, formations, départements. Textes abrégés.
- `missionjln.org/terre-sacree` : présentation et organisation.
- `jlnmission.org` (PR 4) : horaires, adresses, pasteurs et portraits.
- Photos de la page Facebook Terre Sacrée /JLN, Matondo 2026 ; vidéos de la chaîne Terre Sacrée TV.

## À confirmer

- Adresse de Ma Campagne : 9 avenue Colonel Mpia sur `missionjln.org`, mais 7 sur l'affiche de Matondo 2026.
- Numéro à utiliser : pour l'instant celui de JLN Mission.
- Adresses de Matadi, Lubumbashi, Bunia, Paris, Tours, Berlin, Cotonou et Johannesburg.
- Adresse du site, puis `canonical`, `og:url` et `og:image`.
- Lecture des vidéos sur le site en ligne : YouTube autorise l'intégration des quatre, mais la lecture n'a pas été testée.

## Liens avec le site mère et les autres centres

Chaque page renvoie à `www.jlnmission.org` (bandeau du haut et pied de page) et aux sept autres sites (« Nos autres centres »). Toutes ces adresses sont dans `src/sites.json` : les changer là, puis `npm run site`. Les sous-domaines sont prévus, pas encore en ligne ; celui d'Alliance Academy, `aa.jlnmission.org`, est confirmé par BEST.
