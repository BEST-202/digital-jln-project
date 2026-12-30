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

Adresse prévue : https://www.jlnmission.org/allogrossesse/. Dans l'hébergement de jlnmission.org, créer le dossier `allogrossesse` à la racine et y téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché). Sans `.htaccess`, seul l'accueil s'ouvre, car les adresses n'ont pas « .html ».

Le nom du dossier est écrit dans `.htaccess`, `404.html`, et dans les balises `canonical` et `og:` des quatre pages : le changer partout si l'adresse change. Le mode maintenance de jlnmission.org ne ferme pas ce dossier, qui a son propre `.htaccess`.

## Modifier

- **Numéro WhatsApp** : en haut de `assets/js/contact.js`, dans `contact.html` et dans le pied de chaque page.
- **Adresses des autres centres** : dans `assets/js/centres.js`, seulement là. Ces sites doivent être en ligne avant celui-ci, sinon supprimer leur ligne.
- **Vidéo** : copier une ligne `<li>` dans `emissions.html`, changer l'identifiant YouTube, et déposer la miniature dans `assets/img/videos/`.

## Sources du contenu

- Document « La vision de la communauté JLN » et page Allô Grossesse de missionjln.org (dont les couvertures des livres)
- Chaînes YouTube Pasteur Levi Kongolo, B-One TV Congo et Maajabu TV (titres, dates, miniatures)
- Notice de l'auteur sur Amazon
- Signes d'alerte : Institut national de santé publique du Québec et CDC

La page Facebook officielle demande une connexion : son contenu n'a pas été repris.

## À compléter avec la mission

- Textes et photos de la page Facebook
- Jour, heure et chaîne de l'émission, si elle continue
- Accord des couples qui témoignent, et de la femme visible sur `couple.webp`

## Design

Même niveau de présentation que missionjln.org et le nouvel accueil de jlnmission.org, avec les couleurs du logo Allô Grossesse. Titres en Marcellus, textes en Roboto.

- L'en-tête est posé sur l'ouverture et devient blanc quand on descend ; sur téléphone, le menu couvre l'écran (`site/assets/js/site.js`).
- Les textes de présentation sont ceux de missionjln.org.
- Le rose est réservé aux avertissements médicaux.

Images, toutes réelles et seulement recadrées (`main-bebe.webp` est aussi éclaircie) :

| Fichier | Origine |
|---|---|
| `ouverture.webp`, `main-bebe.webp` | Émission du 19 mai 2023 (vCczQB1D0gU) |
| `emissions.webp` | Émission du 28 octobre (QkSh32N2bsA) |
| `couple.webp` | Film du vernissage de « 40 semaines pour mon bébé » (m808JGSc28Q) |
| `grossesse.webp` | Couverture de « Comprendre l'esprit de stérilité » |
| `partage.jpg` | Image de partage : l'ouverture de l'accueil |
| `apotre-levi.webp` | Portrait fourni par la mission |

## Styles et boutons

Les styles sont écrits avec Tailwind CSS 4 dans `styles/site.css`. Le fichier servi, `site/assets/css/site.css`, est produit par :

```
npm install
npm run styles
```

Relancer `npm run styles` après avoir changé `styles/site.css` ou ajouté une classe Tailwind dans une page. L'hébergement ne demande rien de plus : seul le dossier `site/` est mis en ligne.

Boutons : `bouton`, avec `sombre` (action principale sur fond clair), `contour` (action secondaire) ou `petit` (menu). L'icône se choisit avec `ic-whatsapp`, `ic-copie`, `ic-retour` ou `ic-fermer`, `ic-lecture` pour une vidéo, flèche par défaut.

## Vidéos

Les vidéos se lisent dans le site avec le lecteur YouTube. Il faut une vraie adresse web : YouTube refuse la lecture depuis un fichier ouvert sur l'ordinateur.

Trois vidéos de 2019 portent `data-dehors` car YouTube refuse leur lecture sur d'autres sites (vérifié le 29 décembre 2026) : `3jcb2VsFovc`, `vGlGJ4ZbVzU`, `vHfoEA-nYiY`. Dans YouTube Studio, cocher « Autoriser l'intégration », puis retirer `data-dehors` et l'étiquette « S'ouvre sur YouTube » dans `site/emissions.html`.
