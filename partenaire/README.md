# Site JLN Partenaire

Site statique en français de JLN Partenaire, le centre de partenariat de la Mission Jésus Lumière des Nations. Son adresse sera `https://www.jlnmission.org/partenaire/`. Seul le dossier `site/` est mis en ligne.

| Page | Fichier |
|---|---|
| Accueil (les cinq façons de participer) | `index.html` |
| La mission | `mission.html` |
| Donner (compte bancaire) | `donner.html` |
| Devenir partenaire (formulaire WhatsApp) | `devenir-partenaire.html` |
| Page introuvable | `404.html` |

L'en-tête et le pied de page sont répétés dans chaque fichier : un changement de menu se fait dans les cinq.

## Parti pris

- **Cinq bandes** : l'accueil réunit cinq photos, une par type de partenaire. Une bande s'ouvre au survol, au toucher ou au clavier et mène au formulaire, case déjà cochée. Les photos des autres sections se forment elles aussi de cinq lames qui se rejoignent.
- **Couleurs** : le prune du costume de l'Apôtre Levi Kongolo et l'orange des étiquettes JLN de l'Alliance et de Matondo.
- **Logo** : JLN Partenaire n'a pas de logo propre. Le site montre celui de JLN suivi du mot « Partenaire ».
- Ne pas ajouter de slogan, de projet, de chiffre ou de moyen de paiement que JLN n'a pas publié.
- Si l'appareil demande moins d'animations, tout reste immobile.

## Mettre en ligne

Téléverser le contenu de `site/`, y compris `.htaccess` (fichier caché), dans un dossier `partenaire` à côté des pages de `jlnmission.org`. Sans `.htaccess`, seul l'accueil s'ouvre, car les adresses n'ont pas « .html ».

Le nom du dossier est écrit dans `.htaccess`, `404.html` et les balises `canonical`, `og:url` et `og:image` des pages. Les autres liens sont relatifs. Les règles du `.htaccess` principal, dont le mode maintenance, ne s'appliquent pas dans ce dossier.

## Site mère et autres centres

Chaque page mène à `jlnmission.org` (mention tout en haut et logo du pied de page) et aux sept autres centres. Les adresses sont dans `centres.json` : les corriger là, puis lancer `npm run centres`, qui les écrit dans toutes les pages. Les centres sont des dossiers de `jlnmission.org`, sauf Alliance Academy, qui reste à `aa.jlnmission.org`. Le 30 décembre 2026, ces dossiers ne sont pas encore en ligne.

## Modifier

- **Numéro WhatsApp** (`243999964995`) : `assets/js/formulaire.js`, le lien « Envoyer » de `devenir-partenaire.html`, `donner.html` et le pied de chaque page.
- **Compte bancaire** : `donner.html`. Changer à la fois le numéro affiché et `data-copie`.
- **Styles** : Tailwind CSS 4, dans `styles/site.css`, puis `npm install` et `npm run styles`.

## Sources

- Les cinq types de partenaires, l'accroche et l'invitation : `missionjln.org/partenaire`, mot pour mot.
- « Pour que chacun puisse participer à la mission selon sa grâce » et 2 Corinthiens 8.12 : document « La vision de la communauté JLN », partie 5.2. Le verset est cité dans la version Louis Segond.
- Présentation de la mission, des programmes et des centres : `missionjln.org` et le nouveau `jlnmission.org`.
- Numéro +243 999 964 995 : `jlnmission.org`.
- Compte Equity BCDC : description des vidéos de la chaîne YouTube Canal Mission, par exemple le culte du 27 décembre 2026 (`youtube.com/watch?v=eEBjaiEutSk`) et l'Alliance 2026 (`O7L0R_Bpuvo`). La clé de contrôle du numéro est juste.
- Photos : `missionjln.org`, pages Facebook de Terre Sacrée et de Levi Kongolo, chaîne Canal Mission.

## Moyens de paiement publiés mais non repris

La même description YouTube donne deux autres moyens, laissés de côté en attendant l'avis de l'équipe :

- FlexPaie (`flexpaie.com/terre_sacree`) : page introuvable (erreur 404) le 29 décembre 2026.
- PayPal : le lien porte le nom d'une personne, pas celui de la mission.

## À compléter avec l'équipe

- Confirmation du compte bancaire et du numéro qui reçoit les demandes de partenariat
- Logo du centre, s'il en existe un
