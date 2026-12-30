// Fabrique les pages de site/ à partir de donnees/livres.json.
// Un livre de plus : une ligne dans livres.json, ses deux couvertures dans site/assets/img/livres/, puis npm run build.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';

const lire = f => JSON.parse(readFileSync(new URL(f, import.meta.url)));
const livres = lire('donnees/livres.json');
const logo = lire('donnees/logo.json');
const { ici: ADRESSE, mere, centres } = lire('donnees/reseau.json'); // adresses de ce site, de JLN Mission et des autres centres
const DOSSIER = new URL(ADRESSE).pathname; // « /kenawe/ »
const plan = [];
// Les pages sont servies sans « .html » (voir .htaccess) : livres.html s'affiche à l'adresse livres.
const sansHtml = h => h.replace(/(^|\/)index\.html/, '$1').replace(/\.html/, '');
const parId = Object.fromEntries(livres.map(l => [l.id, l]));
const NUMERO = '243999964995', NUMERO_LU = '+243 999 964 995';

const rayons = [
  { id: 'spirituel', nom: 'Spirituel', phrase: 'Connaître Dieu et vivre sa Parole.', vitrine: ['saint-esprit-mon-intime', 'les-10-commandements-du-mariage', 'atmosphere-de-sa-presence'] },
  { id: 'home-library', nom: 'Alliance Home Library', phrase: 'Faire entrer la prière dans chaque maison.', vitrine: [] },
  { id: 'nation', nom: 'Nation', phrase: 'Des prières consacrées à la nation.', vitrine: ['1000-prieres-pour-la-rdc', 'recueil-de-prieres-pour-la-nation', 'prieres-pour-l-integrite-territoriale'] },
  { id: 'administration', nom: 'Administration', phrase: 'Organiser l’Église, transmettre une vision.', vitrine: ['l-administration-dans-l-eglise', 'la-coordination-service', 'la-coordination-operation-et-event'] },
  { id: 'formation', nom: 'Formation', phrase: 'Former le chrétien, équiper le serviteur.', vitrine: ['fondement-du-disciple', 'classe-de-la-delivrance', 'ecole-biblique-des-femmes-sacrees'] },
];
const themes = { mariage: 'Mariage et vie conjugale', delivrance: 'Délivrance et combat spirituel', etudes: 'Études, carrière et finances', famille: 'Famille et parentalité' };
const eventail = ['saint-esprit-mon-intime', 'les-10-commandements-du-mariage', '1000-prieres-pour-la-rdc', '40-semaines-pour-mon-bebe', 'liberer-ma-famille-de-l-occultisme', 'atmosphere-de-sa-presence', 'la-reine-50'];
// Questions reprises mot pour mot au dos des livres.
const questions = [
  ['Es-tu fatigué(e) de tourner en rond ?', 'contre-les-blocages'],
  ['As-tu déjà essayé de pardonner sans y arriver ?', 'je-veux-pardonner'],
  ['Et si ton mariage pouvait encore être sauvé ?', 'je-m-oppose-au-divorce'],
  ['Et si tu bâtissais ta relation non pas sur l’amour romantique, mais sur la volonté de Dieu ?', 'la-gestion-de-la-periode-des-fiancailles'],
  ['Es-tu prêt à remporter la victoire spirituelle ?', 'les-batailles-professionnelles'],
];

const e = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Espaces insécables devant la ponctuation française
const f = t => e(t).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const wa = t => `https://wa.me/${NUMERO}?text=${encodeURIComponent(t)}`;
const commande = l => wa(`Bonjour, je voudrais commander le livre « ${l.titre} ».`);
const fleche = '<svg class="fleche" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const pages = ['540 219 767 195 553 467 326 482', '761 254 811 259 591 537 374 511 567 499', '793 332 834 349 612 629 387 542 603 571', '806 435 835 457 635 709 590 706 441 597 620 668'];
const symbole = `<g class="feuilles">${pages.map((p, i) => `<polygon style="--i:${i}" points="${p}"/>`).join('')}</g><path d="${logo.K}"/>`;
const marque = `<svg class="logo" viewBox="200 190 1900 570" role="img" aria-label="Kenawe Édition">${symbole}<g transform="translate(506 -1237) scale(2)"><path d="${logo.mot}"/></g></svg>`;

