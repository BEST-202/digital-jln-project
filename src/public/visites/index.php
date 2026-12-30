<?php
// La page des chiffres. Elle s'ouvre avec le lien privé (?cle=…), puis le téléphone s'en souvient un an.
// acces.txt, dans le dossier des données, contient l'empreinte SHA-256 de la clé.
declare(strict_types=1);
require __DIR__ . '/base.php';

header('Cache-Control: no-store, private');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
$attendu = trim((string) @file_get_contents(DONNEES . '/acces.txt'));
$bonne = fn($cle) => is_string($cle) && strlen($attendu) === 64 && hash_equals($attendu, hash('sha256', $cle));
if ($bonne($_GET['cle'] ?? null)) {
    setcookie('visites', $_GET['cle'], ['expires' => time() + 31536000, 'path' => '/visites/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
    header('Location: /visites/', true, 302);
    exit;
}
$ouvert = $bonne($_COOKIE['visites'] ?? null);
if (!$ouvert) http_response_code(403);

$e = fn($t) => htmlspecialchars((string) $t, ENT_QUOTES);
$nb = fn($n) => number_format((int) $n, 0, ',', "\u{202F}");
$mot = fn($n, $un, $des) => $nb($n) . "\u{A0}" . ($n < 2 ? $un : $des);

if ($ouvert) {
    $b = base();
    $demander = function (string $sql, array $v = []) use ($b) {
        $r = $b->prepare($sql);
        $r->execute($v);
        return $r->fetchAll(PDO::FETCH_NUM);
    };
    $PERIODES = [7 => '7 jours', 30 => '30 jours', 365 => '12 mois'];
    $p = (int) ($_GET['jours'] ?? 7);
    if (!isset($PERIODES[$p])) $p = 7;
    $aujourdhui = new DateTimeImmutable('today');
    $debut = $p === 365 ? $aujourdhui->modify('first day of this month')->modify('-11 months') : $aujourdhui->modify('-' . ($p - 1) . ' days');
    $d = $debut->format('Y-m-d');

    // Un visiteur compte une fois par jour. Sur plusieurs jours, on additionne.
    $total = fn($du, $au) => $demander('SELECT count(DISTINCT jour || visiteur), count(*) FROM vues WHERE jour BETWEEN ? AND ?', [$du, $au])[0];
    $j = $aujourdhui->format('Y-m-d');
    $hier = $aujourdhui->modify('-1 day')->format('Y-m-d');
    [$ceJour, $hierT, $periode] = [$total($j, $j), $total($hier, $hier), $total($d, $j)];
    $premier = $demander('SELECT min(jour) FROM vues')[0][0];

    $MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    $JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
    $enLettres = fn($q) => (int) $q->format('j') . ' ' . $MOIS[$q->format('n') - 1];
    $parMois = $p === 365;
    $compte = array_column($demander('SELECT substr(jour, 1, ?) t, count(DISTINCT jour || visiteur) FROM vues WHERE jour >= ? GROUP BY t', [$parMois ? 7 : 10, $d]), 1, 0);
    $barres = [];
    for ($q = $debut; $q <= $aujourdhui; $q = $q->modify($parMois ? '+1 month' : '+1 day')) {
        $nom = $MOIS[$q->format('n') - 1];
        $barres[] = [
            $compte[$q->format($parMois ? 'Y-m' : 'Y-m-d')] ?? 0,
            $parMois ? "$nom " . $q->format('Y') : $JOURS[$q->format('w')] . ' ' . $enLettres($q),
            $parMois ? mb_substr($nom, 0, 1) : ($p === 7 ? $JOURS[$q->format('w')] : $q->format('j')),
        ];
    }
    $haut = max(1, ...array_column($barres, 0));

    $groupe = fn($quoi, $ou = '1') => $demander("SELECT $quoi, count(DISTINCT jour || visiteur) n FROM vues WHERE jour >= ? AND $ou GROUP BY 1 ORDER BY n DESC, 1", [$d]);
    $sites = array_column($groupe('site'), 1, 0) + array_fill_keys(array_keys(SITES), 0);
    $titre = function ($page) {
        $f = fichier($page);
        if ($f === null || !preg_match('~<title>([^<]*)~', (string) file_get_contents($f), $t)) return $page;
        return str_ends_with($page, '/') ? 'Accueil' : trim(explode(' · ', html_entity_decode($t[1], ENT_QUOTES))[0]);
    };
    $pages = array_map(fn($l) => [$titre($l[0]), $l[1], SITES[explode('/', $l[0])[1]] ?? SITES[''], $l[0]], array_slice($groupe('page'), 0, 10));

    // D'où vient la première page de chaque visite.
    $SOURCES = ['google' => 'Google', 'facebook' => 'Facebook', 'instagram' => 'Instagram', 'whatsapp' => 'WhatsApp', 'youtube' => 'YouTube',
        'tiktok' => 'TikTok', 'bing' => 'Bing', 't.co' => 'X (Twitter)', 'missionjln' => 'missionjln.org'];
    $sources = [];
    foreach ($demander("SELECT source, count(*) FROM (SELECT source, min(rowid) FROM vues WHERE jour >= ? GROUP BY jour, visiteur) GROUP BY 1", [$d]) as [$s, $n]) {
        $nom = $s === '' || $s === 'interne' ? 'Lien direct ou partagé (WhatsApp, SMS…)' : $s;
        foreach ($SOURCES as $bout => $lisible) if (str_contains($s, $bout)) { $nom = $lisible; break; }
        $sources[$nom] = ($sources[$nom] ?? 0) + $n;
    }
    arsort($sources);
    $pays = array_map(fn($l) => [$l[0] === '' ? 'Pays inconnu' : Locale::getDisplayRegion("-$l[0]", 'fr'), $l[1]], array_slice($groupe('pays'), 0, 10));
    $mobiles = $demander('SELECT count(DISTINCT jour || visiteur) FROM vues WHERE jour >= ? AND mobile = 1', [$d])[0][0];

    $liste = function (array $lignes) use ($e, $nb) {
        $max = max(1, ...array_column($lignes, 1) ?: [1]);
        echo '<ol>';
        foreach ($lignes as $l) {
            $nom = isset($l[3]) ? '<a href="' . $e($l[3]) . '">' . $e($l[0]) . '</a>' : $e($l[0]);
            echo "<li><span>$nom", isset($l[2]) ? '<small>' . $e($l[2]) . '</small>' : '', '</span><b>', $nb($l[1]), '</b><i style="width:', round(100 * $l[1] / $max, 1), '%"></i></li>';
        }
        echo '</ol>';
    };
}
?>
<!doctype html>
<html lang="fr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Visites des sites · JLN Mission</title>
<link rel="icon" href="/assets/img/favicon.svg">
<style>
@font-face{font-family:Roboto;font-weight:400 800;font-display:swap;src:url(/assets/polices/roboto.woff2) format("woff2")}
@font-face{font-family:Marcellus;font-display:swap;src:url(/assets/polices/marcellus.woff2) format("woff2")}
:root{color-scheme:light;--encre:#16303b;--petrole:#1d4556;--brume:#e6eef1;--filet:#c9d7dc;--doux:#4a626d}
*{box-sizing:border-box;margin:0}
body{font:1.0625rem/1.5 Roboto,Arial,sans-serif;color:var(--encre);background:#fff}
main{max-width:70rem;margin:auto;padding:1.5rem clamp(1.25rem,5vw,3rem) 4rem}
h1,h2{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.2}
h1{font-size:1.75rem}h2{font-size:1.375rem;margin-bottom:.75rem}
a{color:inherit;text-decoration-color:var(--filet);text-underline-offset:.2em}
a:focus-visible{outline:3px solid var(--petrole);outline-offset:3px}
.jour{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1.5rem 0 2.5rem;padding:1.5rem;background:var(--petrole);color:#fff;border-radius:16px}
.jour strong{display:block;font:400 clamp(3rem,14vw,4.5rem)/1 Marcellus,Georgia,serif}
.jour p+p{border-left:1px solid #ffffff40;padding-left:1.25rem}
nav{display:flex;gap:.5rem;margin-bottom:1.5rem}
nav a{flex:0 1 auto;display:grid;place-items:center;min-height:46px;padding:.5rem 1.1rem;border-radius:12px;background:var(--brume);text-decoration:none;font-weight:500}
nav [aria-current]{background:var(--petrole);color:#fff}
.note{color:var(--doux);font-size:.9375rem}
.graphe{display:flex;gap:2px;height:13rem;margin:1.25rem 0 3rem;border-bottom:1px solid var(--filet)}
.graphe button{all:unset;position:relative;flex:1;height:100%;min-width:0;display:flex;align-items:flex-end;justify-content:center;cursor:default}
.graphe i{width:min(100%,3rem);background:var(--petrole);border-radius:4px 4px 0 0}
.graphe b{position:absolute;bottom:calc(var(--h) + .25rem);font-weight:600;font-size:.9375rem}
.graphe em{position:absolute;top:calc(100% + .4rem);font-style:normal;font-size:.8125rem;color:var(--doux);white-space:nowrap}
.graphe button:is(:hover,:focus) i{background:#3f7389}
.graphe button:focus-visible{outline:2px solid var(--petrole);outline-offset:2px}
.lu{min-height:1.5em;font-weight:500}
.listes{display:grid;gap:2.5rem;margin-top:1rem}
@media(min-width:760px){.listes{grid-template-columns:1fr 1fr;gap:3rem 4rem}}
ol{list-style:none;padding:0}
li{display:grid;grid-template-columns:1fr auto;gap:0 1rem;align-items:end;padding:.5rem 0}
li small{display:block;color:var(--doux);font-size:.875rem}
li b{font-weight:600;font-variant-numeric:tabular-nums}
li i{grid-column:1/-1;height:6px;margin-top:.3rem;background:var(--petrole);border-radius:0 3px 3px 0}
</style>
<main>
<?php if (!$ouvert): ?>
<h1>Cette page est privée</h1>
<p>Ouvrez-la avec le lien privé reçu de Claude.</p>
<?php else: ?>
<h1>Visites des huit sites</h1>
<div class="jour">
  <p><strong><?= $nb($ceJour[0]) ?></strong><?= $ceJour[0] < 2 ? 'visiteur' : 'visiteurs' ?> aujourd’hui<br><?= $mot($ceJour[1], 'page vue', 'pages vues') ?></p>
<?php if ($premier === null || $premier > $hier): ?>
  <p><strong>–</strong>hier<br>pas encore mesuré</p>
<?php else: ?>
  <p><strong><?= $nb($hierT[0]) ?></strong><?= $hierT[0] < 2 ? 'visiteur' : 'visiteurs' ?> hier<br><?= $mot($hierT[1], 'page vue', 'pages vues') ?></p>
<?php endif ?>
</div>
<nav aria-label="Période"><?php foreach ($PERIODES as $n => $nom) echo "<a href=\"?jours=$n\"", $n === $p ? ' aria-current="page"' : '', ">$nom</a>" ?></nav>
<h2><?= $mot($periode[0], 'visiteur', 'visiteurs') ?>, <?= $mot($periode[1], 'page vue', 'pages vues') ?></h2>
<p class="note">Une personne compte une fois par jour, même si elle ouvre plusieurs sites.<?php if ($premier) echo ' Mesure commencée le ', $e($enLettres(new DateTimeImmutable($premier))), ' ', substr($premier, 0, 4), '.' ?></p>
<p class="lu" aria-live="polite"></p>
<div class="graphe" role="group" aria-label="Visiteurs par <?= $parMois ? 'mois' : 'jour' ?>">
<?php foreach ($barres as $i => [$n, $nom, $court]):
    $h = round(88 * $n / $haut, 1);
    $dit = $p !== 30 || ($i % 5 === 4); ?>
  <button type="button" style="--h:<?= $h ?>%" data-lu="<?= $e("$nom : " . $mot($n, 'visiteur', 'visiteurs')) ?>" aria-label="<?= $e("$nom : " . $mot($n, 'visiteur', 'visiteurs')) ?>"><i style="height:<?= $h ?>%"></i><?php if ($p !== 30 && $n) echo '<b>', $nb($n), '</b>' ?><?php if ($dit) echo '<em>', $e($court), '</em>' ?></button>
<?php endforeach ?>
</div>
<div class="listes">
  <section><h2>Par site</h2><?php arsort($sites); $liste(array_map(fn($s, $n) => [SITES[$s], $n, null, "/$s" . ($s === '' ? '' : '/')], array_keys($sites), $sites)) ?></section>
<?php if ($periode[0]): ?>
  <section><h2>Pages les plus lues</h2><?php $liste($pages) ?></section>
  <section><h2>D’où ils viennent</h2><?php $liste(array_map(null, array_slice(array_keys($sources), 0, 8), array_slice(array_values($sources), 0, 8))) ?></section>
  <section><h2>Pays</h2><?php $liste($pays) ?>
  <p class="note">Le pays vient du fuseau horaire de l’appareil. <?= round(100 * $mobiles / $periode[0]) ?> % des visiteurs sont sur téléphone ou tablette.</p></section>
<?php endif ?>
</div>
<script>
const lu = document.querySelector('.lu');
for (const b of document.querySelectorAll('.graphe button'))
  for (const quand of ['pointerenter', 'focus', 'click']) b.addEventListener(quand, () => { lu.textContent = b.dataset.lu; });
</script>
<?php endif ?>
</main>
</html>
