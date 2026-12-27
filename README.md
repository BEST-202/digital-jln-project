# Digital JLN Project

Digitalisation de la **Mission Jésus Lumière des Nations (JLN Mission)**.

## Le site `jlnmission.org`

Site statique en français. Toutes les pages partagent le même menu, le même pied de page et le même style.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Qui sommes-nous (histoire, vision, pasteurs, valeurs) | `qui-sommes-nous.html` |
| Nos églises | `eglises.html` |
| Nos œuvres | `oeuvres.html` |
| Prédications | `predications.html` |
| Agenda | `evenements.html` |
| Soutenir | `soutenir.html` |
| Contact (rendez-vous, prière, question) | `contact.html` |
| Site en maintenance | `maintenance.html` |
| Page introuvable | `404.html` |

Les anciennes adresses `a-propos.html`, `structures.html` et `nous-ecrire.html` redirigent vers les nouvelles pages (voir `.htaccess`).

## Organisation du dépôt

- `site/` : le site prêt à mettre en ligne. **Ne pas le modifier à la main** : il est recréé à chaque compilation.
- `src/pages/` : le contenu de chaque page. Les lignes en haut du fichier donnent le titre, la description et le style.
- `src/gabarit/` : ce qui est commun à toutes les pages (en-tête, pied de page, icônes).
- `src/site.js` : l'adresse du site, le menu et les versets du pied de page.
- `src/styles/` : le style ([Tailwind CSS](https://tailwindcss.com) 4). Les couleurs, la police, l'en-tête et le pied de page sont dans `commun.css`.
- `src/public/` : images, police, scripts, `.htaccess` et `robots.txt`, copiés tels quels.

## Modifier le site

Avec Node.js 20 ou plus récent :

```bash
npm install     # la première fois seulement
npm run build
```

La compilation s'arrête si un lien interne ne mène nulle part. Pour ajouter une page, créer le fichier dans `src/pages/`, puis l'ajouter au menu dans `src/site.js`.

Aperçu local : `cd site && python3 -m http.server 8000`, puis ouvrir http://localhost:8000.

Quand un horaire change, le corriger à quatre endroits : `src/pages/evenements.html`, `src/pages/index.html`, `src/public/assets/js/prochain.js` (prochain programme de l'accueil) et, pour les Cliniques de l'âme, `src/public/assets/js/contact.js`.

Les vidéos mises en avant sont dans `src/pages/index.html` et `src/pages/predications.html` : une ligne par vidéo, avec le lien YouTube, le titre et l'orateur.

Un lien vers `https://www.youtube.com/watch?v=…` ouvre la vidéo dans la page dès que `video` figure dans la ligne `scripts:` de cette page. Les vidéos ne se lancent pas en ouvrant le fichier directement : il faut un serveur (Hostinger, ou `npx serve site`).

## Mettre en ligne sur Hostinger

1. hPanel → **Sites web** → jlnmission.org → **Gestionnaire de fichiers**.
2. Sauvegarder le contenu de `public_html`, puis le vider.
3. Téléverser **le contenu** du dossier `site/` dans `public_html`, y compris `.htaccess` (fichier caché).
4. Dans Google Search Console, soumettre `https://jlnmission.org/sitemap.xml`.

### Mode maintenance

Dans `.htaccess`, retirer le `#` devant les lignes du bloc « Mode maintenance ». Seules les pages Maintenance, Qui sommes-nous et Contact restent alors ouvertes ; les autres adresses affichent la page de maintenance avec le code 503. Remettre les `#` pour rouvrir le site.

## Formulaires

Le visiteur envoie lui-même son message depuis WhatsApp. Le site ne stocke rien et n'envoie rien à un autre service. Le numéro se change au début de `src/public/assets/js/contact.js`, et dans les liens des pages et du pied de page.

## À compléter avec la mission

- Adresse de chaque église, et pasteur de Paris
- Responsable de Mbanza-Ngungu
- Moyens officiels pour les dons (Mobile Money, noms des comptes)
- Adresse e-mail officielle et adresse du siège
- Liens de Kenawe, Losambo et Allô Grossesse
- Dates des temps forts : Alliance, Matondo, Trône Blanc et nuits de prière
- Témoignages, avec l'accord des personnes
- L'accord des personnes visibles sur `culte-assemblee.jpg` (Nos églises) et sur les photos de la consécration (Agenda), avant la mise en ligne
- Photos et dates des vernissages des Éditions Kenawe et des activités de Losambo
