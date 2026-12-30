<?php
// Ce que le compteur et la page des chiffres partagent.
// Les données sont à côté de public_html, hors d'atteinte des visiteurs et gardées quand on remplace le site.
declare(strict_types=1);

const SITES = [ // dossier sur jlnmission.org : nom affiché
    '' => 'JLN Mission', 'terresacree' => 'Terre Sacrée', 'allogrossesse' => 'Allô Grossesse',
    'refugeamour' => 'Refuge d’Amour', 'kenawe' => 'Kenawe Éditions', 'partenaire' => 'JLN Partenaire',
    'media' => 'JLN Média', 'losambo' => 'Losambo',
];
define('RACINE', dirname(__DIR__));
define('DONNEES', dirname(RACINE) . '/visites-donnees');
date_default_timezone_set('Africa/Kinshasa'); // le jour change à minuit à Kinshasa

function base(): PDO
{
    if (!is_dir(DONNEES)) mkdir(DONNEES, 0700, true);
    $b = new PDO('sqlite:' . DONNEES . '/visites.sqlite', null, null, [PDO::ATTR_TIMEOUT => 5]);
    $b->exec('CREATE TABLE IF NOT EXISTS vues(jour TEXT, heure INT, visiteur TEXT, site TEXT, page TEXT, source TEXT, pays TEXT, mobile INT);
              CREATE INDEX IF NOT EXISTS vues_jour ON vues(jour, visiteur);
              CREATE TABLE IF NOT EXISTS sel(jour TEXT PRIMARY KEY, sel TEXT)');
    return $b;
}

/** Le fichier affiché à cette adresse, ou null : seules les vraies pages comptent. */
function fichier(string $page): ?string
{
    if (!preg_match('~^/(?:[a-z0-9-]+/)*[a-z0-9-]*$~', $page)) return null;
    $f = RACINE . (str_ends_with($page, '/') ? $page . 'index.html' : "$page.html");
    return is_file($f) ? $f : null;
}
