<?php
// Reçoit une page vue. L'adresse IP n'est jamais enregistrée : elle sert à calculer un code
// avec un « sel » tiré au hasard chaque jour, puis effacé. D'un jour à l'autre, on ne reconnaît personne.
declare(strict_types=1);
require __DIR__ . '/base.php';

http_response_code(204);
header('Cache-Control: no-store');
$appareil = $_SERVER['HTTP_USER_AGENT'] ?? '';
$origine = parse_url($_SERVER['HTTP_ORIGIN'] ?? '');
$hote = $_SERVER['HTTP_HOST'] ?? '';
if ($_SERVER['REQUEST_METHOD'] !== 'POST'
    || ($origine['host'] ?? '') . (isset($origine['port']) ? ":{$origine['port']}" : '') !== $hote
    || $appareil === '' || preg_match('~bot|crawl|spider|slurp|headless|lighthouse|preview|curl|python|facebookexternalhit~i', $appareil)) exit;

$lire = fn(string $n) => is_string($_POST[$n] ?? null) ? substr($_POST[$n], 0, 300) : '';
$page = preg_replace('~(?:(?<=/)index)?(?:\.html)?$~', '', $lire('p'));
if (fichier($page) === null) exit;
$dossier = explode('/', $page)[1];
$site = $dossier !== '' && isset(SITES[$dossier]) ? $dossier : '';

$source = strtolower(preg_replace('~^(www|m|l|lm|mobile)\.~', '', parse_url($lire('r'), PHP_URL_HOST) ?: ''));
if ($source === preg_replace('~^www\.~', '', $hote)) $source = 'interne';
if (!preg_match('~^[a-z0-9.-]{0,80}$~', $source)) $source = '';

$fuseau = $lire('f');
$pays = in_array($fuseau, timezone_identifiers_list(DateTimeZone::ALL_WITH_BC), true)
    ? (new DateTimeZone($fuseau))->getLocation()['country_code'] ?? '' : '';
if (!preg_match('~^[A-Z]{2}$~', $pays)) $pays = '';

$jour = date('Y-m-d');
$b = base();
$b->prepare('INSERT OR IGNORE INTO sel VALUES(?, ?)')->execute([$jour, bin2hex(random_bytes(32))]);
$b->prepare('DELETE FROM sel WHERE jour <> ?')->execute([$jour]);
$sel = $b->query('SELECT sel FROM sel')->fetchColumn();
$visiteur = substr(hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] . '|' . $appareil, $sel), 0, 16);

// Au-delà de 300 pages par jour, ce n'est plus un visiteur.
$n = $b->prepare('SELECT count(*) FROM vues WHERE jour = ? AND visiteur = ?');
$n->execute([$jour, $visiteur]);
if ($n->fetchColumn() >= 300) exit;
$b->prepare('INSERT INTO vues VALUES(?, ?, ?, ?, ?, ?, ?, ?)')->execute([
    $jour, (int) date('G'), $visiteur, $site, $page, $source, $pays, (int) preg_match('~Mobi|Android|iPhone|iPad~', $appareil),
]);
