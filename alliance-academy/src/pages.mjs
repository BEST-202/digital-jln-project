// Assemble les pages de site/ : en-tête et pied communs, contenu propre à chaque page.
import { writeFileSync } from 'node:fs';
import { PLATEFORME, INSCRIPTION, CONNEXION, TELEPHONE, WHATSAPP, FORMATIONS, MATIERES, EQUIPE } from './donnees.mjs';

const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const QUESTION = wa('Bonjour, j’ai une question sur Alliance Academy.');
const fleche = '<svg class="fleche" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const livre = (f, attr = '') => `<img src="assets/img/livres/${f}.webp" alt="" width="388" height="620" ${attr}>`;
const ECU = 'M.5 0C.44 .075 .28 .118 .025 .122Q0 .123 0 .138V.66C.03 .8 .25 .93 .5 1C.75 .93 .97 .8 1 .66V.138Q1 .123 .975 .122C.72 .118 .56 .075 .5 0Z';
// Les pages du livre dessinées dans le logo, en blanc.
const PAGES = '<svg class="pages" viewBox="480 340 970 740" aria-hidden="true"><path d="M835 350C870 400 910 430 960 450C1040 485 1075 530 1075 600C1070 640 1060 670 1048 705L1088 720L946 1035L955 940C935 870 890 800 810 775C740 755 705 725 700 665Z"/><path d="M746 398L778 438L674 690C675 730 700 760 740 780C820 800 890 830 925 890C940 930 948 975 946 1010C925 930 880 865 800 840C700 832 620 820 590 747Z"/><path d="M676 476L688 488L562 778C590 830 650 855 720 855C830 860 900 900 946 1035C905 940 840 895 740 897C650 905 560 900 488 860Z"/><path d="M1087 356L1440 1057L1438 1066H1340C1290 1065 1245 1035 1222 985L1088 718L1046 706L1075 600C1078 545 1062 510 1025 474Z"/></svg>';

const MENU = [['formations', 'Formations'], ['cours', 'Cours'], ['ecole', 'L’école']];

function page(nom, { titre, description, classe = '', corps }) {
  const ici = n => (n === nom ? ' aria-current="page"' : '');
  const base = nom === '404' ? '\n<base href="/">' : '';
  writeFileSync(new URL(`../site/${nom}.html`, import.meta.url), `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">${base}
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#e28200">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Alliance Academy">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<link rel="icon" href="assets/img/icone.png">
<link rel="apple-touch-icon" href="assets/img/icone.png">
<link rel="preload" href="assets/polices/alegreya.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/polices/alegreya-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body class="${classe}">
<svg class="defs" width="0" height="0" aria-hidden="true"><clipPath id="ecu" clipPathUnits="objectBoundingBox"><path d="${ECU}"/></clipPath></svg>
<a class="passer" href="${nom === 'index' ? '' : nom}#contenu">Aller au contenu</a>
<header class="haut">
  <a class="marque" href="./"${ici('index')}><img src="assets/img/logo.webp" alt="" width="480" height="503"><span>Alliance Academy</span></a>
  <button type="button" class="ouvrir" popovertarget="menu" aria-label="Menu"><i></i><i></i></button>
  <nav id="menu" popover aria-label="Pages du site">
    <button type="button" class="fermer" popovertarget="menu" popovertargetaction="hide">Fermer</button>
${MENU.map(([h, t], i) => `    <a style="--i:${i}" href="${h}"${ici(h)}>${t}</a>`).join('\n')}
    <a style="--i:3" href="${CONNEXION}">Se connecter</a>
    <a style="--i:4" class="bouton" href="inscription"${ici('inscription')}>S’inscrire</a>
  </nav>
</header>
<main id="contenu">
${corps.trim()}
</main>
<footer class="pied">
  <div class="colonnes">
    <div><img src="assets/img/logo.webp" alt="Alliance Academy" width="480" height="503" loading="lazy"><p>Centre biblique de la <a href="https://jlnmission.org/">Mission Jésus Lumière des Nations</a></p></div>
    <nav aria-label="Formations"><h2>Formations</h2>${FORMATIONS.map(f => `<a href="formations#${f.id}">${f.nom}</a>`).join('')}</nav>
    <nav aria-label="Étudier"><h2>Étudier</h2><a href="cours">Cours</a><a href="ecole">L’école</a><a href="inscription">S’inscrire</a><a href="${CONNEXION}">Se connecter</a></nav>
    <nav aria-label="Nous joindre"><h2>Nous joindre</h2><a href="tel:${TELEPHONE[0]}">${TELEPHONE[1].replaceAll(' ', '&nbsp;')}</a><a href="${QUESTION}">WhatsApp</a><a href="inscription#adresse">Adresse</a></nav>
  </div>
</footer>
<script src="assets/js/site.js"></script>
</body>
</html>
`);
}

