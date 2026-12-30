"""Fabrique les pages du site.

  python3 construire.py                   écrit site/*.html et site/.htaccess
  python3 construire.py --apercu DOSSIER  écrit une copie du site dont les liens mènent aux aperçus
"""
import re, shutil, sys
from pathlib import Path

# ---- Site mère et autres centres : toutes les adresses se changent ici. ----
MERE = 'https://www.jlnmission.org'
DOSSIER = '/refugeamour/'  # la place de ce site sur le site mère, avec une barre au début et à la fin
SITE = MERE + DOSSIER
CENTRES = [  # nom, adresse, aperçu (None : l'adresse existe déjà)
    ('Terre Sacrée', MERE + '/terresacree/', 'https://claude.ai/artifact/97YvVusYYsq4P1CKoxBE2b'),
    ('Allô Grossesse', MERE + '/allogrossesse/', 'https://claude.ai/artifact/21RpHYXnC1gXab8iD7nGuq'),
    ('Kenawe Éditions', MERE + '/kenawe/', 'https://claude.ai/artifact/1x8Cy8MY7KRED8NdDVV5ri'),
    ('Alliance Academy', 'https://aa.jlnmission.org', None),
    ('JLN Partenaire', MERE + '/partenaire/', 'https://claude.ai/artifact/Uinp1BK4WkVzJciJkHVY7t'),
    ('JLN Média', MERE + '/media/', 'https://claude.ai/artifact/JgyKrj85UPE6kiyBz2xr3B'),
    ('Losambo', MERE + '/losambo/', 'https://claude.ai/artifact/WQECnE1u5252gg56cNKABx'),
]
MERE_APERCU = 'https://claude.ai/artifact/6UJXWtURtr2j87EHzfzfE9'
# -----------------------------------------------------------------------------

RACINE = Path(__file__).parent / 'site'
APERCU = Path(sys.argv[2]) if sys.argv[1:2] == ['--apercu'] else None
if APERCU:
    shutil.copytree(RACINE, APERCU, dirs_exist_ok=True, ignore=shutil.ignore_patterns('.htaccess', '*.html'))
    MERE = MERE_APERCU
    CENTRES = [(n, a or u, a) for n, u, a in CENTRES]
RECHERCHE = ('Aperçu du site vitrine de Refuge d’Amour, centre d’aide de la Mission Jésus Lumière des Nations. On y découvre ses actions, '
    'les façons d’aider, et un formulaire qui prépare un message WhatsApp. Pages bordeaux et pétrole, logo en cœur, photos de mains dans une forme de maison.')


HTACCESS = f"""# Écrit par construire.py : ne pas modifier ici.
ErrorDocument 404 {DOSSIER}404.html
RewriteEngine On

# Forcer HTTPS
RewriteCond %{{HTTPS}} off
RewriteRule ^ https://%{{HTTP_HOST}}%{{REQUEST_URI}} [L,R=301]

# Adresses sans « .html » : {DOSSIER}contact.html mène à {DOSSIER}contact.
RewriteCond %{{THE_REQUEST}} /index\\.html[\\s?]
RewriteRule ^index\\.html$ {DOSSIER} [L,R=301]
RewriteCond %{{THE_REQUEST}} \\.html[\\s?]
RewriteCond %{{REQUEST_FILENAME}} -f
RewriteRule ^(?!404\\.)([^/]+)\\.html$ {DOSSIER}$1 [L,R=301]
# Une barre à la fin : {DOSSIER}contact/ mène à {DOSSIER}contact.
RewriteCond %{{DOCUMENT_ROOT}}{DOSSIER}$1.html -f
RewriteRule ^([^/.]+)/$ {DOSSIER}$1 [L,R=301]

# {DOSSIER}contact affiche le fichier contact.html. À garder en dernier.
RewriteCond %{{REQUEST_FILENAME}}.html -f
RewriteRule ^([^/.]+)$ $1.html [L]
"""
if not APERCU:
    (RACINE / '.htaccess').write_text(HTACCESS, encoding='utf-8')


