// Adresses de Losambo, du site mère et des autres centres : elles ne se changent qu'ici.
// `npm run centres` les réécrit dans l'en-tête, le haut et le bas de chaque page de site/.
// Si le dossier de Losambo change, corriger aussi site/.htaccess et les liens de site/404.html.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

export const mere = 'https://www.jlnmission.org/';
export const ici = 'https://www.jlnmission.org/losambo/';
export const centres = [
  ['Terre Sacrée', 'https://www.jlnmission.org/terresacree/'],
  ['Allô Grossesse', 'https://www.jlnmission.org/allogrossesse/'],
  ['Refuge d’Amour', 'https://www.jlnmission.org/refugeamour/'],
  ['Kenawe Éditions', 'https://www.jlnmission.org/kenawe/'],
  ['Alliance Academy', 'https://aa.jlnmission.org/'],
  ['JLN Partenaire', 'https://www.jlnmission.org/partenaire/'],
  ['JLN Média', 'https://www.jlnmission.org/media/'],
];

const logo = '<svg viewBox="66 62 379.5 320" aria-hidden="true"><path fill="currentColor" d="M94 62H163V132H94ZM66 274H143C143 295 149 312 163 312V382H155C105 382 66 345 66 290ZM177.500 62H247.500V290C247.500 335 222 370 177.500 380ZM262 312H360.500V382H213C240 364 256 340 262 312ZM262 98L375.500 198V62H445.500V382H375.500V292L262 191Z"/></svg>';

const blocs = {
  mere: `<a class="mere" href="${mere}">Un centre de JLN Mission</a>`,
  centres: `<div class="famille">
    <a class="jln" href="${mere}">${logo}<span>Mission Jésus Lumière des Nations</span></a>
    <nav aria-label="Nos autres centres"><h2>Nos autres centres</h2>
      ${centres.map(([nom, adresse]) => `<a href="${adresse}">${nom}</a>`).join('\n      ')}
    </nav>
  </div>`,
};

const site = new URL('site/', import.meta.url);
for (const page of readdirSync(site).filter(f => f.endsWith('.html'))) {
  let html = readFileSync(new URL(page, site), 'utf8');
  const adresse = ici + (page === 'index.html' ? '' : page.replace('.html', ''));
  const adresses = page === '404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${adresse}">
<meta property="og:url" content="${adresse}">
<meta property="og:image" content="${ici}assets/img/partage.jpg">
<meta name="twitter:card" content="summary_large_image">`;
  for (const [nom, contenu] of Object.entries({ adresses, ...blocs })) {
    const repere = new RegExp(`(<!-- ${nom} -->)[^]*?(<!-- /${nom} -->)`);
    if (!repere.test(html)) throw new Error(`${page} : repère « ${nom} » absent`);
    html = html.replace(repere, (_, debut, fin) => debut + contenu + fin);
  }
  writeFileSync(new URL(page, site), html);
}
