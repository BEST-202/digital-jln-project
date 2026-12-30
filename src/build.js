// Construit le dossier site/ à partir de src/ : npm run build
//   src/pages/    le contenu de chaque page, avec ses réglages en tête
//   src/donnees/  les vidéos, les photos et les publications, une par ligne
//   src/gabarit/  l'en-tête, le pied de page et les icônes, écrits une seule fois
//   src/styles/   le style (Tailwind CSS)
//   src/public/   les fichiers copiés tels quels : photos, police, scripts, .htaccess
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { galeries } from './galeries.js';
import { CENTRES, ADRESSE, FICHE, MENU, VERSETS } from './site.js';

const src = dirname(fileURLToPath(import.meta.url));
const site = join(src, '..', 'site');
const lire = (...chemin) => readFileSync(join(...chemin), 'utf8');
const gabarit = nom => lire(src, 'gabarit', nom).trimEnd();
const remplir = (texte, valeurs) => texte.replace(/\{\{(\w+)\}\}/g, (_, cle) => {
  if (!(cle in valeurs)) throw new Error(`Repère inconnu : {{${cle}}}`);
  return valeurs[cle];
});

const remplirGaleries = galeries(src);

// ---- Pages : réglages en tête, puis contenu.
const pages = readdirSync(join(src, 'pages')).filter(f => f.endsWith('.html')).map(fichier => {
  const texte = lire(src, 'pages', fichier);
  const tete = texte.match(/^<!--\n([\s\S]*?)-->\n/);
  if (!tete) throw new Error(`${fichier} : réglages absents en tête de page`);
  const reglages = Object.fromEntries(tete[1].trim().split('\n').map(l => {
    const i = l.indexOf(':');
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  }));
  return { fichier, ...reglages, contenu: remplirGaleries(texte.slice(tete[0].length).trimEnd()) };
});

rmSync(site, { recursive: true, force: true });
cpSync(join(src, 'public'), site, { recursive: true });
mkdirSync(join(site, 'assets', 'css'), { recursive: true });

