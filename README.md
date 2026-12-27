# Digital JLN Project

Digitalisation de la **Mission Jésus Lumière des Nations (JLN Mission)**.

## Site officiel `jlnmission.org` (dossier `site/`)

Site statique en français, sans rien à charger d'ailleurs, pour rester rapide sur les connexions mobiles lentes.

| Page | Fichier |
|---|---|
| Accueil | `index.html` |
| Qui sommes-nous (vision, pasteur, croyances) | `a-propos.html` |
| Nos églises (Kinshasa, Mbanza-Ngungu, Brazzaville) | `eglises.html` |
| Nos structures (Terre Sacrée, Losambo, Alliance Academy, Allô Grossesse, Clinique de l'âme, Éditions Kenawe, Alliance Méditation du jour) | `structures.html` |
| Prédications (ADNJ TV, livres, audio) | `predications.html` |
| Agenda | `evenements.html` |
| Soutenir (Mobile Money, diaspora) | `soutenir.html` |
| Contact (téléphone, WhatsApp, prière) | `contact.html` |

Référencement inclus : titres et descriptions par page, balises Open Graph, données structurées `Church` (schema.org), `sitemap.xml`, `robots.txt`, page 404.

### Aperçu local

Ouvrir `site/index.html` dans un navigateur, ou :

```bash
cd site && python3 -m http.server 8000
```

### Mise en ligne sur Hostinger

1. hPanel → **Sites web** → jlnmission.org → **Gestionnaire de fichiers**.
2. Sauvegarder puis vider `public_html` (le site Hostinger Horizons actuel doit être désactivé ou remplacé).
3. Téléverser **le contenu** du dossier `site/` dans `public_html` (y compris `.htaccess`).
4. Dans Google Search Console, ajouter jlnmission.org et soumettre `https://jlnmission.org/sitemap.xml`.

### Page de maintenance (`site/maintenance.html`)

La page tient dans un seul fichier (police, logo et animation inclus). Elle renvoie vers `site/qui-sommes-nous.html` et `site/nous-ecrire.html`, qui restent consultables pendant la maintenance.

`nous-ecrire.html` est la page Contact. Elle contient trois formulaires (rendez-vous, prière, question). Le visiteur envoie lui-même le message depuis WhatsApp ; le site ne stocke rien. Pour changer le numéro ou passer à l'e-mail, modifier `WHATSAPP` ou `EMAIL` au début du script de la page.

#### Modifier le style (Tailwind CSS)

Les trois pages utilisent [Tailwind CSS](https://tailwindcss.com) 4. Le CSS est compilé puis rangé dans la balise `<style>` de chaque page : il n'y a rien de plus à téléverser.

- `styles/commun.css` : couleurs, police, en-tête et pied de page communs aux trois pages.
- `styles/maintenance.css`, `styles/qui-sommes-nous.css`, `styles/nous-ecrire.css` : le style propre à chaque page.
- Dans le HTML, les classes Tailwind sont disponibles, y compris avec les couleurs JLN (`bg-petrole`, `text-doux`, `px-marge`).

Après chaque modification du style ou des classes, avec Node.js 20 ou plus récent :

```bash
npm install     # la première fois seulement
npm run build
```

Ne pas modifier le bloc `<style>` des trois pages à la main : il est remplacé à chaque compilation.

#### Mettre la page en ligne

1. Téléverser `maintenance.html`, `qui-sommes-nous.html`, `nous-ecrire.html` et `.htaccess` dans `public_html`.
2. Dans `.htaccess`, retirer le `#` devant les six lignes du bloc « Mode maintenance » : toutes les autres adresses du site affichent alors la page de maintenance, avec le code 503.
3. Pour rouvrir le site, remettre les `#`.

### Contenu à compléter avec la mission

Les éléments manquants sont signalés sur les pages par un encadré jaune « à compléter ».

- Adresses, responsables et horaires des cultes des trois églises
- Responsables de chaque structure
- Parcours du Pasteur Lévi Kongolo Kazadi et sa photo
- Lien de la chaîne YouTube ADNJ TV, vidéo récente et playlists par thème
- Titres des livres et brochures du pasteur
- Numéros Mobile Money officiels (M-Pesa, Orange Money, Airtel Money, MTN) et noms des comptes
- Adresse e-mail officielle et adresse du siège
- Dates et lieux des prochains événements
- Confirmer le numéro +243 999 964 995 et les pages Facebook `pasteurlevi` et `terresacree.jln`
- Valider le résumé « Ce que nous croyons »
