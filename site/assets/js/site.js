{
  // Menu sur téléphone. Sans script, les liens restent affichés sous le nom.
  const haut = document.querySelector('.haut');
  const bascule = haut.querySelector('.bascule');
  const ouvrir = oui => {
    haut.classList.toggle('ouvert', oui);
    bascule.setAttribute('aria-expanded', oui);
    // Sur téléphone, le groupe de la page ouverte est déjà déplié.
    groupes.forEach(g => deplier(g, oui && g.classList.contains('ici')));
  };
  const groupes = [...haut.querySelectorAll('.groupe')];
  const large = matchMedia('(min-width:1024px)');
  const deplier = (groupe, oui) => {
    groupe.classList.toggle('deplie', oui);
    groupe.firstElementChild.setAttribute('aria-expanded', oui);
  };
  for (const g of groupes) {
    // À la souris, le groupe s'ouvre au survol ; au doigt et au clavier, à l'appui.
    let survol = 0;
    const souris = e => e.pointerType === 'mouse' && large.matches;
    g.addEventListener('pointerenter', e => { if (souris(e)) { survol = Date.now(); groupes.forEach(a => deplier(a, a === g)); } });
    g.addEventListener('pointerleave', e => { if (souris(e)) deplier(g, false); });
    g.firstElementChild.addEventListener('click', () => {
      if (Date.now() - survol < 600) return; // le survol vient juste de l'ouvrir
      const oui = !g.classList.contains('deplie');
      groupes.forEach(a => deplier(a, a === g && oui));
    });
    g.addEventListener('focusout', e => { if (large.matches && e.relatedTarget && !g.contains(e.relatedTarget)) deplier(g, false); });
  }
  // L'en-tête est posé sur la photo, puis devient blanc dès qu'on descend.
  if (document.body.classList.contains('vitrine')) {
    const poser = () => haut.classList.toggle('pose', scrollY > 40);
    addEventListener('scroll', poser, { passive: true });
    poser();
  }
  haut.querySelectorAll('.pages>*').forEach((a, i) => a.style.setProperty('--n', i));
  haut.classList.add('pret');
  bascule.addEventListener('click', () => ouvrir(!haut.classList.contains('ouvert')));
  haut.querySelector('.pages').addEventListener('click', e => { if (e.target.closest('a')) ouvrir(false); });
  document.addEventListener('pointerdown', e => { if (!haut.contains(e.target)) ouvrir(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const deplie = large.matches && groupes.find(g => g.classList.contains('deplie'));
    if (deplie) {
      if (deplie.contains(document.activeElement)) deplie.firstElementChild.focus();
      return deplier(deplie, false);
    }
    if (!haut.classList.contains('ouvert')) return;
    ouvrir(false);
    bascule.focus();
  });
}

// Les blocs apparaissent au défilement.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const tous = s => [...document.querySelectorAll(s)];
  const loin = el => el.getBoundingClientRect().top > innerHeight * .92;
  const guetter = (marge, agir) => {
    const io = new IntersectionObserver(vus => {
      for (const v of vus) if (v.isIntersecting || v.boundingClientRect.top < 0) { agir(v.target); io.unobserve(v.target); }
    }, { rootMargin: `0px 0px ${marge} 0px` });
    return io;
  };
  const montrer = guetter('-8%', el => el.classList.remove('cache'));
  const eclairer = guetter('-38%', el => el.classList.remove('eteint'));

  for (const el of tous('main h2:not(.semainier h2), .valeurs li, .dates li, .lignes li, blockquote:not(.verset)')) if (loin(el)) {
    el.classList.add('r', 'cache');
    montrer.observe(el);
  }
  // On observe le cadre et non la photo : une image entièrement masquée n'est jamais « visible ».
  tous('.equipe li, .fondateurs li').forEach(li => {
    const photo = li.querySelector('img');
    if (!loin(li)) return;
    photo.classList.add('volet', 'cache');
    photo.style.setProperty('--n', [...li.parentNode.children].indexOf(li));
    const io = guetter('-12%', () => photo.classList.remove('cache'));
    io.observe(li);
  });
  // Cartes, photos et logos : ceux qui arrivent ensemble se suivent de près.
  const lots = new IntersectionObserver(vus => {
    vus.filter(v => v.isIntersecting || v.boundingClientRect.top < 0).forEach((v, i) => {
      v.target.style.setProperty('--n', Math.min(i, 6));
      v.target.classList.remove('cache');
      lots.unobserve(v.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  for (const el of tous('.album .videos li, .galerie li, .logos li, .cases > *')) if (loin(el)) {
    el.classList.add('r', 'cache');
    lots.observe(el);
  }
  for (const el of tous('.elan p')) if (loin(el)) { el.classList.add('eteint'); eclairer.observe(el); }
}
