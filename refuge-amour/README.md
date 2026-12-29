# Site Refuge d’Amour

Site statique en français du centre d’aide de JLN, distinct de `jlnmission.org`. Seul le dossier `site/` est mis en ligne.

| Page | Fichier |
|---|---|
| Accueil (présentation, trois actions, verset, deux portes) | `index.html` |
| Aider (cinq façons de participer) | `aider.html` |
| Nous écrire (message préparé pour WhatsApp) | `contact.html` |
| Page introuvable | `404.html` |

Les pages sont fabriquées par `construire.py` : c’est lui qu’on modifie, puis `npm run pages`. Ne pas modifier `site/*.html` à la main.

Chaque page renvoie au site mère `jlnmission.org`, en haut et en bas, et aux sept autres centres en bas. Toutes ces adresses sont au début de `construire.py`.

## Parti pris

- La maison (le refuge) sert de cadre aux photos, aux deux portes et au choix du formulaire.
- Les photos ne montrent que des mains. Il n’existe pas encore de photo des actions du centre : montrer le visage de fidèles laisserait croire qu’ils sont aidés par lui.
- Le bordeaux vient de la veste de la première photo ; le pétrole et l’ocre viennent du logo.
- Le logo est celui d’Aide-moi au nom de Refuge d’Amour (même œuvre, confirmé par BEST le 29 décembre 2026). Tous ses formats sont dans les fichiers du projet, `logos/refuge-amour/`. Ne pas ajouter de slogan, de chiffre ni d’activité que le centre n’a pas annoncés.
- Si l’appareil demande moins d’animations, ou sans JavaScript, les pages restent complètes et immobiles.

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), à la racine du domaine ou du sous-domaine. Sans `.htaccess`, seul l’accueil s’ouvre, car les adresses n’ont pas « .html ».

Adresse prévue : `refugeamour.jlnmission.org`. Les liens vers les autres centres mènent à des adresses prévues, qui ne marcheront qu’une fois ces sites en ligne ; seule `aa.jlnmission.org` (Alliance Academy) existe déjà, selon BEST.

## Modifier

- **Textes, menu, adresses des centres** : `construire.py`, puis `npm run pages`.
- **Numéro** : dans `construire.py` et `site/assets/js/contact.js`.
- **Styles** : Tailwind CSS 4, dans `styles/site.css`, puis `npm install` et `npm run styles`.

## Sources

- Textes : page Refuge d’Amour de `missionjln.org`, et sa page JLN Partenaire (vers laquelle mène « Soutenir Refuge d’Amour ») pour les cinq façons d’aider, abrégées.
- « Nous intervenons auprès » : document de vision, partie 5.2, centre social Aide-moi.
- Verset : Ésaïe 58.7, Louis Segond 1910. Le document de vision cite Ésaïe 58.6-12 pour les œuvres sociales.
- Consigne sur l’argent : page Soutenir de `jlnmission.org`.
- Ajoutés pour ce site, à valider : les choix « Pour qui ? », le conseil de ne pas envoyer la photo ni les papiers d’un enfant, et la phrase sur le danger immédiat.
- Photos recadrées sur les mains : Matondo 2026 à Paris (`mains-jointes`, `mains-livre`), clôture du sommet Alliance 2026 (`mains-don`), Opération Jéricho, teintée en bordeaux (`main-tendue`), culte à Terre Sacrée (`main-levee`).

L’image d’ouverture de la page sur `missionjln.org` est générée (son fichier s’appelle `generated_image`) et montre un concert : elle n’est pas reprise.

## À compléter avec l’équipe

- Numéro propre au centre : celui de JLN Mission est utilisé en attendant
- Photos des actions (avec l’accord des personnes, et des tuteurs pour les enfants)
- Adresse du site confirmée, puis `canonical`, `og:url` et `og:image`