const jln = `<svg class="jln" viewBox="66 62 380 320" aria-hidden="true"><path d="M94 62H163V132H94ZM66 274H143C143 295 149 312 163 312V382H155C105 382 66 345 66 290ZM177.500 62H247.500V290C247.500 335 222 370 177.500 380ZM262 312H360.500V382H213C240 364 256 340 262 312ZM262 98L375.500 198V62H445.500V382H375.500V292L262 191Z"/></svg>`;

const img = (l, o = {}) => `<img src="${o.r || ''}assets/img/livres/${l.id}${o.petit ? '-320' : ''}.webp" ${o.petit ? 'width="320" height="480"' : 'width="640" height="960"'} alt="${o.alt ?? ''}"${o.vite ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
const lien = (l, r = '') => `${r}livre/${l.id}.html`;
const photo = (n, alt, o = {}) => `<img src="${o.r || ''}assets/img/photos/${n}.webp" alt="${e(alt)}" width="${o.w || 1080}" height="${o.h || 720}"${o.vite ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

function page({ fichier, titre, description, corps, r = '', classe = '', couleur = '#3b3b3a', ici = '', image = 'assets/img/partage.jpg' }) {
  const nav = [['livres.html', 'Les livres'], ['livres.html#home-library', 'Alliance Home Library'], ['maison.html', 'La maison']];
  const adresse = ADRESSE + sansHtml(fichier);
  if (ici !== '404') plan.push(adresse);
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(titre)}</title>
<meta name="description" content="${e(description)}">
<meta name="theme-color" content="${couleur}">
${ici === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${adresse}">
<meta property="og:url" content="${adresse}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kenawe Éditions">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${e(titre)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:image" content="${ADRESSE}${image}">
<link rel="icon" href="${r}assets/img/icone.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${r}assets/img/icone.png">
<link rel="preload" href="${r}assets/polices/alegreya.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/site.css">
</head>
<body class="${classe}" style="--c:${couleur}" data-racine="${r}">
<a class="passer" href="#contenu">Aller au contenu</a>
<header class="haut">
  <a class="mere" href="${mere.url}">${jln}Un centre de ${mere.nom}</a>
  <a class="marque" href="${r}index.html"${ici === 'index' ? ' aria-current="page"' : ''}>${marque}</a>
  <a class="panier" href="${r}commander.html"${ici === 'commander' ? ' aria-current="page"' : ''}>Commander<span class="nombre" hidden></span></a>
  <button type="button" class="ouvrir" popovertarget="menu" aria-label="Menu"><i></i><i></i></button>
  <nav id="menu" popover aria-label="Pages du site">
    <button type="button" class="fermer" popovertarget="menu" popovertargetaction="hide">Fermer</button>
    ${nav.map(([h, t]) => `<a href="${r}${h}"${h === `${ici}.html` ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ')}
    <a class="deux" href="${r}commander.html">Commander</a>
  </nav>
</header>
<main id="contenu">
${corps}
</main>
<footer class="pied">
  <div>
    <a class="marque" href="${r}index.html">${marque}</a>
    <p>Centre rédactionnel et éditorial de la mission Jésus Lumière des Nations.</p>
  </div>
  <nav aria-label="Rayons">${rayons.map(y => `<a href="${r}livres.html#${y.id}">${y.nom}</a>`).join('')}</nav>
  <nav aria-label="Contact"><a href="${wa('Bonjour Kenawe Éditions, ')}">WhatsApp ${NUMERO_LU.replace(/ /g, '\u00a0')}</a><a href="${r}commander.html">Commander</a><a href="${r}maison.html">La maison</a></nav>
  <div class="reseau">
    <a class="vers-mere" href="${mere.url}">${jln}<span>Un centre de ${mere.nom}<small>${new URL(mere.url).host.replace('www.', '')}</small></span></a>
    <nav aria-labelledby="centres"><h2 id="centres">Nos autres centres</h2><ul>${centres.map(c => `<li><a href="${c.url}">${c.nom}</a></li>`).join('')}</ul></nav>
  </div>
</footer>
<script src="${r}assets/js/site.js" defer></script>
</body>
</html>
`;
  writeFileSync(new URL(`site/${fichier}`, import.meta.url), html.replace(/href="(?!https?:)([^"]*\.html[^"]*)"/g, (_, h) => `href="${sansHtml(h) || './'}"`));
}

/* ---------- Accueil ---------- */
const vedettes = eventail.map(i => parId[i]);
const library = livres.filter(l => l.rayon === 'home-library');
const mur = [library.slice(0, 10), library.slice(10)];
page({
  fichier: 'index.html', ici: 'index', classe: 'colore', couleur: vedettes[0].couleur,
  titre: 'Kenawe Éditions, les livres de la mission Jésus Lumière des Nations',
  description: 'Kenawe Éditions rédige, édite et diffuse les ouvrages de la mission Jésus Lumière des Nations et ceux d’autres auteurs. 65 livres à découvrir et à commander.',
  corps: `<section class="ouverture">
  <div class="mots">
    <h1><span>Écrire pour transmettre.</span> <span>Publier pour pérenniser.</span></h1>
    <p>Kenawe Éditions rédige, édite et diffuse les ouvrages de la mission Jésus Lumière des Nations et ceux d’autres auteurs.</p>
    <a class="bouton" href="livres.html">Voir les ${livres.length} livres${fleche}</a>
  </div>
  <div class="eventail" role="group" aria-label="Quelques livres">
    ${vedettes.map((l, i) => `<a class="livre" style="--i:${i}" data-c="${l.couleur}" href="${lien(l)}"${i ? ' tabindex="-1"' : ''} aria-label="${e(l.titre)}">${img(l, { vite: i < 3 })}</a>`).join('\n    ')}
  </div>
  <div class="tourner">
    <button type="button" class="rond" data-pas="-1" aria-label="Livre précédent"><svg class="fleche" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
    <button type="button" class="rond" data-pas="1" aria-label="Livre suivant">${fleche}</button>
    <a class="legende" href="${lien(vedettes[0])}">${f(vedettes[0].titre)}</a>
    <button type="button" class="pause">Arrêter le défilé</button>
  </div>
</section>

<section class="bloc">
  <h2>Choisir un rayon</h2>
  <div class="rayons">
    ${rayons.filter(y => y.vitrine.length).map(y => { const n = livres.filter(l => l.rayon === y.id).length; return `<a class="rayon" href="livres.html#${y.id}" style="--c:${parId[y.vitrine[0]].couleur}">
      <div><h3>${y.nom}</h3><p>${y.phrase}</p><span class="compte">${n} livres${fleche}</span></div>
      <div class="trio" aria-hidden="true">${y.vitrine.map((i, k) => `<span class="livre" style="--i:${k}">${img(parId[i], { petit: true })}</span>`).join('')}</div>
    </a>`; }).join('\n    ')}
  </div>
</section>

<section class="library">
  <div class="tete-library"><h2>Alliance Home Library</h2>
  <div><p>Faire entrer la prière dans chaque maison. Vingt ouvrages, quatre thèmes, pour accompagner les personnes et les familles dans les différentes circonstances de la vie.</p>
  <a class="bouton clair" href="livres.html#home-library">Voir les vingt livres${fleche}</a></div></div>
  <div class="mur">${mur.map(g => `
    <div>${g.map(l => `<a class="livre" href="${lien(l)}" aria-label="${e(l.titre)}">${img(l, { petit: true })}</a>`).join('')}</div>`).join('')}
  </div>
</section>

<section class="bloc questions">
  <h2>Lu au dos de nos livres</h2>
  <ul>
    ${questions.map(([q, i], k) => `<li><a href="${lien(parId[i])}"${k ? '' : ' class="vu"'} style="--c:${parId[i].couleur}"><span class="q">${f(q)}</span><span class="t">${f(parId[i].titre)}</span><span class="livre">${img(parId[i])}</span></a></li>`).join('\n    ')}
  </ul>
</section>

<section class="dedicaces">
  <a href="maison.html" class="grande">${photo('dedicace-file', 'L’Apôtre Levi Kongolo, assis à une table de dédicace, reçoit une file de lecteurs')}</a>
  <div class="bloc"><h2>Vernissages et dédicaces</h2><p>La sortie officielle d’Alliance Home Library, en photos.</p><a class="bouton encre" href="maison.html">Voir les photos${fleche}</a></div>
</section>`,
});

/* ---------- Catalogue ---------- */
const carte = (l, r = '') => `<li><a href="${lien(l, r)}"><span class="livre">${img(l, { petit: true, r })}</span><span class="nom">${f(l.titre)}</span></a></li>`;
page({
  fichier: 'livres.html', ici: 'livres', classe: 'clair',
  titre: 'Les livres · Kenawe Éditions',
  description: `Les ${livres.length} livres de Kenawe Éditions : vie spirituelle, Alliance Home Library, nation, administration de l’Église et formation.`,
  corps: `<div class="entree">
  <h1>Les livres</h1>
  <label class="recherche" hidden><span>Rechercher un titre</span><input id="recherche" type="search" autocomplete="off"></label>
</div>
<nav class="guide" aria-label="Rayons">${rayons.map(y => `<a href="#${y.id}">${y.nom}</a>`).join('')}</nav>
${rayons.map(y => {
    const dedans = livres.filter(l => l.rayon === y.id);
    const grille = ls => `<ul class="grille">\n${ls.map(l => carte(l)).join('\n')}\n</ul>`;
    return `<section class="etage" id="${y.id}">
<div class="titre-etage"><h2>${y.nom}</h2><p>${y.phrase}</p></div>
${y.id === 'home-library' ? Object.entries(themes).map(([t, n]) => `<div class="theme"><h3>${n}</h3>\n${grille(dedans.filter(l => l.theme === t))}</div>`).join('\n') : grille(dedans)}
</section>`;
  }).join('\n')}
<p class="vide" role="status" hidden>Aucun titre ne correspond. <a href="${wa('Bonjour Kenawe Éditions, je cherche un livre : ')}">Demandez-nous sur WhatsApp</a></p>`,
});

/* ---------- Une page par livre ---------- */
rmSync(new URL('site/livre/', import.meta.url), { recursive: true, force: true });
mkdirSync(new URL('site/livre/', import.meta.url));
for (const l of livres) {
  const r = '../', rayon = rayons.find(y => y.id === l.rayon);
  const memes = livres.filter(x => x.rayon === l.rayon && (!l.theme || x.theme === l.theme));
  const k = memes.indexOf(l), voisins = [...memes.slice(k + 1), ...memes.slice(0, k)].slice(0, 5);
  const achats = [
    l.boutique && `<a href="${l.boutique}">Eglise Shop${l.formats ? `<small>${l.formats}</small>` : ''}</a>`,
    l.amazon && `<a href="https://www.amazon.fr/dp/${l.amazon}">Amazon</a>`,
  ].filter(Boolean);
  const suite = [
    l.dos && `<blockquote class="dos">${l.dos.map(p => `<p>${f(p)}</p>`).join('')}<footer>Au dos du livre</footer></blockquote>`,
    l.texte && `<blockquote class="dos">${l.texte.map(p => `<p>${f(p)}</p>`).join('')}<footer>${l.id === 'matondo' ? 'Pasteur Levi Kongolo' : 'L’auteur'}</footer></blockquote>`,
    (l.table || l.extraits) && `<div class="plus">${l.extraits ? `<h2>Lire un extrait</h2><ul class="extraits">${l.extraits.map(([t, h]) => `<li><a href="${h}">${f(t)}${fleche}</a></li>`).join('')}</ul>` : ''}${l.table ? `<details${l.table.length < 5 ? ' open' : ''}><summary>Table des matières</summary><ol>${l.table.map(t => `<li>${f(t)}</li>`).join('')}</ol></details>` : ''}</div>`,
  ].filter(Boolean);
  page({
    fichier: `livre/${l.id}.html`, r, classe: 'colore', couleur: l.couleur, ici: 'livre', image: `assets/img/livres/${l.id}.webp`,
    titre: `${l.titre} · Kenawe Éditions`, description: l.description || l.sousTitre,
    corps: `<article class="fiche" style="--c:${l.couleur}">
  <div class="scene"><div class="volume">${img(l, { r, vite: true, alt: `Couverture du livre ${e(l.titre)}` })}</div></div>
  <div class="dit">
    <a class="retour" href="${r}livres.html#${l.rayon}">${rayon.nom}</a>
    <h1${l.titre.length > 38 ? ' class="long"' : ''}>${f(l.titre)}</h1>
    ${l.sousTitre ? `<p class="sous">${f(l.sousTitre)}</p>` : ''}
    <p class="auteur">${f(l.auteur)}</p>
    ${l.description ? `<p>${f(l.description)}</p>` : ''}
    <div class="boutons"><button type="button" class="bouton ajouter" data-id="${l.id}" data-titre="${e(l.titre)}" hidden>Ajouter à ma commande</button><a class="bouton verre" href="${commande(l)}">Commander sur WhatsApp</a></div>
    ${achats.length ? `<p class="achats"><span>Aussi en vente sur</span>${achats.join('')}</p>` : ''}
    ${l.remplace ? `<p class="note">L’auteur l’a remplacé par une édition plus riche : <a href="${l.remplace[1]}">${f(l.remplace[0])}</a>.</p>` : ''}
    ${l.suiviMedical ? '<p class="note">La prière accompagne le suivi médical, elle ne le remplace pas.</p>' : ''}
  </div>
</article>
${suite.length ? `<section class="bloc suite${suite.length === 1 ? ' seule' : ''}">${suite.join('\n')}</section>` : ''}
<section class="bloc voisins"><h2>${l.theme ? themes[l.theme] : 'Dans le même rayon'}</h2><ul class="grille">
${voisins.map(x => carte(x, r)).join('\n')}
</ul></section>`,
  });
}

/* ---------- La maison ---------- */
page({
  fichier: 'maison.html', ici: 'maison', classe: 'surphoto',
  titre: 'La maison · Kenawe Éditions',
  description: 'Kenawe Éditions est le centre rédactionnel et éditorial de JLN. Vocation, patrimoine et photos des dédicaces.',
  corps: `<section class="tete">${photo('signature', 'Une main signe un exemplaire du livre Les batailles professionnelles', { vite: true })}<h1>La maison</h1></section>
<section class="bloc vocation"><p class="grand">Kenawe Éditions est le centre rédactionnel et éditorial de JLN. Elle a pour vocation de rédiger, éditer et diffuser les ouvrages de la mission et ceux d’autres auteurs.</p></section>
<section class="bloc patrimoine"><h2>Un patrimoine intellectuel au service des générations</h2><div><p>Les ouvrages de l’Apôtre Levi Kongolo réunissent des travaux spirituels, théologiques, administratifs et pédagogiques, consacrés au Saint-Esprit, à la guérison, à la famille, à la nation, à l’administration de l’Église et à la formation des serviteurs de Dieu.</p><p>L’Apôtre Levi Kongolo assure la coordination de la maison d’édition.</p><a class="bouton encre" href="livres.html">Voir les livres${fleche}</a></div></section>
<section class="bloc galerie"><h2>La sortie officielle d’Alliance Home Library</h2><div class="photos">
${photo('sortie-officielle', 'L’Apôtre Levi Kongolo parle sur scène devant l’affiche d’Alliance Home Library', { w: 600, h: 900 })}
${photo('dedicace-livres', 'Un lecteur présente deux livres à la table de dédicace')}
${photo('dedicace-lecteurs', 'Des lectrices échangent pendant la dédicace')}
${photo('dedicace-table', 'Des lecteurs repartent avec leurs sacs, près des coffrets posés sur la table')}
${photo('dedicace-regards', 'L’Apôtre Levi Kongolo signe un livre devant ses lecteurs')}
</div></section>`,
});

/* ---------- Commander ---------- */
page({
  fichier: 'commander.html', ici: 'commander', classe: 'clair',
  titre: 'Commander · Kenawe Éditions',
  description: 'Commander les livres de Kenawe Éditions sur WhatsApp.',
  corps: `<div class="entree"><h1>Commander</h1></div>
<section class="etage commande">
  <div class="liste" hidden><ul></ul><button type="button" class="vider">Vider la liste</button></div>
  <p class="rien">Ouvrez un livre et touchez « Ajouter à ma commande ». Vous pouvez en réunir plusieurs, puis tout envoyer en un seul message.</p>
  <div class="envoi"><a class="bouton encre envoyer" href="${wa('Bonjour Kenawe Éditions, je voudrais commander : ')}">Envoyer sur WhatsApp${fleche}</a><a class="bouton contour" href="livres.html">Choisir des livres</a>
  <p>La commande arrive au <a href="tel:+${NUMERO}">${NUMERO_LU.replace(/ /g, '\u00a0')}</a>. Le prix et la livraison se conviennent dans la conversation.</p></div>
</section>
<section class="etage ailleurs"><div class="titre-etage"><h2>Acheter en ligne</h2></div><ul>
${livres.filter(l => l.boutique || l.amazon).map(l => `<li><a class="titre" href="${lien(l)}">${f(l.titre)}</a><span>${l.boutique ? `<a href="${l.boutique}">Eglise Shop${l.formats ? `, ${l.formats}` : ''}</a>` : ''}${l.amazon ? `<a href="https://www.amazon.fr/dp/${l.amazon}">Amazon</a>` : ''}</span></li>`).join('\n')}
</ul></section>`,
});

page({
  fichier: '404.html', ici: '404', classe: 'clair', r: DOSSIER, titre: 'Page introuvable · Kenawe Éditions', description: 'Cette page n’existe pas.',
  corps: `<div class="entree"><h1>Page introuvable</h1><p>Cette page n’existe pas ou a changé d’adresse. <a href="${DOSSIER}livres.html">Voir les livres</a></p></div>`,
});
writeFileSync(new URL('site/assets/img/icone.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="170 130 700 700"><rect x="170" y="130" width="700" height="700" rx="110" fill="#fff"/><g fill="#bbbcb4">${pages.map(p => `<polygon points="${p}"/>`).join('')}</g><path fill="#3b3b3a" d="${logo.K}"/></svg>`);
writeFileSync(new URL('site/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${plan.map(a => `<url><loc>${a}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(new URL('site/.htaccess', import.meta.url), `# Fabriqué par construire.mjs pour le dossier ${DOSSIER} de jlnmission.org.
# Ce fichier remplace, dans ce dossier, les règles du .htaccess du site mère.
ErrorDocument 404 ${DOSSIER}404.html
Options -Indexes
RewriteEngine On
RewriteBase ${DOSSIER}

# Forcer HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# livres.html mène à livres, index.html à l'accueil. 404.html garde son nom.
RewriteCond %{THE_REQUEST} \\s/+[^\\s?]*index\\.html[\\s?]
RewriteRule ^index\\.html$ ${DOSSIER} [L,R=301]
RewriteCond %{THE_REQUEST} \\s/+[^\\s?]+\\.html[\\s?]
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule ^(?!404\\.)(.+)\\.html$ ${DOSSIER}$1 [L,R=301]

# Une barre en trop : livres/ mène à livres. Le dossier livre/ seul mène au catalogue.
RewriteRule ^livre/?$ ${DOSSIER}livres [L,R=301]
RewriteCond %{DOCUMENT_ROOT}${DOSSIER}$1.html -f
RewriteRule ^(.+)/$ ${DOSSIER}$1 [L,R=301]

# livres affiche le fichier livres.html. À garder en dernier.
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^([^.]+)$ $1.html [L]
`);
console.log(`${livres.length + 5} pages`);
