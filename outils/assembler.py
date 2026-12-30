"""Réunit le site mère (site/) et les sites des sept centres dans un seul zip, prêt pour public_html.

    npm run build
    python3 outils/assembler.py DOSSIER_DES_ZIPS SORTIE.zip

DOSSIER_DES_ZIPS contient <centre>/<centre>-site.zip, un par centre.
"""
import re, sys, zipfile
from pathlib import Path

CENTRES = {  # dossier sur jlnmission.org : nom du zip
    'terresacree': 'terre-sacree', 'allogrossesse': 'allo-grossesse', 'refugeamour': 'refuge-amour',
    'kenawe': 'kenawe', 'partenaire': 'partenaire', 'media': 'jln-media', 'losambo': 'losambo',
}
mere = Path(__file__).resolve().parent.parent / 'site'
zips, sortie = Path(sys.argv[1]), Path(sys.argv[2])

fichiers = {str(f.relative_to(mere)): f.read_bytes() for f in sorted(mere.rglob('*')) if f.is_file()}
plans = []
for dossier, nom in CENTRES.items():
    if any(n == f'{dossier}.html' or n.startswith(f'{dossier}/') for n in fichiers):
        sys.exit(f'{dossier} existe déjà dans le site mère')
    with zipfile.ZipFile(zips / nom / f'{nom}-site.zip') as z:
        noms = [n for n in z.namelist() if not n.endswith('/')]
        # Le zip d'un centre peut déjà contenir son dossier.
        prefixe = f'{dossier}/' if all(n.startswith(f'{dossier}/') for n in noms) else ''
        if f'{prefixe}index.html' not in noms:
            sys.exit(f"{nom} : pas d'index.html à la racine du zip")
        for n in noms:
            if '..' in n.split('/') or n.startswith('/'):
                sys.exit(f'{nom} : chemin refusé, {n}')
            fichiers[f'{dossier}/{n[len(prefixe):]}'] = z.read(n)
    # Google ne lit que le robots.txt et le plan du site de la racine : les pages des centres y entrent.
    fichiers.pop(f'{dossier}/robots.txt', None)
    fichiers.pop(f'{dossier}/sitemap.xml', None)
    for n in sorted(fichiers):
        if n.startswith(f'{dossier}/') and n.endswith('.html'):
            adresse = re.search(rb'<link rel="canonical" href="(https://www\.jlnmission\.org/%s/[^"]*)"' % dossier.encode(), fichiers[n])
            if adresse:
                plans.append(b'  <url><loc>' + adresse[1] + b'</loc></url>\n')

fichiers['sitemap.xml'] = fichiers['sitemap.xml'].replace(b'</urlset>', b''.join(plans) + b'</urlset>')
anciennes = re.compile(rb'(?:%s)\.jlnmission\.org' % '|'.join(CENTRES).encode())
restes = [n for n, c in fichiers.items() if n.endswith(('.html', '.js', '.css', '.xml', '.htaccess')) and anciennes.search(c)]
if restes:
    dossiers = {d: sum(n.startswith(f'{d}/') for n in restes) for d in CENTRES}
    print('Anciennes adresses encore présentes :', {d: n for d, n in dossiers.items() if n} or restes)

# Chaque page signale ses visites au compteur (src/public/visites/).
compteur = b'<script src="/visites/compter.js" defer></script>'
for n, c in fichiers.items():
    if n.endswith('.html') and Path(n).name not in ('404.html', 'maintenance.html'):
        if c.count(b'</body>') != 1:
            sys.exit(f'{n} : </body> attendu une fois')
        fichiers[n] = c.replace(b'</body>', compteur + b'</body>')

with zipfile.ZipFile(sortie, 'w', zipfile.ZIP_DEFLATED) as z:
    for n, c in fichiers.items():
        z.writestr(n, c)
print(f'{len(fichiers)} fichiers, {sum(map(len, fichiers.values())) / 1e6:.1f} Mo')