const portrait = ([nom, role, photo, l, h, fond]) => `<li><div class="ecu${photo ? '' : ' vide'}${fond ? ` debut" style="--fond:${fond}` : ''}">${photo ? `<img src="assets/img/${photo}.webp" alt="" width="${l}" height="${h}" loading="lazy">` : PAGES}</div><h3>${nom}</h3><p>${role}</p></li>`;

const verset = `<section class="bloc marine verset">
  <blockquote class="allumer">Efforce-toi de te présenter devant Dieu comme un homme éprouvé, un ouvrier qui n’a point à rougir, qui dispense droitement la parole de la vérité.</blockquote>
  <p>2 Timothée 2.15</p>
</section>`;

page('index', {
  titre: 'Alliance Academy, école biblique en ligne',
  description: 'Alliance Academy est l’école biblique en ligne de la Mission Jésus Lumière des Nations : formation chrétienne, ministérielle et administrative, éthique et personnalité.',
  classe: 'accueil',
  corps: `
<section class="ouverture">
  <div class="mots">
    <h1><span>L’école en ligne</span> <span>qui me fait grandir</span></h1>
    <p>L’école biblique en ligne de la Mission Jésus Lumière des Nations.</p>
    <div class="boutons"><a class="bouton" href="inscription">S’inscrire</a><a class="bouton trait" href="cours">Voir les cours</a></div>
  </div>
  <div class="blason"><i></i><i></i><div class="ecu"><img src="assets/img/classe.webp" alt="Une participante pose une question au micro, un cahier ouvert sur les genoux" width="1170" height="696" fetchpriority="high"></div></div>
</section>
<section class="bloc choisir">
  <h2>Que <span class="uni">voulez-vous</span> étudier&nbsp;?</h2>
  <div class="choix" role="tablist" aria-label="Formations">
${FORMATIONS.map((f, i) => `    <a role="tab" id="onglet-${f.id}" aria-controls="volet-${f.id}" aria-selected="${!i}" href="formations#${f.id}">${f.nom}</a>`).join('\n')}
  </div>
  <div class="volets">
${FORMATIONS.map((f, i) => `    <div role="tabpanel" id="volet-${f.id}" aria-labelledby="onglet-${f.id}"${i ? ' hidden' : ''}>
      <div class="eventail">${f.eventail.map((l, n) => livre(l, `style="--n:${n}"${i ? ' loading="lazy"' : ''}`)).join('')}</div>
      <div class="suite"><p>${f.texte}</p><a class="lien" href="formations#${f.id}">${f.manuels.length > 1 ? `Voir les ${f.manuels.length} manuels` : 'Voir le manuel'}${fleche}</a></div>
    </div>`).join('\n')}
  </div>
</section>
<section class="bloc orange">
  <div class="rang"><h2>Commencer un cours</h2><a class="lien" href="cours">Tous les cours${fleche}</a></div>
  <div class="deux">
    <a class="carte" href="cours#enseignements"><img src="assets/img/ecoute.webp" alt="" width="960" height="640" loading="lazy" style="object-position:40% 40%"><div><p>Débutant, gratuit</p><h3>Enseignements bibliques</h3></div></a>
    <a class="carte" href="cours#intercession"><img src="assets/img/priere.webp" alt="" width="1300" height="866" loading="lazy" style="object-position:55% 30%"><div><p>Avancé, 8 chapitres</p><h3>La prière d’intercession</h3></div></a>
  </div>
</section>
<section class="bloc">
  <div class="rang"><h2>Ceux qui enseignent</h2><a class="lien" href="ecole">Découvrir l’école${fleche}</a></div>
  <ul class="equipe">${EQUIPE.map(portrait).join('')}</ul>
</section>
${verset}`,
});

