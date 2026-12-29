# Site Losambo

Site statique en français de la structure de prière Losambo, distinct de `jlnmission.org`. Seul le dossier `site/` est mis en ligne. Un seul script, `assets/js/animations.js`, porte les animations et la galerie ; sans lui, les pages restent complètes.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Qui sommes-nous | `mission.html` |
| Rencontres (affiches et photos) | `activites.html` |
| Prier (versets, livres, messages) | `prier.html` |
| Contact | `contact.html` |
| Page introuvable | `404.html` |

L'en-tête et le pied de page sont répétés dans chaque fichier : un changement de menu se fait dans les six.

## Parti pris

Le site montre les documents de Losambo tels qu'ils sont : affiches, photos entières, publications et document de vision. L'étiquette jaune des dates vient de l'affiche du 27 janvier 2023. Peu de texte à l'écran : le détail s'ouvre à la demande. Ne pas ajouter de slogan ni d'activité que Losambo n'a pas annoncés.

## Animations

- Ouverture : quatre photos se succèdent toutes les six secondes, avec un bouton pour arrêter.
- Verset et objectifs (`allumer`) : les mots s'éclairent quand on descend.
- Bande de photos : elle avance avec le défilement de la page.
- Titres et photos se dévoilent à l'arrivée ; une photo touchée s'agrandit.
- Si l'appareil demande moins d'animations, tout reste immobile.

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), à la racine du domaine ou du sous-domaine. Sans `.htaccess`, seul l'accueil s'ouvre, car les adresses n'ont pas « .html ».

## Modifier

- **Ajouter une rencontre** : copier une `<section>` dans `activites.html`, et la ligne correspondante dans `index.html`. Les photos se rangent seules ; mettre `class="h"` sur une photo en hauteur.
- **Numéro** : il est écrit sur chaque page (`+243823067344` et la forme avec espaces).
- **Styles** : Tailwind CSS 4, dans `styles/site.css`, puis `npm install` et `npm run styles`.

## Sources

- Page Facebook Losambo (100087900603824) et profil Losambo Rdc (100087680560896) : présentation, coordonnées, messages, versets, affiches, photos et logo. Publications publiques de novembre 2022 à septembre 2023. Émojis retirés, textes abrégés, quelques fautes corrigées.
- Document « La vision de la communauté JLN », partie 5.3 : nature, objectifs, postes de prière et projets.

## À savoir

- La page Facebook et une bannière renvoient à `losambo.com`. Le 29 décembre 2026, cette adresse présente une application de prière sans mention de JLN. Le site n'y renvoie donc pas.
- La publication Facebook cite « 1 Rois 8.5 » ; le texte est celui de 1 Rois 8.50, corrigé sur le site.
- La vidéo Facebook du 27 janvier 2023 n'est plus accessible au public.

## À compléter avec l'équipe

- Adresse du site, puis `canonical`, `og:url`, `og:image` (`assets/img/partage.jpg` est prête) et plan du site
- Confirmation du numéro et du lieu de rencontre, prochaine rencontre
- Vidéos à lire dans le site