def ecrire(f, html):
    if not APERCU:
        return (RACINE / f'{f}.html').write_text(html, encoding='utf-8')
    if f == '404':
        return
    html = re.sub(r'href="(aider|contact)(#[a-z]+)?"', r'href="\1.html\2"', html)
    html = html.replace('href="./#actions"', 'href="#actions"' if f == 'index' else 'href="index.html#actions"').replace('href="./"', 'href="index.html"')
    html = html.replace('</title>', f'</title>\n<meta name="claude:search" content="{RECHERCHE}">', 1)
    (APERCU / f'{f}.html').write_text(html, encoding='utf-8')


FL='<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
def page(f,titre,desc,main,js='',cur=''):
    c=lambda k:' aria-current="page"' if k==cur else ''
    robots=f'<meta name="robots" content="noindex">\n<base href="{DOSSIER}">\n' if f=='404' else ''
    adresse = SITE + ('' if f=='index' else f)
    partage = '' if f=='404' else f'<link rel="canonical" href="{adresse}">\n<meta property="og:url" content="{adresse}">\n<meta property="og:image" content="{SITE}assets/img/partage.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n'
    centres='\n'.join(f'      <li><a href="{u}">{n}</a></li>' for n,u,_ in CENTRES)
    ecrire(f,f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{robots}<title>{titre}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Refuge d’Amour">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="{titre}">
<meta property="og:description" content="{desc}">
{partage}<meta name="theme-color" content="#64101f">
<link rel="icon" href="assets/img/icone.svg">
<link rel="apple-touch-icon" href="assets/img/icone.png">
<link rel="preload" href="assets/polices/marcellus.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/polices/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body>
<a class="passer" href="#contenu">Aller au contenu</a>
<a class="mere" href="{MERE}">Un centre de JLN Mission</a>
<header class="haut">
  <a class="marque" href="./"{c('index')}><img src="assets/img/logo-clair.svg" alt="Refuge d’Amour, accueil" width="1114" height="396"><img src="assets/img/logo.svg" alt="" width="1114" height="396"></a>
  <button type="button" class="ouvrir" popovertarget="menu" aria-label="Menu"><i></i><i></i></button>
  <nav id="menu" popover aria-label="Pages du site">
    <button type="button" class="fermer" popovertarget="menu" popovertargetaction="hide">Fermer</button>
    <a style="--i:0" href="./#actions">Nos actions</a>
    <a style="--i:1" href="aider"{c('aider')}>Aider</a>
    <a style="--i:2" class="bouton" href="contact"{c('contact')}>Nous écrire</a>
  </nav>
</header>
<main id="contenu">
{main.strip()}
</main>
<footer class="pied sombre">
  <div class="colonnes">
    <a class="marque" href="./"><img src="assets/img/logo-clair.svg" alt="Refuge d’Amour, accueil" width="1114" height="396"></a>
    <nav aria-label="Pied de page"><a href="./#actions">Nos actions</a><a href="aider">Aider</a><a href="contact">Nous écrire</a></nav>
  </div>
  <div class="famille">
    <a class="jln" href="{MERE}"><img src="assets/img/jln.svg" alt="" width="460" height="380">Un centre de JLN Mission</a>
    <nav aria-labelledby="centres">
      <h2 id="centres">Nos autres centres</h2>
      <ul>
{centres}
      </ul>
    </nav>
  </div>
  <p class="credit">Photos&nbsp;: cultes et rencontres de JLN.</p>
</footer>
<script src="assets/js/site.js"></script>{js}
</body>
</html>
''')
page('index','Refuge d’Amour, centre d’aide de JLN','Refuge d’Amour vient en aide aux orphelins, aux veuves, aux malades et aux démunis. C’est le centre d’aide de la Mission Jésus Lumière des Nations.',f'''
<section class="une sombre">
  <div class="mots">
    <h1><span><span>Refuge</span></span> <span><span style="--d:.22s">d’Amour</span></span></h1>
    <p>Lorsque l’amour de Dieu devient une réponse aux besoins de l’homme.</p>
    <div class="boutons"><a class="bouton" href="contact#besoin">J’ai besoin d’aide</a><a class="bouton contour" href="aider">Je veux aider</a></div>
  </div>
  <div class="maison"><img src="assets/img/mains-jointes.webp" alt="Les mains jointes d’une femme en veste rouge à fleurs" width="1240" height="1024" style="object-position:80% 60%" fetchpriority="high"></div>
</section>
<section class="bloc">
  <p class="dire">La dimension sociale et humanitaire de JLN&nbsp;: venir en aide aux orphelins, aux pauvres et aux personnes vulnérables, en leur témoignant l’amour de Christ par des actes de solidarité.</p>
</section>
<section class="aupres sombre">
  <img src="assets/img/symbole-clair.svg" alt="" width="440" height="440">
  <div>
    <h2>Nous intervenons auprès</h2>
    <ul>
      <li>des orphelins</li>
      <li>des veuves</li>
      <li>des malades</li>
      <li>des démunis</li>
      <li>des situations d’urgence <small>catastrophes, pauvreté extrême</small></li>
    </ul>
  </div>
</section>
<section class="actions" id="actions" aria-label="Nos actions">
  <article>
    <div class="cadre maison"><img src="assets/img/mains-livre.webp" alt="Des mains tiennent une Bible" width="930" height="750" loading="lazy"></div>
    <div><h2>Accompagner les orphelins</h2><p>Offrir une présence, une écoute et un soutien qui contribuent à la dignité et à l’épanouissement de l’enfant.</p></div>
  </article>
  <article>
    <div class="cadre maison"><img src="assets/img/main-tendue-pres.webp" alt="Une main en serre une autre" width="900" height="743" loading="lazy"></div>
    <div><h2>Soutenir les personnes démunies</h2><p>Mobiliser la solidarité autour des besoins des personnes et des familles en difficulté.</p></div>
  </article>
  <article>
    <div class="cadre maison"><img src="assets/img/mains-don.webp" alt="Un livre passe des mains d’un homme à celles d’un autre" width="1080" height="892" loading="lazy"></div>
    <div><h2>Servir avec amour</h2><p>Chaque geste de générosité est une manière de rendre visible l’amour que nous proclamons.</p></div>
  </article>
</section>
<section class="entrer">
  <div class="scene">
    <img src="assets/img/main-tendue.webp" alt="" width="1600" height="1173" loading="lazy">
    <blockquote><p>Partage ton pain avec celui qui a faim, et fais entrer dans ta maison les malheureux sans asile.</p><cite>Ésaïe 58.7</cite></blockquote>
  </div>
</section>
<section class="portes sombre" aria-label="Que souhaitez-vous faire ?">
  <a href="contact#besoin"><h2>J’ai besoin d’aide</h2><p>Pour vous, un enfant ou une famille.</p>{FL}</a>
  <a href="aider"><h2>Je veux aider</h2><p>Chacun participe selon ses possibilités.</p>{FL}</a>
</section>''',cur='index')
F=[('priere','Prier','Soutenir par l’intercession et la prière.'),('dons','Donner','Contribuer financièrement aux activités et aux projets.'),('materiel','Offrir du matériel','Des équipements, des biens ou des infrastructures.'),('temps','Donner de son temps','Son temps, ses compétences et sa disponibilité.'),('experience','Partager son expérience','Des conseils, une expertise.')]
li='\n'.join(f'    <li><a href="contact#{i}"><b>{t}</b><span>{d}</span>{FL}</a></li>' for i,t,d in F)
page('aider','Aider · Refuge d’Amour','Prier, donner, offrir du matériel, du temps ou de l’expérience : cinq façons de soutenir Refuge d’Amour.',f'''
<section class="page sombre">
  <div class="mots"><h1><span><span>Je veux aider</span></span></h1><p>Nous invitons chacun à participer selon ses possibilités.</p></div>
  <div class="maison"><img src="assets/img/mains-don.webp" alt="Un livre passe des mains d’un homme à celles d’un autre" width="1080" height="892" fetchpriority="high"></div>
</section>
<section class="bloc">
  <div class="rang"><h2>De quelle manière&nbsp;?</h2><p>Touchez votre choix&nbsp;: il sera déjà coché dans votre message.</p></div>
  <ul class="facons">
{li}
  </ul>
</section>
<section class="argent">
  <div><h2>Avant d’envoyer de l’argent</h2><p>Demandez-nous d’abord le moyen officiel, au +243&nbsp;999&nbsp;964&nbsp;995.</p></div>
  <a class="bouton plein" href="contact#dons">Demander comment donner</a>
</section>''',cur='aider')
r=lambda n,items:'\n'.join(f'          <label><input type="radio" id="{i}" name="{n}" value="{v}"{" checked" if k==0 else ""}>{v}</label>' for k,(i,v) in enumerate(items))
page('contact','Nous écrire · Refuge d’Amour','Demander de l’aide à Refuge d’Amour ou proposer la vôtre, par WhatsApp ou par téléphone.',f'''
<section class="page seule sombre">
  <div class="mots"><h1><span><span>Nous écrire</span></span></h1></div>
</section>
<section class="contact">
  <div>
    <form action="https://wa.me/243999964995">
      <fieldset>
        <legend class="sr">Votre demande</legend>
        <div class="choix deux">
{r('Demande',[('besoin','J’ai besoin d’aide'),('aider','Je veux aider')])}
        </div>
      </fieldset>
      <fieldset data-pour="besoin">
        <legend>Pour qui&nbsp;?</legend>
        <div class="choix">
{r('Pour',[('moi','Moi'),('enfant','Un enfant'),('famille','Une famille'),('autre','Une autre personne')])}
        </div>
      </fieldset>
      <fieldset data-pour="aider">
        <legend>De quelle manière&nbsp;?</legend>
        <div class="choix">
{r('Manière',[(i,t) for i,t,d in F])}
        </div>
      </fieldset>
      <p class="avis" id="avis-don" hidden>N’envoyez rien avant d’avoir reçu de nous le moyen officiel.</p>
      <label class="champ"><b>Votre message</b><textarea id="message" name="Message" required aria-describedby="message-erreur"></textarea><span class="erreur" id="message-erreur" hidden>Écrivez quelques mots pour que nous puissions vous répondre.</span></label>
      <div class="paire">
        <label class="champ"><b>Votre nom <small>facultatif</small></b><input id="nom" name="Nom" autocomplete="name" maxlength="80"></label>
        <label class="champ"><b>Votre ville <small>facultatif</small></b><input id="ville" name="Ville" autocomplete="address-level2" maxlength="80"></label>
      </div>
      <div><button class="bouton plein" type="submit">Relire mon message</button></div>
    </form>
    <div class="pret" tabindex="-1" hidden>
      <h2>Votre message est prêt</h2>
      <p>Il n’est pas encore envoyé. Ouvrez WhatsApp, puis appuyez sur Envoyer.</p>
      <pre></pre>
      <div class="boutons"><a class="bouton plein" target="_blank" rel="noopener">Ouvrir WhatsApp</a><button class="bouton contour" type="button" data-copier>Copier le message</button><button class="bouton contour" type="button" data-retour>Modifier</button></div>
    </div>
  </div>
  <aside>
    <div><h2>Par téléphone</h2><a class="numero" href="tel:+243999964995">+243&nbsp;999&nbsp;964&nbsp;995</a><p>Le numéro de JLN Mission.</p></div>
    <div><h2>Votre vie privée</h2><p>Ce site n’enregistre rien. Votre message part de votre WhatsApp. Si vous écrivez pour un enfant, n’envoyez ni sa photo ni ses papiers.</p></div>
    <div><h2>Danger immédiat</h2><p>Si quelqu’un est en danger maintenant, appelez d’abord les secours près de vous.</p></div>
  </aside>
</section>''',js='\n<script src="assets/js/contact.js"></script>',cur='contact')
page('404','Page introuvable · Refuge d’Amour','Cette page n’existe pas.','''
<section class="une sombre">
  <div class="mots"><h1>Page introuvable</h1><p>L’adresse a changé, ou elle contient une erreur.</p><div class="boutons"><a class="bouton" href="./">Retour à l’accueil</a></div></div>
  <div class="maison"><img src="assets/img/main-levee.webp" alt="" width="960" height="792"></div>
</section>''')
