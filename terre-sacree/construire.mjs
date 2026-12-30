// Assemble les pages : src/gabarit.html autour de chaque fichier de src/pages/.
// {{logo}} et {{s}} insèrent les tracés, {{fleche}} une flèche, {{wa:message}} un lien WhatsApp déjà rédigé.
// {{mere}} et {{centres}} viennent de src/sites.json, seul endroit où changer les adresses.
// Les liens s'écrivent « cultes.html » dans src/ ; le site publié les montre sans « .html » (voir src/htaccess).
import { readFileSync as lire, writeFileSync as ecrire, readdirSync } from 'node:fs';
const ici = new URL('.', import.meta.url).pathname;
const NUMERO = '243999964995';
const sites = JSON.parse(lire(ici + 'src/sites.json', 'utf8'));
const centres = Object.entries(sites.centres).map(([nom, url]) => `<a href="${url}">${nom}</a>`).join('');
const dossier = new URL(sites.ici).pathname;
ecrire(ici + 'site/.htaccess', lire(ici + 'src/htaccess', 'utf8').replaceAll('{{dossier}}', dossier));
const gabarit = lire(ici + 'src/gabarit.html', 'utf8');
const logo = lire(ici + 'src/logo.svg', 'utf8'), s = lire(ici + 'src/s.svg', 'utf8');
for (const f of readdirSync(ici + 'src/pages')) {
  const [, tete, corps] = lire(ici + 'src/pages/' + f, 'utf8').match(/^<!--\n([\s\S]*?)-->\n([\s\S]*)$/);
  const infos = Object.fromEntries(tete.trim().split('\n').map(l => l.split(/: (.*)/s).slice(0, 2)));
  const adresse = sites.ici + (f === 'index.html' ? '' : f.slice(0, -5));
  let page = gabarit
    .replace('{{corps}}', () => corps.trim())
    .replaceAll('{{titre}}', infos.titre).replaceAll('{{description}}', infos.description)
    .replaceAll('{{adresse}}', adresse).replaceAll('{{ici}}', sites.ici)
    .replaceAll('{{mere}}', sites.mere).replaceAll('{{centres}}', centres)
    .replaceAll('{{logo}}', () => logo).replaceAll('{{s}}', () => s)
    .replaceAll('{{fleche}}', '<svg class="fleche" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>')
    .replace(/\{\{wa:(.*?)\}\}/g, (_, m) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(m)}`)
    .replaceAll(`<a href="${f}"`, `<a aria-current="page" href="${f}"`)
    .replaceAll('href="index.html"', 'href="./"').replace(/href="([\w-]+)\.html(#[\w-]+)?"/g, 'href="$1$2"');
  // La page 404 s'affiche à n'importe quelle profondeur : ses chemins partent de la racine.
  if (f === '404.html') page = page
    .replace(/<meta property="og:url".*\n/, '').replace(/<link rel="canonical".*/, '<meta name="robots" content="noindex">')
    .replace(/(href|src)="(?!#|\w+:)(?:\.\/)?/g, `$1="${dossier}`);
  if (/\{\{/.test(page)) throw new Error('Balise inconnue dans ' + f);
  ecrire(ici + 'site/' + f, page);
}
