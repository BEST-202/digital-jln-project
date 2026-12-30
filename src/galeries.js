// Transforme les fichiers de src/donnees/ en galeries. Dans une page, on écrit :
//   {{filtres}}              les boutons de choix des prédications
//   {{videos}}               toutes les vidéos ; {{videos nuits 3}} les trois premières de ce filtre
//   {{derniere}}             le bouton de la vidéo la plus récente
//   {{liste ID ID}}          une liste courte, avec les vidéos choisies
//   {{photos matondo}}       les photos de cette galerie
//   {{albums cultes}}        les couvertures des albums, avec le nombre de photos ; voir ALBUMS
//   {{livres nation}}        les livres de ce rayon, dans livres.txt
//   {{publications}}         le choix des pages Facebook et Instagram
//   {{villes}}               les églises à choisir sur le globe (gabarit/villes.html)
//   {{site kenawe}}         l'adresse du site de ce centre ; voir CENTRES dans site.js
//   {{visiter kenawe}}      son lien « Visiter le site »
//   {{equipe}}               les pasteurs, par ville (gabarit/equipe.html)
//   {{place}}                la dernière invitation, avant le pied de page (gabarit/place.html)
import { CENTRES } from './site.js';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const FILTRES = {
  impact: 'Culte d’Impact',
  proclamation: 'Proclamation',
  decouvertes: 'Découvertes',
  trone: 'Trône Blanc',
  alliance: 'Alliance',
  matondo: 'Matondo',
  nuits: 'Nuits de prière',
  seminaires: 'Séminaires',
  retraites: 'Retraites',
  vernissages: 'Vernissages',
  autres: 'Autres',
};

// Les albums de la galerie : ancre, nom, sous-titre, photo de couverture, puis les galeries de photos.txt qu'il réunit.
const ALBUMS = {
  evenements: [
    ['atmo', 'ATMO', 'Les croisades et la proclamation de l’Évangile.', 'galerie/atmo-plaine.jpg'],
    ['alliance', 'Alliance', 'Les rencontres pastorales.', 'alliance-2026-1.jpg'],
    ['matondo', 'Matondo', 'Les temps de reconnaissance.', 'matondo-2026-1.jpg', 'matondo', 'paris'],
    ['academique', 'Parcours académique', 'Cours et cérémonies.', 'galerie/academique-2.jpg'],
    ['vernissages', 'Publications', 'Vernissages et dédicaces.', 'home-library-2.jpg'],
  ],
  cultes: [
    ['decouvertes', 'Culte des Découvertes', 'Le dimanche.', 'galerie/decouvertes-1.jpg'],
    ['impact', 'Culte d’Impact', 'Le mercredi.', 'galerie/impact-1.jpg'],
    ['proclamation', '3 heures de Proclamation', 'Prier et déclarer.', 'galerie/proclamation-4.jpg'],
    ['trone', 'Trône Blanc', 'Culte spécial.', 'galerie/trone-3.jpg'],
    ['nuits', 'Nuits de prière', 'Nuits et veillées.', 'galerie/nuits-6.jpg'],
    ['speciaux', 'Cultes spéciaux', 'Jeunesse, femmes, couples.', 'galerie/speciaux-1.jpg'],
  ],
};

// Les rayons du coffret Alliance Home Library.
const COFFRET = ['mariage', 'delivrance', 'etudes', 'famille'];

const echapper = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const enFrancais = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Largeur et hauteur d'une photo JPEG, lues dans le fichier.
function dimensions(chemin) {
  const o = readFileSync(chemin);
  for (let i = 2; i < o.length;) {
    const marque = o[i + 1];
    if (marque >= 0xc0 && marque <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marque)) return [o.readUInt16BE(i + 7), o.readUInt16BE(i + 5)];
    i += 2 + o.readUInt16BE(i + 2);
  }
  throw new Error(`${chemin} : taille illisible, la photo doit être au format JPEG`);
}

