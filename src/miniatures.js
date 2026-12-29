// Copie dans le site les miniatures YouTube qui manquent : npm run miniatures
// Facultatif : sans cette copie, la miniature est lue chez YouTube.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = dirname(fileURLToPath(import.meta.url));
const dossier = join(src, 'public', 'assets', 'img', 'videos');
mkdirSync(dossier, { recursive: true });

const ids = readFileSync(join(src, 'donnees', 'videos.txt'), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split('|')[0].trim());
let copiees = 0;
for (const id of ids) {
  const fichier = join(dossier, `${id}.jpg`);
  if (existsSync(fichier)) continue;
  try {
    execFileSync('curl', ['-sSf', '--retry', '2', '-o', fichier, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`], { stdio: ['ignore', 'ignore', 'pipe'] });
    copiees++;
  } catch {
    rmSync(fichier, { force: true });
    console.log(`Miniature introuvable, la vidéo existe-t-elle encore ? https://www.youtube.com/watch?v=${id}`);
  }
}
console.log(`${copiees} miniatures copiées, ${ids.length} vidéos au total.`);