page('formations', {
  titre: 'Formations | Alliance Academy',
  description: 'Les quatre formations d’Alliance Academy et leurs manuels : chrétienne, ministérielle, administrative, éthique et personnalité.',
  corps: `
<section class="tete">
  <h1>Bâtir le croyant, préparer le serviteur</h1>
  <nav class="sauts" aria-label="Formations">${FORMATIONS.map(f => `<a href="formations#${f.id}">${f.nom}</a>`).join('')}</nav>
</section>
${FORMATIONS.map(f => `<section class="bloc formation${f.manuels.length === 1 ? ' seule' : ''}" id="${f.id}">
  <div class="intro"><h2>${f.nom}</h2><p>${f.texte}</p></div>
  <ul class="livres"${f.manuels.length === 7 ? ' style="--c:7"' : ''}>
${f.manuels.map(([l, t, d]) => `    <li><a href="${wa(`Bonjour, je voudrais commander le manuel « ${t} ».`)}">${livre(l, 'loading="lazy"')}<h3>${t}</h3><p>${d}</p><span>Commander<b class="sr-only"> ${t} sur WhatsApp</b></span></a></li>`).join('\n')}
  </ul>
</section>`).join('\n')}
<section class="bloc orange fin"><h2>Étudier en ligne</h2><div class="boutons"><a class="bouton" href="cours">Voir les cours</a><a class="bouton trait" href="${QUESTION}">Poser une question</a></div></section>`,
});

const lecons = l => `<ol>${l.map(x => `<li>${x}</li>`).join('')}</ol>`;
page('cours', {
  titre: 'Cours | Alliance Academy',
  description: 'Les cours en ligne d’Alliance Academy : Enseignements bibliques, La prière d’intercession et les matières du Bachelor en théologie.',
  corps: `
<section class="tete">
  <h1>Les cours en ligne</h1>
  <nav class="sauts" aria-label="Cours"><a href="cours#enseignements">Enseignements bibliques</a><a href="cours#intercession">La prière d’intercession</a><a href="cours#bachelor">Bachelor en théologie</a></nav>
</section>
<section class="bloc un-cours" id="enseignements">
  <div class="cadre"><img src="assets/img/ecoute.webp" alt="Un homme prend des notes pendant un enseignement" width="960" height="640" loading="lazy"></div>
  <div>
    <h2>Enseignements bibliques</h2>
    <p class="infos">Débutant. Gratuit. 24 leçons et un quiz.</p>
    <details><summary>Classe d’édification</summary>${lecons(['Les 7 questions pour évaluer son salut', 'L’introduction au salut', 'L’auteur du salut', 'La foi qui conduit au salut', 'L’assurance du salut', 'Maintenant que je suis sauvé', 'Comment conserver son salut', 'Le baptême d’eau et sa puissance', 'Le baptême du Saint-Esprit', 'Comment recevoir le baptême du Saint-Esprit'])}</details>
    <details><summary>Classe d’affranchissement</summary>${lecons(['La confession', 'La repentance', 'Les 7 étapes à suivre dans la repentance', 'Le pardon', 'Le renoncement', 'Généralités sur la délivrance', 'Pourquoi avons-nous besoin de délivrance', 'Totale délivrance', 'La délivrance des démons', 'La délivrance du péché', 'La délivrance de la chair', 'La délivrance du monde', 'La délivrance de la nature humaine', 'Le Saint-Esprit, nouvel occupant'])}</details>
    <a class="bouton" href="${PLATEFORME}/home/course/enseignements-bibliques/3">Commencer ce cours</a>
  </div>
</section>
<section class="bloc un-cours inverse" id="intercession">
  <div class="cadre"><img src="assets/img/priere.webp" alt="Un homme prie, les yeux fermés, au milieu de l’assemblée" width="1300" height="866" loading="lazy"></div>
  <div>
    <h2>La prière d’intercession</h2>
    <p class="infos">Avancé. 20&nbsp;$. 8 chapitres et un examen final.</p>
    <details><summary>Les chapitres</summary>${lecons(['Introduction à la prière', 'La prière d’intercession', 'Les ressources spirituelles pour l’intercession', 'Comment intercéder', 'Les entraves à une intercession efficace', 'Utiliser la prière modèle pour intercéder', 'Intercéder pour le réveil', 'Commencer et persévérer'])}</details>
    <details><summary>Avant de commencer</summary><ul><li>Être né de nouveau ou désirer approfondir sa relation avec Dieu</li><li>Disposer d’une Bible pour l’étude personnelle</li><li>Avoir le désir de grandir dans la vie de prière</li><li>Être prêt à mettre en pratique les enseignements reçus</li></ul></details>
    <a class="bouton" href="${PLATEFORME}/home/course/la-priere-d-intercession/5">Commencer ce cours</a>
  </div>
</section>
<section class="bloc marine" id="bachelor">
  <div class="bachelor">
    <div><h2>Bachelor en théologie</h2><p>La prière d’intercession est le premier cours du programme. Les autres matières&nbsp;:</p><a class="bouton clair" href="${wa('Bonjour, je voudrais des informations sur le Bachelor en théologie d’Alliance Academy.')}">Demander les dates</a></div>
    <div class="matieres">${MATIERES.map(([t, o]) => (o ? `<details><summary>${t}</summary><ul>${o.map(x => `<li>${x}</li>`).join('')}</ul></details>` : `<p>${t}</p>`)).join('')}</div>
  </div>
</section>`,
});

