{
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const haut = document.querySelector('.haut');
  const entrer = document.querySelector('.entrer');
  const dire = document.querySelector('.dire');
  const borne = x => Math.min(1, Math.max(0, x));

  // Le menu du téléphone se ferme quand on choisit une partie de la même page.
  const menu = document.getElementById('menu');
  menu.addEventListener('click', e => { if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover(); });

  let mots = [];
  if (dire && !calme) {
    // Chaque mot de la présentation s'éclaire quand on descend.
    dire.innerHTML = dire.textContent.trim().split(/ +/).map(m => `<span class="mot">${m}</span>`).join(' ');
    dire.classList.add('eteint');
    mots = [...dire.children];
  }
  if (entrer && !calme) document.documentElement.classList.add('bouge');

  function suivre() {
    haut.classList.toggle('bas', scrollY > 40);
    if (calme) return;
    if (mots.length) {
      const r = dire.getBoundingClientRect();
      const n = borne((innerHeight * .85 - r.top) / (r.height + innerHeight * .3)) * mots.length;
      mots.forEach((m, i) => m.classList.toggle('vu', i < n));
    }
    if (entrer) {
      const r = entrer.getBoundingClientRect();
      const a = borne((innerHeight * .6 - r.top) / (innerHeight * 1.3));
      const p = a * a * (3 - 2 * a);
      entrer.style.setProperty('--p', p.toFixed(4));
      entrer.style.setProperty('--t', borne((p - .55) / .4).toFixed(3));
    }
  }
  let prevu = false;
  const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(() => { prevu = false; suivre(); }); } };
  addEventListener('scroll', demander, { passive: true });
  addEventListener('resize', demander);
  suivre();

  // Sur grand écran, une seule maison suit la lecture et change de photo.
  const actions = document.querySelector('.actions');
  if (actions) {
    const articles = [...actions.querySelectorAll('article')];
    const fenetre = document.createElement('div');
    fenetre.className = 'fenetre';
    fenetre.setAttribute('aria-hidden', 'true');
    fenetre.innerHTML = '<div class="maison"></div>';
    const vues = articles.map((a, i) => {
      const img = a.querySelector('img').cloneNode();
      img.alt = ''; img.loading = 'eager';
      img.style.zIndex = i;
      if (!i) img.className = 'la';
      fenetre.firstChild.append(img);
      return img;
    });
    actions.append(fenetre);
    actions.classList.add('suivi');
    const o = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const n = articles.indexOf(e.target); vues.forEach((v, i) => v.classList.toggle('la', i <= n)); }
    }), { rootMargin: '-50% 0px -50% 0px' });
    articles.forEach(a => o.observe(a));
  }

  if (!calme) {
    const o = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('montre');
      e.target.classList.remove('cache');
      o.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.aupres > img, .aupres li, .rang, .facons li, .argent > *').forEach(x => {
      if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('cache'); o.observe(x); }
    });
  }
}