// ---- Style : une feuille Tailwind par famille de pages.
const paquet = createRequire(import.meta.url).resolve('@tailwindcss/cli/package.json');
const cli = join(dirname(paquet), JSON.parse(readFileSync(paquet, 'utf8')).bin.tailwindcss);
const tmp = mkdtempSync(join(tmpdir(), 'jln-'));
try {
  for (const style of new Set(pages.map(p => p.style))) {
    const vues = [...pages.filter(p => p.style === style).map(p => join(src, 'pages', p.fichier)), join(src, 'gabarit')];
    const entree = join(src, 'styles', `.${style}.tmp.css`);
    try {
      writeFileSync(entree, `@import "./${style}.css";\n${vues.map(v => `@source ${JSON.stringify(v)};\n`).join('')}`);
      const sortie = join(tmp, `${style}.css`);
      execFileSync(process.execPath, [cli, '-i', entree, '-o', sortie, '--minify'], { stdio: ['ignore', 'ignore', 'pipe'] });
      writeFileSync(join(site, 'assets', 'css', `${style}.css`), readFileSync(sortie));
    } finally {
      rmSync(entree, { force: true });
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

// ---- Assemblage.
// Dans src/, les liens gardent « .html ». Le site en ligne s'en passe, grâce à public/.htaccess.
const sansHtml = fichier => (fichier === 'index.html' ? '' : fichier.replace(/\.html$/, ''));
const TYPES = { '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const integrer = chemin => `data:${TYPES[extname(chemin)]};base64,${readFileSync(join(site, chemin)).toString('base64')}`;
// Le ?v= change avec le fichier : après une mise à jour, le navigateur ne garde pas l'ancien.
const version = chemin => `${chemin}?v=${createHash('sha256').update(readFileSync(join(site, chemin))).digest('hex').slice(0, 8)}`;
const symboles = Object.fromEntries([...gabarit('icones.svg').matchAll(/<symbol id="([^"]+)"[\s\S]*?<\/symbol>/g)].map(m => [m[1], m[0]]));
const DEGRADE = gabarit('instagram.svg');

for (const page of pages) {
  const autonome = page.autonome === 'oui'; // tout dans un fichier : la page s'affiche même si le reste est fermé
  const menu = autonome ? MENU.filter(m => m.maintenance) : MENU;
  const ici = autonome ? 'index.html' : page.fichier;
  const courant = m => (m.fichier === ici ? ' aria-current="page"' : '');
  const [verset, reference] = VERSETS[page.verset];

  const lien = m => `<a${m.bouton ? ' class="appel"' : m.accueil ? ' class="accueil"' : ''} href="${m.fichier}"${courant(m)}><svg aria-hidden="true"><use href="#i-${m.icone}"/></svg>${m.nom}</a>`;
  // Un groupe d'une seule page (mode maintenance) reste un lien simple.
  const groupes = [];
  for (const m of menu) {
    const dernier = groupes.at(-1);
    if (m.groupe && dernier?.[0].groupe === m.groupe) dernier.push(m);
    else groupes.push([m]);
  }
  const entete = remplir(gabarit('entete.html'), {
    menu: groupes.map((g, i) => (g.length === 1 ? `    ${lien(g[0])}` : `    <div class="groupe${g.some(courant) ? ' ici' : ''}">
      <button type="button" aria-expanded="false" aria-controls="groupe-${i}">${g[0].groupe}<i aria-hidden="true"></i></button>
      <div class="volets" id="groupe-${i}">
${g.map(m => `        ${lien(m)}`).join('\n')}
      </div>
    </div>`)).join('\n'),
  });
  // Pied de page : une colonne par groupe. L'accueil et le contact y ont déjà leurs liens.
  const plan = m => `<a href="${m.fichier}">${m.nom}</a>`;
  const mission = menu.filter(m => m.groupe === 'La mission').map(plan);
  const reste = menu.filter(m => !m.accueil && !m.bouton && m.groupe !== 'La mission').map(plan);
  const colonnes = [mission, reste].filter(c => c.length);
  const pied = remplir(gabarit('pied.html'), {
    verset: `<blockquote>«&nbsp;${verset}&nbsp;»<cite>${reference}</cite></blockquote>`,
    plan: colonnes.map(c => `      <ul>\n${c.map(l => `        <li>${l}</li>\n`).join('')}      </ul>`).join('\n'),
    centres: autonome ? '' : `<nav class="sites" aria-label="Les sites de nos centres">\n      <p>Les sites de nos centres</p>\n      <ul>${CENTRES.filter(c => c.site).map(c => `<li><a href="${c.site}">${c.nom}</a></li>`).join('')}</ul>\n    </nav>`,
  });

  const corps = `${entete}\n${page.contenu}\n${pied}`;
  const icones = [...new Set([...corps.matchAll(/href="#(i-[\w-]+)"/g)].map(m => m[1]))].map(id => {
    if (!symboles[id]) throw new Error(`${page.fichier} : icône ${id} absente de gabarit/icones.svg`);
    return symboles[id];
  });

  const cachee = autonome || page.fichier === '404.html';
  const adresse = `${ADRESSE}/${sansHtml(page.fichier)}`;
  const css = `assets/css/${page.style}.css`;
  const scripts = ['site', ...(page.scripts?.split(' ') ?? [])].map(s => `assets/js/${s}.js`);

  let html = remplir(gabarit('page.html'), {
    titre: page.titre,
    description: page.description,
    reference: cachee ? '<meta name="robots" content="noindex">' : [
      `<link rel="canonical" href="${adresse}">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="JLN Mission">',
      '<meta property="og:locale" content="fr_FR">',
      `<meta property="og:title" content="${page.titre}">`,
      `<meta property="og:description" content="${page.description}">`,
      `<meta property="og:url" content="${adresse}">`,
      `<meta property="og:image" content="${ADRESSE}/assets/img/partage.jpg">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="Logo de la Mission Jésus Lumière des Nations">',
      '<meta name="twitter:card" content="summary_large_image">',
      ...(page.fichier === 'index.html' ? [`<script type="application/ld+json">${JSON.stringify(FICHE)}</script>`] : []),
    ].join('\n'),
    style: autonome
      ? `<style>${lire(site, css).trim().replace(/url\(["']?\.\.\/(polices\/[\w.-]+)["']?\)/g, (_, f) => `url(${integrer(`assets/${f}`)})`)}</style>`
      : `<link rel="preload" href="assets/polices/roboto.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="${version(css)}">`,
    corps: page.corps ? ` ${page.corps}` : '',
    icones: `<svg hidden>\n${icones.join('\n')}\n</svg>\n${DEGRADE}`,
    entete,
    contenu: page.contenu,
    pied,
    scripts: scripts.map(s => (autonome ? `<script>\n${lire(site, s).trim()}\n</script>` : `<script src="${version(s)}"></script>`)).join('\n'),
  });

  if (autonome) html = html.replace(/(src|href)="(assets\/[\w./-]+)"/g, (_, attribut, chemin) => `${attribut}="${integrer(chemin)}"`);
  // Affichées à n'importe quelle adresse, ces pages ont besoin de liens qui partent de la racine.
  if (cachee) html = html.replace(/(src|href)="(?!https?:|tel:|data:|#|\/)([^"]+)"/g, (_, a, lien) => `${a}="/${lien === 'index.html' ? '' : lien}"`);
  writeFileSync(join(site, page.fichier), html);
}

// ---- Plan du site pour Google.
writeFileSync(join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${MENU.map(m => `  <url><loc>${ADRESSE}/${sansHtml(m.fichier)}</loc></url>`).join('\n')}
</urlset>
`);

// ---- Contrôle : aucun lien interne ne doit mener nulle part.
const casses = [];
for (const { fichier } of pages) {
  const html = lire(site, fichier).replace(/<style>[\s\S]*?<\/style>/, '');
  for (const [, lien] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|tel:|data:)/.test(lien)) continue;
    // Les sites des centres sont des dossiers ajoutés à la mise en ligne (outils/assembler.py).
    if (CENTRES.some(c => c.site === lien)) continue;
    const [chemin, ancre] = lien.split('?')[0].split('#');
    const cible = chemin.replace(/^\//, '') || (chemin === '/' ? 'index.html' : fichier);
    if (!existsSync(join(site, cible))) casses.push(`${fichier} → ${lien}`);
    else if (ancre && !lire(site, cible).includes(`id="${ancre}"`)) casses.push(`${fichier} → ${lien} (ancre absente)`);
  }
}
if (casses.length) throw new Error(`Liens cassés :\n${casses.join('\n')}`);

// ---- Adresses sans « .html », une fois les liens contrôlés.
for (const { fichier } of pages) {
  const chemin = join(site, fichier);
  writeFileSync(chemin, readFileSync(chemin, 'utf8').replace(/(\shref=")(\/?)([\w-]+\.html)(?=["#])/g,
    (_, debut, racine, page) => debut + (racine + sansHtml(page) || './')));
}
console.log(`${pages.length} pages construites dans site/, tous les liens internes fonctionnent.`);
