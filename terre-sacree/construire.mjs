// Assemble les pages : src/gabarit.html autour de chaque fichier de src/pages/.
// {{logo}} et {{s}} insèrent les tracés, {{fleche}} une flèche, {{wa:message}} un lien WhatsApp déjà rédigé.
// {{mere}} et {{centres}} viennent de src/sites.json, seul endroit où changer l'adresse du site mère et des autres centres.
import { readFileSync as lire, writeFileSync as ecrire, readdirSync } from 'node:fs';
const ici = new URL('.', import.meta.url).pathname;
const NUMERO = '243999964995';
const sites = JSON.parse(lire(ici + 'src/sites.json', 'utf8'));
const centres = Object.entries(sites.centres).map(([nom, url]) => `<a href="${url}">${nom}</a>`).join('');
const gabarit = lire(ici + 'src/gabarit.html', 'utf8');
const logo = lire(ici + 'src/logo.svg', 'utf8'), s = lire(ici + 'src/s.svg', 'utf8');
for (const f of readdirSync(ici + 'src/pages')) {
  const [, tete, corps] = lire(ici + 'src/pages/' + f, 'utf8').match(/^<!--\n([\s\S]*?)-->\n([\s\S]*)$/);
  const infos = Object.fromEntries(tete.trim().split('\n').map(l => l.split(/: (.*)/s).slice(0, 2)));
  const page = gabarit
    .replace('{{corps}}', () => corps.trim())
    .replaceAll('{{titre}}', infos.titre).replaceAll('{{description}}', infos.description)
    .replaceAll('{{mere}}', sites.mere).replaceAll('{{centres}}', centres)
    .replaceAll('{{logo}}', () => logo).replaceAll('{{s}}', () => s)
    .replaceAll('{{fleche}}', '<svg class="fleche" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>')
    .replace(/\{\{wa:(.*?)\}\}/g, (_, m) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(m)}`)
    .replaceAll(`<a href="${f}"`, `<a aria-current="page" href="${f}"`);
  if (/\{\{/.test(page)) throw new Error('Balise inconnue dans ' + f);
  ecrire(ici + 'site/' + f, page);
}
