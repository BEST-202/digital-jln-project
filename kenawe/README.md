# Site Kenawe Éditions

Site vitrine statique en français de Kenawe Éditions, prévu à `https://www.jlnmission.org/kenawe/`. Le contenu de `site/` va dans le dossier `kenawe/` de jlnmission.org.

Les adresses n'ont pas de « .html » : c'est `site/.htaccess` qui les fait marcher, donc le site se teste avec Apache, dans un dossier `kenawe/`.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Catalogue des 65 livres, par rayon, avec recherche | `livres.html` |
| Une page par livre | `livre/*.html` |
| Vocation et photos | `maison.html` |
| Commande de plusieurs livres sur WhatsApp | `commander.html` |

## Modifier

Les pages sont fabriquées : ne pas les corriger à la main dans `site/`.

- **Un livre** : une ligne dans `donnees/livres.json`, et deux couvertures à plat dans `site/assets/img/livres/` (`id.webp` en 640 × 960, `id-320.webp` en 320 × 480). `couleur` est le fond de la page ; il porte du texte blanc.
- **Textes, menu, numéro WhatsApp** : `construire.mjs`.
- **Adresses de ce site, de JLN Mission et des autres centres** : `donnees/reseau.json`, le seul endroit où elles sont écrites. Changer `ici` met aussi à jour `.htaccess`, la page 404, le plan du site et les liens de partage.
- **Styles** : Tailwind CSS 4, dans `styles/site.css`.
- Puis `npm install` et `npm run build`.

## Parti pris

Les livres s'ouvrent en éventail comme les pages du K du logo, et le fond prend la couleur du livre montré. Le site lui-même reste dans l'anthracite, la pierre et le blanc du logo. Ne pas ajouter de slogan, de résumé ni de prix que la maison n'a pas publiés.

## Sources

- Titres, descriptions, rayons, vocation et « Écrire pour transmettre. Publier pour pérenniser. » : `missionjln.org`, par le catalogue déjà repris sur `jlnmission.org`.
- Couvertures : images en volume de `missionjln.org`, remises à plat. Celle de « 40 thèmes » vient du site Losambo.
- « Au dos du livre » : phrases relevées sur les quatrièmes de couverture visibles d'Alliance Home Library.
- Paroles de l'auteur, tables des matières, extraits et liens Eglise Shop : fiches de `eglise.shop`, lues le 29 décembre 2026.
- Liens Amazon : recherche du 29 décembre 2026.
- Photos : sortie officielle d'Alliance Home Library, reprises de `missionjln.org`.

Ajout de notre part : « La prière accompagne le suivi médical, elle ne le remplace pas », sur cinq livres (grossesse, stérilité, guérison).

## À confirmer

- Le numéro qui reçoit les commandes : +243 999 964 995 est celui de JLN Mission.
- Le titre « L'administration dans l'Église », écrit ainsi sur la couverture ; le catalogue dit « de l'Église ».
- Le dos de « Je m'oppose au divorce » porte « Je m'oppose au mariage » sur l'image du livre.
- « Pouvoir invisible des femmes des serviteurs de Dieu » (David Kalonji Kabunga), édité par Kenawe selon Amazon, et « 1000 prières pour ma nation », en vente sur Eglise Shop : absents du catalogue.
- Les autres centres dans jlnmission.org : leurs liens ne marcheront qu'une fois leurs dossiers en ligne.
