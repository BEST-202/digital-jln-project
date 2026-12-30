// Assemble les pages dans site/ à partir de src/. Lancer : npm run build
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = dirname(fileURLToPath(import.meta.url));
const site = join(src, '..', 'site');
const lire = f => readFileSync(join(src, f), 'utf8');
const lignes = f => lire(f).split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split('|').map(c => c.trim()));
const html = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/ ([?!:;])/g, '&nbsp;$1');
const jour = d => d ? new Date(d + 'T12:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ').replace(/ /g, '\u00a0') : '';

// Filtres de la page Vidéos, dans l'ordre d'affichage
const programmes = {
  decouvertes: 'Culte des Découvertes', impact: 'Culte d’Impact', matondo: 'Matondo', alliance: 'Alliance',
  nuits: 'Nuits et veillées', trone: 'Trône Blanc', proclamation: '3 heures de Proclamation', seminaires: 'Séminaires',
  retraites: 'Retraites', vernissages: 'Livres', entretiens: 'Entretiens et coulisses', autres: 'Autres programmes',
};
const galeries = {
  atmo: 'ATMO', alliance: 'Alliance', matondo: 'Matondo', cultes: 'Cultes', trone: 'Trône Blanc',
  nuits: 'Nuits et veillées', speciaux: 'Cultes spéciaux', vernissages: 'Livres et dédicaces',
};

const videos = lignes('donnees/videos.txt').map(([id, filtres, programme, theme, orateur, date]) => {
  if (!existsSync(join(src, 'public/assets/img/videos', id + '.webp'))) throw new Error(`Miniature manquante : ${id}`);
  for (const f of filtres.split(' ')) if (!programmes[f]) throw new Error(`Filtre inconnu : ${f}`);
  return { id, filtres, programme, theme, orateur, date, titre: theme || programme };
});
const video = id => videos.find(v => v.id === id) ?? (() => { throw new Error(`Vidéo inconnue : ${id}`); })();
const adresse = id => `https://www.youtube.com/watch?v=${id}`;
const sous = v => [v.theme && v.programme, v.orateur, jour(v.date)].filter(Boolean).map(html);

const carte = (v, tag = 'li') => `<${tag} data-f="${v.filtres}"><a href="${adresse(v.id)}"><span class="vue"><img src="assets/img/videos/${v.id}.webp" alt="" width="640" height="360" loading="lazy"></span><b>${html(v.titre)}</b><small>${sous(v).join('<br>')}</small></a></${tag}>`;

