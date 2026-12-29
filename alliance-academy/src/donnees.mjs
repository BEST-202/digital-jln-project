// Tout ce qui peut changer : adresses, numéros, manuels, cours et équipe.

export const PLATEFORME = 'https://aa.jlnmission.org'; // là où l'on s'inscrit et suit les cours
export const INSCRIPTION = `${PLATEFORME}/sign_up`;
export const CONNEXION = `${PLATEFORME}/login`;
export const TELEPHONE = ['+243820880909', '+243 820 880 909']; // affiché sur la plateforme
export const WHATSAPP = '243999964995'; // JLN Mission, comme sur jlnmission.org

// Textes et titres : rubriques « Alliance Academy » et « Formation » de missionjln.org.
export const FORMATIONS = [
  {
    id: 'chretienne', nom: 'Formation chrétienne', photo: 'enseignement',
    texte: 'Approfondir les fondements de la foi et apprendre à vivre en disciple de Jésus-Christ.',
    eventail: ['classe-de-la-vie-chretienne', 'classe-du-salut', 'classe-de-bapteme', 'fondement-du-disciple'],
    manuels: [
      ['classe-du-salut', 'Classe du salut', 'Les fondements du salut.'],
      ['classe-de-bapteme', 'Classe de baptême', 'La préparation au baptême.'],
      ['classe-d-affranchissement', 'Classe d’affranchissement', 'L’affranchissement chrétien.'],
      ['classe-de-la-delivrance', 'Classe de la délivrance', 'Un enseignement sur la délivrance.'],
      ['classe-des-membres', 'Classe des membres', 'L’intégration à la vie de l’Église.'],
      ['classe-de-la-vie-chretienne', 'Classe de la vie chrétienne', 'Des repères pour vivre sa foi au quotidien.'],
      ['fondement-du-disciple', 'Fondement du disciple', 'Les fondements de la vie du disciple.'],
      ['faiseur-de-disciple-manuel-de-l-enseignant', 'Faiseur de disciple', 'Le manuel de l’enseignant.'],
      ['confession-de-foi', 'La confession de foi', 'Les convictions doctrinales.'],
      ['ecole-biblique-des-hommes-sacres', 'École biblique des Hommes Sacrés', 'La formation biblique des hommes.'],
      ['ecole-biblique-des-femmes-sacrees', 'École biblique des Femmes Sacrées', 'La formation biblique des femmes.'],
      ['ecole-biblique-des-jeunes-sacres', 'École biblique des Jeunes Sacrés', 'La formation biblique des jeunes.'],
    ],
  },
  {
    id: 'ministerielle', nom: 'Formation ministérielle',
    texte: 'Préparer les ouvriers, les anciens, les diacres, les bergers et les ministres à leurs responsabilités.',
    eventail: ['les-ouvriers', 'les-bergers', 'les-diacres', 'les-ministres'],
    manuels: [
      ['les-ouvriers', 'Les ouvriers', 'Pour ceux qui s’engagent dans le service.'],
      ['les-diacres', 'Les diacres', 'Appel, caractère, service et éthique.'],
      ['les-anciens', 'Les anciens', 'Appel, caractère, mission et éthique.'],
      ['les-bergers', 'Les bergers', 'L’accompagnement et les responsabilités des bergers.'],
      ['les-ministres', 'Les ministres de Dieu', 'Appelé, formé et envoyé pour servir la Parole.'],
    ],
  },
  {
    id: 'administrative', nom: 'Formation administrative',
    texte: 'Étudier les principes de gouvernance et d’organisation de l’Église, à partir du patrimoine administratif de l’Apôtre Levi Kongolo.',
    eventail: ['cpad-conseil-des-pasteurs-anciens-et-diacres', 'la-coordination-service', 'la-coordination-des-formations', 'l-administration-de-l-eglise'],
    manuels: [
      ['l-administration-de-l-eglise', 'L’administration dans l’Église', 'L’organisation et la gouvernance de l’Église.'],
      ['la-coordination-de-la-vie-de-l-ame', 'La coordination de la vie de l’âme', 'L’accueil et l’accompagnement spirituel.'],
      ['la-coordination-de-la-vie-sociale-et-famille', 'La coordination de la vie sociale et famille', 'La vie communautaire et familiale.'],
      ['la-coordination-service', 'La coordination service', 'L’organisation des services.'],
      ['la-coordination-operation-et-event', 'La coordination opération et event', 'Les activités et les moyens.'],
      ['la-coordination-des-formations', 'La coordination des formations', 'L’organisation des parcours de formation.'],
      ['cpad-conseil-des-pasteurs-anciens-et-diacres', 'CPAD', 'Le Conseil des pasteurs, anciens et diacres.'],
    ],
  },
  {
    id: 'ethique', nom: 'Éthique et personnalité',
    texte: 'Cultiver une conduite responsable et une personnalité conforme aux exigences du service de Dieu.',
    eventail: ['tronc-commun-jln-charte-de-personnalite-et-co'],
    manuels: [
      ['tronc-commun-jln-charte-de-personnalite-et-co', 'Tronc commun JLN', 'Charte de personnalité, code d’éthique et de déontologie.'],
    ],
  },
];

// Matières du Bachelor en théologie relevées sur la plateforme le 29 décembre 2026.
// Seule « La prière d'intercession » y avait des leçons.
export const MATIERES = [
  ['Étude de base de la Bible I : Ancien Testament', [
    'L’organisation et la structure de l’Ancien Testament', 'Les différentes périodes de l’histoire biblique', 'Les alliances conclues par Dieu avec son peuple', 'Les prophéties annonçant le Messie', 'Les liens entre l’Ancien et le Nouveau Testament']],
  ['Étude de base de la Bible II : Nouveau Testament'],
  ['Développer une vision biblique du monde'],
  ['Les tactiques de l’enseignement', [
    'Les fondements bibliques de l’enseignement chrétien', 'Les qualités spirituelles d’un enseignant biblique', 'Les méthodes de préparation d’un enseignement', 'Les erreurs à éviter dans l’enseignement des Écritures', 'Comment transmettre fidèlement la saine doctrine']],
  ['Les principes du pouvoir', [
    'Les fondements bibliques de la puissance spirituelle', 'Le rôle du Saint-Esprit', 'Les dons spirituels et leur exercice biblique', 'Le discernement spirituel dans le ministère', 'Les principes d’un ministère équilibré, centré sur Christ']],
  ['Les méthodologies de la multiplication', [
    'La différence entre croissance et multiplication', 'Le modèle de Jésus dans la formation des disciples', 'La formation de nouveaux responsables', 'Les méthodes bibliques d’implantation d’Églises', 'La transmission de la vision et des valeurs du Royaume']],
  ['L’évangélisation comme le levain', [
    'Le modèle missionnaire de Jésus-Christ', 'L’évangélisation comme style de vie', 'Les principes du témoignage personnel', 'Le suivi et l’intégration des nouveaux croyants', 'Comment former des disciples à partir des nouveaux convertis']],
  ['La bataille pour le corps'],
  ['Les principes bibliques de la gestion'],
  ['Les principes de l’analyse environnementale'],
];

export const EQUIPE = [
  ['Apôtre Levi Kongolo Kazadi', 'Fondateur', 'levi', 640, 800],
  ['Pasteur Grace Tshiashala', 'Formateur biblique', 'grace', 640, 800],
  ['Pasteur Maurice Banza', 'Formateur biblique', 'maurice', 480, 600, '#726d6f'],
  ['Pasteur Pepitho Longolamayi', 'Formateur biblique', null],
];
