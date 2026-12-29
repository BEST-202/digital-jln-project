# Site Alliance Academy

Site vitrine en français du centre biblique de JLN, distinct de `jlnmission.org` et de la plateforme des cours. Seul le dossier `site/` est mis en ligne.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Formations et manuels | `formations.html` |
| Cours en ligne | `cours.html` |
| L'école (niveaux, fondateur, équipe) | `ecole.html` |
| S'inscrire, questions, adresse | `inscription.html` |
| Page introuvable | `404.html` |

## Modifier

Les pages de `site/` sont produites : ne pas les corriger à la main.

- **Adresse de la plateforme, téléphone, WhatsApp, manuels, matières, équipe** : `src/donnees.mjs`.
- **Contenu et mise en page** : `src/pages.mjs`. **Styles** : `styles/site.css` (Tailwind CSS 4).
- Puis `npm install` (une fois) et `npm run build`.

Si la plateforme change d'adresse, revoir aussi les deux liens de cours dans `src/pages.mjs`.

## Parti pris

Tout vient du logo : l'orange du blason, le marine du ruban, le blason comme cadre des personnes, les manuels qui se déploient comme les pages du livre. « L'école en ligne qui me fait grandir » est la devise imprimée sur les manuels de l'école. Ne pas ajouter de slogan, de chiffre ni de cours que l'école n'a pas annoncés.

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), à la racine du domaine ou du sous-domaine. Sans `.htaccess`, seul l'accueil s'ouvre, car les adresses n'ont pas « .html ».

## Sources (29 décembre 2026)

- `missionjln.org` : les quatre formations, les manuels et leurs couvertures, les photos.
- `aa.jlnmission.org` : cours, leçons, prix, équipe, téléphone, adresse.
- `ecolealliance.academy` : questions fréquentes, présentation du fondateur.
- « La vision de la communauté JLN », partie 5.2 : les trois niveaux, la phrase de la page L'école.
- 2 Timothée 2.15, version Louis Segond.

La répartition des manuels entre les quatre formations suit leurs titres ; elle est à valider par l'école.

## À compléter avec l'équipe

- Rôle du nouveau site : l'adresse d'Alliance Academy reste `aa.jlnmission.org` (confirmé le 29 décembre 2026). Reste à décider s'il remplace le site qui s'y trouve.
- Sur cette plateforme, seuls « Enseignements bibliques » et « La prière d'intercession » ont des leçons. Les autres matières sont listées sans inscription ni prix.
- Portrait du Pasteur Pepitho Longolamayi.
- `contact@allianceacademy.org`, affiché sur `ecolealliance.academy`, n'est pas repris : son domaine n'est pas celui de l'école.
- Adresse du site, puis `canonical`, `og:url` et image de partage.
