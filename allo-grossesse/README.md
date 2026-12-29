# Site Allô Grossesse

Site statique en français, distinct de `jlnmission.org`. Pas de compilation : le dossier `site/` se modifie directement et se met en ligne tel quel.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Accompagnement (étapes, calcul de la semaine, livres, signes d'alerte) | `accompagnement.html` |
| Émissions (24 vidéos, filtres) | `emissions.html` |
| Contact (message préparé pour WhatsApp) | `contact.html` |
| Page introuvable | `404.html` |

L'en-tête et le pied de page sont répétés dans chaque fichier : un changement de menu se fait dans les cinq.

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), à la racine du domaine ou du sous-domaine. Sans `.htaccess`, seul l'accueil s'ouvre, car les adresses n'ont pas « .html ». Le site ne fonctionne pas dans un sous-dossier : la page 404 et `.htaccess` partent de la racine.

## Modifier

- **Numéro WhatsApp** : en haut de `assets/js/contact.js`, dans `contact.html` et dans le pied de chaque page.
- **Vidéo** : copier une ligne `<li>` dans `emissions.html`, changer l'identifiant YouTube, et déposer la miniature dans `assets/img/videos/`.

## Sources du contenu

- Document « La vision de la communauté JLN » et page Allô Grossesse de missionjln.org (dont les couvertures des livres)
- Chaînes YouTube Pasteur Levi Kongolo, B-One TV Congo et Maajabu TV (titres, dates, miniatures)
- Notice de l'auteur sur Amazon
- Signes d'alerte : Institut national de santé publique du Québec et CDC

La page Facebook officielle demande une connexion : son contenu n'a pas été repris.

## À compléter avec la mission

- Adresse du site (domaine ou sous-domaine), puis `canonical`, `og:url`, image de partage et plan du site
- Textes et photos de la page Facebook
- Jour, heure et chaîne de l'émission, si elle continue
- Accord des couples qui témoignent

## Design

- Le cercle vert et la future mère reprennent le motif du logo. L’illustration `site/assets/img/future-mere.svg` est un dessin original, pas une personne réelle.
- Le bas de la robe a la couleur de la bande vert forêt (`--foret`) : changer les deux ensemble.
- Le rose est réservé aux avertissements médicaux et au foulard.
