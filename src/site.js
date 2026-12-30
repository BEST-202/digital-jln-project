// Ce que toutes les pages partagent : menu, versets du pied de page, adresse du site.
export const ADRESSE = 'https://www.jlnmission.org';

// `maintenance` : page qui reste ouverte quand le mode maintenance est activé (voir public/.htaccess).
// `groupe` : les pages d'un même groupe se rangent sous un seul nom du menu ; elles doivent se suivre ici.
export const MENU = [
  { fichier: 'index.html', nom: 'Accueil', icone: 'house', maintenance: true, accueil: true },
  { fichier: 'qui-sommes-nous.html', nom: 'Qui sommes-nous', icone: 'people-group', maintenance: true, groupe: 'La mission' },
  { fichier: 'eglises.html', nom: 'Nos églises', icone: 'church', groupe: 'La mission' },
  { fichier: 'centres.html', nom: 'Nos centres', icone: 'handshake-angle', groupe: 'La mission' },
  { fichier: 'programmes.html', nom: 'Grands programmes', icone: 'hands-praying', groupe: 'Programmes' },
  { fichier: 'agenda.html', nom: 'Agenda', icone: 'calendar-days', groupe: 'Programmes' },
  { fichier: 'predications.html', nom: 'Prédications', icone: 'circle-play', groupe: 'Programmes' },
  { fichier: 'galerie.html', nom: 'Galerie', icone: 'images', groupe: 'Programmes' },
  { fichier: 'ressources.html', nom: 'Ressources', icone: 'book-open' },
  { fichier: 'soutenir.html', nom: 'Soutenir', icone: 'hand-holding-heart' },
  { fichier: 'contact.html', nom: 'Contact', icone: 'envelope', maintenance: true, bouton: true },
];

// Le site de chaque centre : toutes les pages prennent l'adresse ici.
// Adresse vide ('') : le centre n'a pas de lien « Visiter le site », et sa carte mène à Nos centres.
export const CENTRES = [
  { id: 'terre-sacree', nom: 'Terre Sacrée', site: 'https://terresacree.jlnmission.org' },
  { id: 'allo-grossesse', nom: 'Allô Grossesse', site: 'https://allogrossesse.jlnmission.org' },
  { id: 'refuge-amour', nom: 'Refuge d’Amour', site: 'https://refugeamour.jlnmission.org' },
  { id: 'kenawe', nom: 'Kenawe Éditions', site: 'https://kenawe.jlnmission.org' },
  { id: 'alliance-academy', nom: 'Alliance Academy', site: 'https://aa.jlnmission.org' },
  { id: 'partenaire', nom: 'JLN Partenaire', site: 'https://partenaire.jlnmission.org' },
  { id: 'jln-media', nom: 'JLN Média', site: 'https://media.jlnmission.org' },
  { id: 'losambo', nom: 'Losambo', site: 'https://losambo.jlnmission.org' },
];

export const VERSETS = {
  jean: ['Cette lumière était la véritable lumière, qui, en venant dans le monde, éclaire tout homme.', 'Jean 1.9'],
  esaie: ['Lève-toi, sois éclairée, car ta lumière arrive', 'Ésaïe 60.1'],
};

// Fiche lue par Google, sur la page d'accueil.
export const FICHE = {
  '@context': 'https://schema.org',
  '@type': 'Church',
  name: 'Mission Jésus Lumière des Nations (JLN Mission)',
  alternateName: 'JLN Mission',
  url: ADRESSE,
  logo: `${ADRESSE}/assets/img/favicon.svg`,
  telephone: '+243 999 964 995',
  sameAs: [
    'https://www.facebook.com/pasteurlevi',
    'https://www.facebook.com/terresacree.jln',
    'https://www.youtube.com/@terresacreetv-canalmission',
    'https://www.instagram.com/levi_kongolo/',
    'https://www.tiktok.com/@levikongolo.officiel',
  ],
  areaServed: ['Kinshasa', 'Lubumbashi', 'Mbanza-Ngungu', 'Brazzaville', 'Paris'],
};