// L'écran d'ouverture : une image tirée du programme, et la vidéo qu'elle lance
const ecrans = [
  ['alliance', 'Alliance', 'sPeXRI8jzO4', '42% 20%'],
  ['decouvertes', 'Culte des Découvertes', videos.find(v => v.filtres.includes('decouvertes')).id, '52% 20%'],
  ['matondo', 'Matondo', 'KuVbDx7Hx6o', '52% 20%'],
  ['impact', 'Culte d’Impact', 'tAPUMmgbYeQ', '55% 20%'],
  ['atmo', 'ATMO', 'WrQA1t_hx1I', '50% 40%'],
  ['trone', 'Trône Blanc', 'uQox3OYe53g', '48% 20%'],
  ['entretiens', 'Entretiens', 'zl4R8dJcXu4', '45% 20%'],
];
// Le site mère et les autres centres (src/donnees/centres.txt)
const centres = lignes('donnees/centres.txt');
const mere = centres.find(c => c[0] === 'mission')[3];
// L'adresse de ce site, et son dossier sur le serveur : /media/
const ici = centres.find(c => c[0] === 'media')[3];
const dossier = new URL(ici).pathname;
const blocs = {
  mere,
  ici,
  centres: centres.filter(c => !['mission', 'media'].includes(c[0])).map(([, nom, role, url]) => `<li><a href="${url}"><b>${nom}</b><small>${role}</small></a></li>`).join('\n      '),
  ecrans: ecrans.map(([f, , , cadre], i) => `<img src="assets/img/ecrans/${f}.webp" alt="" style="object-position:${cadre}"${i ? ' loading="lazy" hidden' : ' fetchpriority="high"'}>`).join('\n    '),
  fiches: ecrans.map(([, , id], i) => {
    const v = video(id);
    return `<a class="fiche" href="${adresse(id)}" data-titre="${html(v.titre)}"${i ? ' hidden' : ''}><svg aria-hidden="true"><use href="#i-lire"/></svg><span><b>${html(v.titre)}</b><small>${sous(v).join(' · ')}</small></span></a>`;
  }).join('\n    '),
  chaines: ecrans.map(([, nom], i) => `<li><button type="button" aria-pressed="${!i}">${nom}</button></li>`).join(''),
  dernieres: videos.slice(0, 10).map(v => carte(v)).join('\n    '),
  populaires: ['ePA0NMi_m7Y', 'tQ-WdjLZKBM', 'BTgH_nc-0bg', 'TRpLlp_Aw1w', 'a8LDDkEWVnA'].map(id => carte(video(id))).join('\n    '),
  brefs: lignes('donnees/brefs.txt').map(([id, titre]) => `<li><a href="https://www.youtube.com/shorts/${id}"><span class="vue"><img src="assets/img/brefs/${id}.webp" alt="" width="540" height="960" loading="lazy"></span><b>${html(titre)}</b></a></li>`).join('\n    '),
  videos: videos.map(v => carte(v)).join('\n  '),
  filtres: Object.entries(programmes).map(([f, nom]) => `<button type="button" value="${f}" aria-pressed="false">${nom}</button>`).join(''),
  galeries: Object.entries(galeries).map(([g, nom]) => `<section class="galerie" id="${g}">
  <h2>${nom}</h2>
  <ul>${lignes('donnees/photos.txt').filter(p => p[1] === g).map(([f, , legende, l, h]) => `<li style="--r:${(l / h).toFixed(3)}"><a href="assets/img/photos/${f}.webp"><img src="assets/img/photos/${f}.webp" alt="${html(legende)}" width="${l}" height="${h}" loading="lazy"></a></li>`).join('')}</ul>
</section>`).join('\n'),
  sommaire: Object.entries(galeries).map(([g, nom]) => `<a href="#${g}">${nom}</a>`).join(''),
};

rmSync(site, { recursive: true, force: true });
mkdirSync(site, { recursive: true });
cpSync(join(src, 'public'), site, { recursive: true });
writeFileSync(join(site, '.htaccess'), lire('public/.htaccess').replaceAll('{{dossier}}', dossier));
const gabarit = lire('gabarit.html');
for (const f of readdirSync(join(src, 'pages'))) {
  const [, tete, corps] = lire(`pages/${f}`).match(/^<!--\n([\s\S]*?)-->\n([\s\S]*)$/);
  const infos = Object.fromEntries(tete.trim().split('\n').map(l => l.split(/: (.*)/s)));
  const nom = f.replace('.html', '');
  // La page 404 s'affiche à n'importe quelle adresse : ses liens partent du dossier du site.
  const base = nom === '404' ? dossier : '';
  const url = ici + (nom === 'index' ? '' : nom);
  const reference = nom === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">`;
  const valeurs = { ...infos, base, accueil: base || './', reference, icones: lire('icones.svg').trim(), page: corps.trim(), ...blocs };
  const remplir = t => t.replace(/{{([\w-]+)}}/g, (tout, c) => {
    if (c.startsWith('ici-')) return c === `ici-${nom}` ? ' aria-current="page"' : '';
    if (!(c in valeurs)) throw new Error(`${f} : ${tout} inconnu`);
    return valeurs[c];
  });
  writeFileSync(join(site, f), remplir(remplir(gabarit)));
}
console.log(`${videos.length} vidéos, site assemblé.`);
