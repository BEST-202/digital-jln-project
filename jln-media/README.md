# Site JLN Média

Site statique en français du centre de production de JLN, dans le dossier `/media/` de `jlnmission.org`.

| Page | Fichier |
|---|---|
| Accueil : écran à programmes, dernières diffusions, vidéos courtes, entretiens, audience | `index.html` |
| Vidéos : 255 vidéos, recherche et filtres | `videos.html` |
| Photos : 75 photos en huit galeries | `photos.html` |
| Le centre et contact | `centre.html` |
| Page introuvable | `404.html` |

## Construire

```
npm install
npm run build
```

`src/build.js` assemble les pages dans `site/`, et Tailwind CSS 4 produit les styles. Ne rien modifier dans `site/`, le dossier est recréé à chaque fois.

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), dans le dossier `media` de `www.jlnmission.org`. Les pages ont des adresses sans `.html` (`/media/videos`), grâce à `.htaccess`.

Pour changer de dossier, modifier la ligne `media` de `src/donnees/centres.txt`, puis relancer `npm run build` : la page 404, `.htaccess`, les liens canoniques et de partage suivent.

## Modifier

- **Ajouter une vidéo** : une ligne en haut de `src/donnees/videos.txt`, et sa miniature `src/public/assets/img/videos/IDENTIFIANT.webp` (640 × 360).
- **Vidéos courtes** : `src/donnees/brefs.txt`. **Photos** : `src/donnees/photos.txt`.
- **Programmes de l'écran d'ouverture** : la liste `ecrans` de `src/build.js`. Chaque image vient du programme nommé, et le bouton lance une de ses vidéos.
- **Adresses du site mère et des centres** : `src/donnees/centres.txt`, seul endroit où elles sont écrites. Les centres sont des dossiers de jlnmission.org, sauf Alliance Academy (aa.jlnmission.org).
- **Menu, pied de page** : `src/gabarit.html`.

## Vidéos

Elles se lisent dans le site avec le lecteur YouTube, y compris les vidéos courtes, en format vertical. Il faut une vraie adresse web : YouTube refuse la lecture depuis un fichier ouvert sur l'ordinateur. Le 29 décembre 2026, YouTube autorisait la lecture hors de son site pour les 20 vidéos vérifiées, toutes tirées de l'accueil ou de la page Vidéos. Les autres n'ont pas été vérifiées une à une ; le lecteur garde un lien vers YouTube.

## Sources

- Textes : page JLN Média de missionjln.org.
- Vidéos, miniatures et images filmées : chaîne YouTube Canal Mission (@TERRESACREETV-CANALMISSION).
- Liste des vidéos et photos : travail fait pour jlnmission.org (PR 4), complété par neuf vidéos.
- Abonnés : missionjln.org, relevé du 12 décembre 2026 ; YouTube, relevé du 29 décembre 2026.
- Numéro : celui de JLN Mission, déjà utilisé sur jlnmission.org.

## À compléter avec la mission

- Logo propre à JLN Média : le site porte le monogramme JLN suivi de « Média ». Le logo dessiné pour Canal Mission a été écarté.
- Numéro ou adresse propres au centre, s'il y en a.

## Design

Bleu de la scène filmée, orange des affiches Alliance et Matondo, titres en Sofia Sans Extra Condensed. Les animations s'arrêtent quand l'appareil demande moins de mouvement ; le défilement de l'accueil a un bouton pause.
