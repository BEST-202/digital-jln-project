# Digital JLN Project

Digitalisation de la **Mission Jésus Lumière des Nations (JLN Mission)**.

## Le site `jlnmission.org`

Site statique en français. Toutes les pages partagent le même menu, le même pied de page et le même style.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Qui sommes-nous (histoire, vision, pasteurs, valeurs) | `qui-sommes-nous.html` |
| Nos églises | `eglises.html` |
| Nos centres | `centres.html` |
| Grands programmes | `programmes.html` |
| Prédications | `predications.html` |
| Ressources (toutes les publications, dans `src/donnees/livres.txt`) | `ressources.html` |
| Galerie (photos des événements et des cultes, publications) | `galerie.html` |
| Agenda (horaires et dates) | `agenda.html` |
| Soutenir | `soutenir.html` |
| Contact (rendez-vous, prière, question) | `contact.html` |
| Site en maintenance | `maintenance.html` |
| Page introuvable | `404.html` |

Les anciennes adresses en `.html` mènent aux nouvelles. `a-propos.html`, `structures.html` et `nous-ecrire.html` redirigent vers les nouvelles pages (voir `.htaccess`).

## Organisation du dépôt

- `site/` : le site prêt à mettre en ligne. **Ne pas le modifier à la main** : il est recréé à chaque compilation.
- `src/pages/` : le contenu de chaque page. Les lignes en haut du fichier donnent le titre, la description et le style.
- `src/donnees/` : les vidéos, les photos et les publications, une par ligne. `src/galeries.js` en fait des galeries.
- `src/gabarit/` : ce qui est commun à toutes les pages (en-tête, pied de page, icônes).
- `src/site.js` : l'adresse du site, le menu et les versets du pied de page.
- `src/styles/` : le style ([Tailwind CSS](https://tailwindcss.com) 4). Les couleurs, la police, l'en-tête et le pied de page sont dans `commun.css`.
- `src/public/` : images, police, scripts, `.htaccess` et `robots.txt`, copiés tels quels.

### Le style des pages

- `socle.css` : ce que toutes les pages partagent (titres Marcellus, boutons, en-tête posé sur la photo, dernière invitation).
- `vitrine.css` : l'accueil. `site.css` : les pages intérieures. `contact.css` : les formulaires. `accueil.css` : la page de maintenance. `nations.css` : le globe.
- `corps: class="vitrine"` en tête d'une page pose l'en-tête sur la photo ; il devient blanc quand on descend.
- Les églises du globe sont dans `src/gabarit/villes.html`, commun à l'accueil et à Nos églises. Pour en ajouter une, copier un bouton : `data-lieu` donne la latitude et la longitude, `data-adresse` l'adresse. `eglises#paris` ouvre le globe sur Paris. `data-parcours` marque une ville de l’histoire de JLN, dessinée en cercle vide.
- Les adresses des sites des centres sont dans `CENTRES`, dans `src/site.js`. L'accueil, Nos centres et le pied de page les reprennent. Une adresse vide retire le lien. Sept sites sont des dossiers de jlnmission.org : `python3 outils/assembler.py` les réunit avec le site mère dans un seul zip.

- Adresses, couvertures de livres et photos d'ATMO, d'Alliance, de Matondo et des dédicaces : [missionjln.org](https://missionjln.org). Aucune image n'est générée par IA.
- Image de la Terre : NASA, domaine public. Titres : police Marcellus, licence SIL OFL.

## Modifier le site

Avec Node.js 20 ou plus récent :

```bash
npm install     # la première fois seulement
npm run build
```

La compilation s'arrête si un lien interne ne mène nulle part. Pour ajouter une page, créer le fichier dans `src/pages/`, puis l'ajouter au menu dans `src/site.js`. Le champ `groupe` range la page sous « La mission » ou « Programmes ».

Aperçu local : `npx serve site`. Un serveur simple comme `python3 -m http.server` ne connaît pas les adresses sans « .html ».

Quand un horaire change, le corriger à quatre endroits : `src/pages/agenda.html`, `src/pages/index.html`, `src/public/assets/js/prochain.js` (prochain programme de l'accueil) et, pour les Cliniques de l'âme, `src/public/assets/js/contact.js`.

### Adresses des pages

Les fichiers restent en `.html`, mais les adresses n'en ont pas : `contact.html` s'ouvre à `/contact`. Dans `src/`, écrire les liens avec `.html` ; la compilation les raccourcit. C'est `.htaccess` qui relie l'adresse au fichier et redirige les anciens liens : sans lui, seul l'accueil s'ouvre.

### Ajouter une vidéo, une photo ou une publication

- **Vidéo** : une ligne en haut de `src/donnees/videos.txt`, avec l'identifiant YouTube, le filtre, l'événement, le thème, le prédicateur et la date. Une information inconnue reste vide. `npm run miniatures` copie ensuite la miniature dans le site. Sans cette copie, la miniature est lue chez YouTube.
- **Photo** : déposer le fichier JPEG dans `src/public/assets/img/`, puis ajouter une ligne dans `src/donnees/photos.txt`. La photo n'est jamais recadrée.
- **Facebook et Instagram** : une ligne dans `src/donnees/publications.txt`. Une page ou un compte affiche seul ses dernières publications. Le lien d'une publication affiche cette publication. Le visiteur donne son accord avant le chargement.

La page Facebook « Terre Sacrée /JLN » ne montre pas ses publications aux visiteurs non connectés : le module de Facebook renvoie vers la connexion. Elle n'est donc pas dans la liste. À vérifier dans les réglages de la page (restriction de pays ou d'âge).

Un lien vers `https://www.youtube.com/watch?v=…` ouvre la vidéo dans la page dès que `video` figure dans la ligne `scripts:` de cette page. Les vidéos ne se lancent pas en ouvrant le fichier directement : il faut un serveur (Hostinger, ou `npx serve site`).

## Mettre en ligne sur Hostinger

1. hPanel → **Sites web** → jlnmission.org → **Gestionnaire de fichiers**.
2. Sauvegarder le contenu de `public_html`, puis le vider.
3. Téléverser **le contenu** du dossier `site/` dans `public_html`, y compris `.htaccess` (fichier caché).
4. Dans Google Search Console, soumettre `https://www.jlnmission.org/sitemap.xml`.

### Mode maintenance

Dans `.htaccess`, retirer le `#` devant les lignes du bloc « Mode maintenance ». Seules les pages Maintenance, Qui sommes-nous et Contact restent alors ouvertes ; les autres adresses affichent la page de maintenance avec le code 503. Remettre les `#` pour rouvrir le site.

## Mesurer les visites

`src/public/visites/` compte les visites des huit sites sur l'hébergement même, sans Google ni cookie.

- `compter.js` signale chaque page vue à `compter.php`. `outils/assembler.py` l'ajoute à toutes les pages, sites des centres compris, sauf 404 et maintenance.
- Les chiffres se lisent sur `https://www.jlnmission.org/visites/`, avec le lien privé `?cle=…`. Ne jamais écrire la clé dans ce dépôt.
- Les données sont dans `visites-donnees/`, à côté de `public_html` : remplacer le site ne les efface pas. `acces.txt` y contient l'empreinte SHA-256 de la clé ; la remplacer change le lien.
- Un visiteur compte une fois par jour. L'adresse IP n'est pas enregistrée : elle sert à calculer un code, avec un « sel » effacé le lendemain. Un changement de réseau dans la journée peut compter deux fois la même personne.
- Le pays vient du fuseau horaire de l'appareil. Les robots connus sont écartés.

## Formulaires

Le visiteur envoie lui-même son message depuis WhatsApp. Le site ne garde pas ces messages et ne les envoie à aucun autre service. Le numéro se change au début de `src/public/assets/js/contact.js`, et dans les liens des pages et du pied de page.

## À compléter avec la mission

- Adresses de Matadi, Lubumbashi, Bunia, Paris, Tours et Berlin, et pasteur de Paris
- Responsable de Mbanza-Ngungu
- Moyens officiels pour les dons (Mobile Money, noms des comptes)
- Adresse e-mail officielle et adresse du siège
- Liens de Kenawe, Losambo et Allô Grossesse
- Dates des temps forts : Alliance, Matondo, Trône Blanc et nuits de prière
- Témoignages, avec l'accord des personnes
- L'accord des personnes visibles sur les photos (cultes, prières, Alliance, dédicaces, consécration), avant la mise en ligne
- Informations manquantes des vidéos (cases vides de `src/donnees/videos.txt`)
- Photos et dates des vernissages des Éditions Kenawe et des activités de Losambo
