// Ce que toutes les pages partagent : menu, versets du pied de page, adresse du site.
export const ADRESSE = 'https://www.jlnmission.org';

// `maintenance` : page qui reste ouverte quand le mode maintenance est activé (voir public/.htaccess).
// `groupe` : les pages d'un même groupe se rangent sous un seul nom du menu ; elles doivent se suivre ici.
export const MENU = [
  { fichier: 'index.html', nom: 'Accueil', icone: 'house', maintenance: true, accueil: true },
  { fichier: 'qui-sommes-nous.html', nom: 'Qui sommes-nous', icone: 'people-group', maintenance: true, groupe: 'La mission' },
  { fichier: 'eglises.html', nom: 'Nos églises', icone: 'church', groupe: 'La mission' },
  { fichier: 'oeuvres.html', nom: 'Nos œuvres', icone: 'handshake-angle', groupe: 'La mission' },
  { fichier: 'agenda.html', nom: 'Agenda', icone: 'calendar-days', groupe: 'Cultes et messages' },
  { fichier: 'predications.html', nom: 'Prédications', icone: 'circle-play', groupe: 'Cultes et messages' },
  { fichier: 'evenements.html', nom: 'Événements', icone: 'images', groupe: 'Cultes et messages' },
  { fichier: 'soutenir.html', nom: 'Soutenir', icone: 'hand-holding-heart' },
  { fichier: 'contact.html', nom: 'Contact', icone: 'envelope', maintenance: true, bouton: true },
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
  ],
  areaServed: ['Kinshasa', 'Lubumbashi', 'Mbanza-Ngungu', 'Brazzaville', 'Paris'],
};