export function galeries(src) {
  const images = join(src, 'public', 'assets', 'img');
  const lignes = (nom, colonnes) => readFileSync(join(src, 'donnees', nom), 'utf8').split('\n')
    .filter(l => l.trim() && !l.startsWith('#'))
    .map(l => {
      const cases = l.split('|').map(c => c.trim());
      if (cases.length !== colonnes) throw new Error(`${nom} : ${colonnes} cases attendues dans « ${l} »`);
      return cases;
    });

  const vues = new Set();
  const videos = lignes('videos.txt', 6).map(([id, filtres, evenement, theme, orateur, date]) => {
    if (!/^[\w-]{11}$/.test(id) || vues.has(id)) throw new Error(`videos.txt : identifiant incorrect ou en double, ${id}`);
    vues.add(id);
    filtres = filtres.split(/\s+/);
    for (const f of filtres) if (!FILTRES[f]) throw new Error(`videos.txt : filtre inconnu, ${f}`);
    if (date && Number.isNaN(Date.parse(date))) throw new Error(`videos.txt : date incorrecte, ${date}`);
    return { id, filtres, evenement, theme, orateur, date, titre: theme || evenement };
  });
  const photos = lignes('photos.txt', 3);
  const livres = lignes('livres.txt', 5);

  // La miniature est lue sur notre site si elle y est, sinon chez YouTube.
  const vignette = id => {
    const locale = `videos/${id}.jpg`;
    const adresse = existsSync(join(images, locale)) ? `assets/img/${locale}` : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    return `<img src="${adresse}" width="480" height="360" loading="lazy" alt="">`;
  };
  const jour = d => enFrancais.format(new Date(d)).replace(/^1 /, '1er ');
  const lien = v => `<a href="https://www.youtube.com/watch?v=${v.id}" data-titre="${echapper([v.titre, v.orateur].filter(Boolean).join(', '))}">`;

  const carte = v => `      <li data-filtres="${v.filtres.join(' ')}">${lien(v)}<span class="vue">${vignette(v.id)}<svg aria-hidden="true"><use href="#i-circle-play"/></svg></span>${
    v.theme && v.evenement ? `<span class="quoi">${echapper(v.evenement)}</span>` : ''}<b>${echapper(v.titre)}</b>${
    v.orateur ? `<span>${echapper(v.orateur)}</span>` : ''}${
    v.date ? `<time datetime="${v.date}">${jour(v.date)}</time>` : ''}</a></li>`;

  const morceau = nom => readFileSync(join(src, 'gabarit', `${nom}.html`), 'utf8').trim();
  const centre = id => CENTRES.find(c => c.id === id) ?? (() => { throw new Error(`Centre inconnu : ${id}`); })();
  const faire = {
    villes: () => morceau('villes'),
    equipe: () => morceau('equipe'),
    site: id => centre(id).site || `centres.html#${id}`,
    visiter: id => (centre(id).site ? `<a class="visiter" href="${centre(id).site}">Visiter le site<span class="sr-only"> ${centre(id).nom}</span></a>` : ''),
    place: () => morceau('place'),
    filtres: () => Object.entries(FILTRES).filter(([f]) => videos.some(v => v.filtres.includes(f)))
      .map(([f, nom]) => `<button type="button" id="${f}" data-filtre="${f}" aria-pressed="false">${nom}</button>`).join(''),
    videos: (filtre, nombre) => {
      const choix = filtre ? videos.filter(v => v.filtres.includes(filtre)).slice(0, nombre) : videos;
      if (!choix.length) throw new Error(`Aucune vidéo pour « ${filtre} »`);
      return `<ul class="videos">\n${choix.map(carte).join('\n')}\n    </ul>`;
    },
    derniere: () => `${lien(videos[0]).replace('<a ', '<a class="plein" ')}<svg class="ic" aria-hidden="true"><use href="#i-circle-play"/></svg>Regarder le dernier message</a>`,
    liste: (...ids) => `<ul class="messages">\n${ids.map(id => {
      const v = videos.find(w => w.id === id);
      if (!v) throw new Error(`Vidéo absente de videos.txt : ${id}`);
      return `      <li>${lien(v)}${vignette(id)}<span><b>${echapper(v.titre)}</b>${echapper([v.orateur, v.theme && v.evenement].filter(Boolean).join(', '))}</span><svg class="ic" aria-hidden="true"><use href="#i-circle-play"/></svg></a></li>`;
    }).join('\n')}\n    </ul>`,
    photos: galerie => `<ul class="galerie">\n${photos.filter(p => p[1] === galerie).map(([fichier, , legende]) => {
      const [l, h] = dimensions(join(images, fichier));
      return `      <li style="--r:${(l / h).toFixed(4)}"><a href="assets/img/${fichier}"><img src="assets/img/${fichier}" width="${l}" height="${h}" loading="lazy" alt="${echapper(legende)}"></a></li>`;
    }).join('\n')}\n    </ul>`,
    albums: famille => `<ul class="albums">\n${ALBUMS[famille].map(([ancre, nom, sujet, couverture, ...reunis]) => {
      const nombre = photos.filter(p => (reunis.length ? reunis : [ancre]).includes(p[1])).length;
      const [l, h] = dimensions(join(images, couverture));
      return `    <li><a href="#${ancre}"><img src="assets/img/${couverture}" width="${l}" height="${h}" loading="lazy" alt=""><b>${nom}</b><span>${sujet}</span><small>${nombre} photos</small></a></li>`;
    }).join('\n')}\n  </ul>`,
    livres: rayon => {
      const choix = livres.filter(l => l[1] === rayon);
      if (!choix.length) throw new Error(`Aucun livre pour « ${rayon} »`);
      const t = COFFRET.includes(rayon) ? 'h4' : 'h3';
      return `<ul class="livres">\n${choix.map(([fichier, , titre, sujet, amazon]) => {
        const nom = echapper(titre).replace(/ ([:;!?])/g, '&nbsp;$1');
        if (fichier && !existsSync(join(images, 'livres', fichier))) throw new Error(`livres.txt : couverture absente, ${fichier}`);
        const message = encodeURIComponent(`Bonjour, je voudrais commander le livre « ${titre} ».`);
        return `    <li>${fichier ? `<img src="assets/img/livres/${fichier}" loading="lazy" alt="">` : `<i class="sans" aria-hidden="true">${nom}</i>`}<div><${t}>${nom}</${t}><p>${echapper(sujet)}</p><a href="https://wa.me/243999964995?text=${message}">Commander<span class="sr-only"> ${nom}</span></a>${
          amazon ? `<a href="https://www.amazon.fr/dp/${amazon}">Amazon<span class="sr-only">, ${nom}</span></a>` : ''}</div></li>`;
      }).join('\n')}\n  </ul>`;
    },
    publications: () => lignes('publications.txt', 2).map(([nom, adresse]) => {
      const reseau = adresse.match(/^https:\/\/www\.(facebook|instagram)\.com\//)?.[1];
      if (!reseau) throw new Error(`publications.txt : lien Facebook ou Instagram attendu, ${adresse}`);
      return `<li><a href="${echapper(adresse)}" data-reseau="${reseau}"><svg class="${reseau}" aria-hidden="true"><use href="#i-${reseau}"/></svg>${echapper(nom)}</a></li>`;
    }).join('\n        '),
  };

  return html => html.replace(/\{\{(\w+)((?: [\w-]+)*)\}\}/g, (_, nom, options) => {
    if (!faire[nom]) throw new Error(`Repère inconnu : {{${nom}}}`);
    return faire[nom](...options.trim().split(' ').filter(Boolean));
  });
}
