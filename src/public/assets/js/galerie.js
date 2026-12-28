{
  // Prédications : filtres, recherche, puis les vidéos douze par douze.
  const PAS = 12;
  const partie = document.querySelector('.videotheque');
  const cartes = [...partie.querySelectorAll('.videos li')];
  const boutons = [...partie.querySelectorAll('[data-filtre]')];
  const champ = partie.querySelector('input');
  const plus = partie.querySelector('.plus');
  const compte = partie.querySelector('.compte');
  const simple = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'').toLowerCase();
  const textes = cartes.map(c => simple([...c.querySelectorAll('span, b, time')].map(e => e.textContent).join(' ')));
  let filtre = '', limite = PAS;

  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  const DOUX = 'cubic-bezier(.2,.8,.2,1)';

  // Les vidéos gardées glissent vers leur nouvelle place ; les nouvelles apparaissent.
  const ranger = changer => {
    if (calme.matches || !partie.animate) return changer();
    const lieu = new Map(cartes.filter(c => !c.hidden).map(c => [c, c.getBoundingClientRect()]));
    changer();
    let rang = 0;
    const gestes = [];
    for (const c of cartes) {
      if (c.hidden) continue;
      const r = c.getBoundingClientRect(), a = lieu.get(c);
      if (r.top > innerHeight || r.bottom < 0) continue; // hors de l'écran : rien à animer
      if (!a) gestes.push([c, [{ opacity: 0, transform: 'translateY(12px)' }, {}], { duration: 320, delay: Math.min(rang++, 8) * 30, easing: DOUX, fill: 'backwards' }]);
      else if (a.left !== r.left || a.top !== r.top) gestes.push([c, [{ transform: `translate(${a.left - r.left}px,${a.top - r.top}px)` }, {}], { duration: 380, easing: DOUX }]);
    }
    for (const [c, etapes, reglages] of gestes) c.animate(etapes, reglages);
  };

  const trier = () => {
    const mots = simple(champ.value).split(/\s+/).filter(Boolean);
    let total = 0;
    cartes.forEach((carte, i) => {
      const oui = (!filtre || carte.dataset.filtres.split(' ').includes(filtre)) && mots.every(m => textes[i].includes(m));
      carte.hidden = !oui || ++total > limite;
    });
    for (const b of boutons) b.setAttribute('aria-pressed', b.dataset.filtre === filtre);
    compte.textContent = total ? `${total} vidéo${total > 1 ? 's' : ''}` : 'Aucune vidéo ne correspond. Essayez un autre mot ou un autre programme.';
    plus.hidden = total <= limite;
  };
  const afficher = () => ranger(trier);
  const choisir = f => { filtre = f; limite = PAS; afficher(); };
  // L'adresse garde le filtre : predications.html#matondo ouvre les vidéos de Matondo.
  const lireAdresse = () => {
    const f = location.hash.slice(1);
    if (!boutons.some(b => b.dataset.filtre === f)) return;
    choisir(f);
    if (f) partie.scrollIntoView();
  };

  for (const b of boutons) b.addEventListener('click', () => {
    choisir(b.dataset.filtre);
    history.replaceState(null, '', b.dataset.filtre ? `#${b.dataset.filtre}` : location.pathname);
  });
  champ.addEventListener('input', () => { limite = PAS; afficher(); });
  plus.addEventListener('click', () => {
    const premiere = cartes.filter(c => !c.hidden).length;
    limite += PAS;
    afficher();
    cartes.filter(c => !c.hidden)[premiere].querySelector('a').focus({ preventScroll: true });
  });
  addEventListener('hashchange', lireAdresse);
  partie.querySelector('.tri').hidden = false;
  trier();
  lireAdresse();
}