page('ecole', {
  titre: 'L’école | Alliance Academy',
  description: 'Le centre biblique de la Mission Jésus Lumière des Nations : sa mission, ses niveaux et ses formateurs.',
  corps: `
<section class="tete photo"><img src="assets/img/enseignement.webp" alt="Des participants suivent un enseignement, cahier en main" width="960" height="640" fetchpriority="high"><h1>Former les hommes, équiper les serviteurs de Dieu</h1></section>
<section class="bloc mission">
  <p class="allumer">Une mission qui enseigne, affermit et multiplie les ouvriers instruits dans la saine doctrine.</p>
</section>
<section class="bloc orange">
  <h2>Trois niveaux</h2>
  <ol class="niveaux"><li>Découverte</li><li>Approfondissement</li><li>Appel au ministère</li></ol>
</section>
<section class="bloc fondateur">
  <div class="cadre"><img src="assets/img/fondateur-parole.webp" alt="L’Apôtre Levi Kongolo parle au micro" width="1080" height="720" loading="lazy"></div>
  <div><h2>Le fondateur</h2><p>L’Apôtre Levi Kongolo Kazadi coordonne la Mission Jésus Lumière des Nations. Enseignant biblique, pasteur et auteur, il accompagne les croyants dans une compréhension plus profonde de la Parole de Dieu.</p><a class="lien" href="https://jlnmission.org/">Découvrir la mission${fleche}</a></div>
</section>
<section class="bloc">
  <h2>L’équipe</h2>
  <ul class="equipe">${EQUIPE.map(portrait).join('')}</ul>
</section>
<section class="bloc marine">
  <h2>Charisma Preacher</h2>
  <p class="sous">La découverte des nouveaux ministres, à l’Église Terre Sacrée.</p>
  <div class="album">
    <img src="assets/img/charisma-1.webp" alt="Tous les participants sur la scène" width="1170" height="876" loading="lazy">
    <img src="assets/img/charisma-2.webp" alt="Trois participants montrent leur certificat" width="1170" height="924" loading="lazy">
    <img src="assets/img/charisma-3.webp" alt="Un participant reçoit son prix" width="1170" height="1011" loading="lazy">
  </div>
</section>
<section class="bloc orange fin"><h2>Rejoindre l’école</h2><div class="boutons"><a class="bouton" href="inscription">S’inscrire</a></div></section>`,
});

page('inscription', {
  titre: 'S’inscrire | Alliance Academy',
  description: 'Créer un compte sur la plateforme d’Alliance Academy, poser une question sur WhatsApp ou appeler.',
  corps: `
<section class="tete"><h1>S’inscrire</h1><p>Aucun diplôme n’est demandé.</p></section>
<section class="bloc inscrire">
  <div class="voies">
    <a href="${INSCRIPTION}"><span><b>Créer mon compte</b>Sur la plateforme des cours</span>${fleche}</a>
    <a href="${CONNEXION}"><span><b>J’ai déjà un compte</b>Reprendre mes cours</span>${fleche}</a>
    <a href="${QUESTION}"><span><b>Poser une question</b>Sur WhatsApp</span>${fleche}</a>
    <a href="tel:${TELEPHONE[0]}"><span><b>Appeler</b>${TELEPHONE[1].replaceAll(' ', '&nbsp;')}</span>${fleche}</a>
  </div>
  <div>
    <h2>Avant de s’inscrire</h2>
    <details><summary>À qui s’adresse l’école&nbsp;?</summary><p>Aux croyants, responsables, serviteurs de Dieu et futurs ministres qui désirent grandir dans la connaissance de la Parole.</p></details>
    <details><summary>Puis-je étudier depuis mon téléphone&nbsp;?</summary><p>Oui, depuis un téléphone, une tablette ou un ordinateur.</p></details>
    <details><summary>Les cours sont-ils gratuits&nbsp;?</summary><p>Le cours Enseignements bibliques est gratuit. Pour les autres, le prix est indiqué sur la page du cours.</p></details>
    <h2 id="adresse">Adresse</h2>
    <p>Avenue Colonel Mpia, Binza Ozone<br>Ngaliema, Kinshasa</p>
  </div>
</section>`,
});

page('404', {
  titre: 'Page introuvable | Alliance Academy',
  description: 'Cette page n’existe pas.',
  corps: `
<section class="tete"><h1>Cette page n’existe pas</h1><div class="boutons"><a class="bouton" href="./">Retour à l’accueil</a><a class="bouton trait" href="cours">Voir les cours</a></div></section>`,
});
