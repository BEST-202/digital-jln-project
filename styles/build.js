// Compile Tailwind pour chaque page et range le résultat dans sa balise <style>.
// Chaque fichier de site/ reste ainsi autonome : rien d'autre à téléverser.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PAGES = ['maintenance', 'qui-sommes-nous', 'nous-ecrire'];

const styles = dirname(fileURLToPath(import.meta.url));
const site = join(styles, '..', 'site');
const paquet = createRequire(import.meta.url).resolve('@tailwindcss/cli/package.json');
const cli = join(dirname(paquet), JSON.parse(readFileSync(paquet, 'utf8')).bin.tailwindcss);
const police = `data:font/woff2;base64,${readFileSync(join(styles, 'roboto.woff2')).toString('base64')}`;
const STYLE = /<style>[\s\S]*?<\/style>/;

const tmp = mkdtempSync(join(tmpdir(), 'jln-'));
try {
  for (const page of PAGES) {
    const fichier = join(site, `${page}.html`);
    const html = readFileSync(fichier, 'utf8');
    if (!STYLE.test(html)) throw new Error(`${page}.html : balise <style> introuvable`);

    // Tailwind cherche ses classes dans la page, sans l'ancien CSS ni les images.
    const source = join(tmp, `${page}.html`);
    writeFileSync(source, html.replace(STYLE, '').replace(/base64,[\w+/=]+/g, ''));

    const entree = join(styles, `.${page}.tmp.css`);
    const sortie = join(tmp, `${page}.css`);
    try {
      writeFileSync(entree, `@import "./${page}.css";\n@source ${JSON.stringify(source)};\n`);
      execFileSync(process.execPath, [cli, '-i', entree, '-o', sortie, '--minify'], { stdio: ['ignore', 'ignore', 'pipe'] });
    } finally {
      rmSync(entree, { force: true });
    }

    const css = readFileSync(sortie, 'utf8').trim().replace(/url\(["']?roboto\.woff2["']?\)/, () => `url(${police})`);
    if (!css.includes(police)) throw new Error(`${page} : la police n'a pas été intégrée`);
    writeFileSync(fichier, html.replace(STYLE, () => `<style>\n/* Généré par « npm run build » : modifier styles/, pas ce bloc. */\n${css}\n</style>`));
    console.log(`site/${page}.html : ${Math.round(css.length / 1024)} Ko de CSS`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
