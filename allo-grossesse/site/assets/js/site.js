{
  // L'en-tête est posé sur l'ouverture, puis devient blanc dès qu'on descend.
  const haut = document.querySelector('.haut');
  const bascule = haut.querySelector('.bascule');
  const poser = () => haut.classList.toggle('pose', scrollY > 40 && !haut.classList.contains('ouvert'));
  addEventListener('scroll', poser, { passive: true });

  // Menu sur téléphone
  const ouvrir = oui => {
    haut.classList.toggle('ouvert', oui);
    bascule.setAttribute('aria-expanded', oui);
    document.documentElement.style.overflow = oui ? 'hidden' : '';
    for (const bloc of document.querySelectorAll('main, .pied')) bloc.inert = oui;
    poser();
  };
  bascule.addEventListener('click', () => ouvrir(!haut.classList.contains('ouvert')));
  haut.querySelector('nav').addEventListener('click', e => { if (e.target.closest('a')) ouvrir(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !haut.classList.contains('ouvert')) return;
    ouvrir(false);
    bascule.focus();
  });
  matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) ouvrir(false); });
  poser();
}

// Les blocs apparaissent au défilement.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(vus => {
    vus.filter(v => v.isIntersecting || v.boundingClientRect.top < 0).forEach((v, i) => {
      v.target.style.setProperty('--n', Math.min(i, 4));
      v.target.classList.remove('cache');
      io.unobserve(v.target);
      setTimeout(() => v.target.classList.remove('r'), 1400); // rend au bloc ses propres transitions
    });
  }, { rootMargin: '0px 0px -7% 0px' });
  for (const el of document.querySelectorAll('main h2, .elan .grand, .chemins li, .phare, .file li, .livres li, .lignes li p, .appel .grand')) {
    if (el.getBoundingClientRect().top < innerHeight * .93) continue;
    el.classList.add('r', 'cache');
    io.observe(el);
  }
}
