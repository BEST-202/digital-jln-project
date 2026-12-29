# Site Losambo

Site statique en français de la structure de prière Losambo, distinct de `jlnmission.org`. Seul le dossier `site/` est mis en ligne.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Mission (textes bibliques, objectifs, postes de prière, projets) | `mission.html` |
| Activités (rencontres datées, photos, messages) | `activites.html` |
| Prier (carte, province du jour, versets, livres) | `prier.html` |
| Contact (message préparé pour WhatsApp) | `contact.html` |
| Page introuvable | `404.html` |

L'en-tête et le pied de page sont répétés dans chaque fichier : un changement de menu se fait dans les six.

## Le design

- **La carte** est l'élément central (accueil et Prier). L'homme en prière du logo se penche sur le pays. Chaque jour une province s'allume en jaune ; celles déjà portées pendant le tour de 26 jours restent en bleu ciel.
- **« Prier pour… »** ouvre une prière guidée en plein écran : trois sujets, l'un après l'autre, puis le partage sur WhatsApp.
- Couleurs du logo et du drapeau, polices Jost et Young Serif (licence OFL, hébergées sur le site).

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), à la racine du domaine ou du sous-domaine. Sans `.htaccess`, seul l'accueil s'ouvre, car les adresses n'ont pas « .html ».

## Modifier

- **Numéro** : en haut de `site/assets/js/contact.js`, dans `contact.html` et dans le pied de chaque page.
- **Provinces et sujets de prière** : en haut de `site/assets/js/prier.js`.
- **Styles** : Tailwind CSS 4, dans `styles/site.css`, puis `npm install` et `npm run styles`.

## Sources

- Page Facebook Losambo (100087900603824) et profil Losambo Rdc (100087680560896) : présentation, coordonnées, messages, versets, photos et logo. Publications publiques de novembre 2022 à septembre 2023.
- Document « La vision de la communauté JLN », partie 5.3 : objectifs, postes de prière et projets.
- Carte : limites des provinces d'Overture Maps, version 2026-12-16.0, d'après OpenStreetMap (licence ODbL), simplifiées. La mention en pied de page est obligatoire.
- Le nom des 26 provinces, leur rotation et les phrases des sujets de prière ont été ajoutés pour le site : à valider par l'équipe.

## À savoir

- La page Facebook et les affiches renvoient à `losambo.com`. Le 29 décembre 2026, cette adresse présente une application de prière sans mention de JLN. Le site n'y renvoie donc pas.
- La publication Facebook cite « 1 Rois 8.5 » ; le texte est celui de 1 Rois 8.50, corrigé sur le site.
- La vidéo Facebook du 27 janvier 2023 n'est plus accessible au public.

## À compléter avec l'équipe

- Adresse du site, puis `canonical`, `og:url`, `og:image` (`assets/img/partage.jpg` est prête) et plan du site
- Confirmation du numéro et du lieu de rencontre, prochaines dates
- Avancement des projets (radio, cité de retraite, maisons de prière)
- Vidéos à lire dans le site
