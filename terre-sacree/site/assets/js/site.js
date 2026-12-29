{
  // Sans ce fichier, les pages restent complètes : les vidéos s'ouvrent sur YouTube
  // et les horaires sont écrits dans la page.
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tous = (s, d = document) => [...d.querySelectorAll(s)];
  const haut = document.querySelector('.haut'), parcours = document.querySelector('.parcours');

  let prevu = false;
  function suivre() {
    prevu = false;
    haut.classList.toggle('bas', scrollY > 30);
    if (parcours && !calme) {
      const r = parcours.getBoundingClientRect();
      parcours.style.setProperty('--plein', Math.min(1, Math.max(0, (innerHeight * .7 - r.top) / r.height)));
    }
  }
  addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(suivre); } }, { passive: true });
  addEventListener('resize', suivre);
  suivre();

  // L'heure de Kinshasa, où que soit le visiteur (une heure d'avance sur le temps universel, sans heure d'été).
  const la = new Date(Date.now() + 36e5), jour = la.getUTCDay(), heure = la.getUTCHours() + la.getUTCMinutes() / 60;
  tous(`[data-jour="${jour}"]`).forEach(e => e.classList.add('jour'));

  // Le prochain culte, à l'accueil. Les horaires sont aussi écrits dans cultes.html.
  const CULTES = [[0, 9, 12, 'Culte des Découvertes', 'dimanche'], [3, 17, 19, 'Culte d’Impact', 'mercredi']];
  const prochain = document.querySelector('[data-prochain]');
  if (prochain) {
    const [d, c] = CULTES.map(c => { let d = (c[0] - jour + 7) % 7; if (!d && heure >= c[2]) d = 7; return [d, c]; }).sort((a, b) => a[0] - b[0])[0];
    const direct = !d && heure >= c[1];
    prochain.querySelector('span').textContent = direct ? 'En ce moment à Kinshasa' : 'Prochain culte à Kinshasa';
    prochain.querySelector('b').textContent = direct ? `${c[3]}, jusqu’à ${c[2]}\u00a0h` : `${c[3]}, ${d === 0 ? 'aujourd’hui' : d === 1 ? 'demain' : c[4]} à ${c[1]}\u00a0h`;
  }

  // S.A.C.R.É.E. : une lettre ouverte à la fois.
  const lettres = tous('.lettres li');
  const ouvrir = li => lettres.forEach(l => {
    l.classList.toggle('la', l === li);
    l.querySelector('button').setAttribute('aria-expanded', l === li);
  });
  for (const li of lettres) {
    li.addEventListener('click', () => ouvrir(li));
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') ouvrir(li); });
    li.querySelector('button').addEventListener('focus', () => ouvrir(li));
  }

  // Le logo : montrer la partie choisie.
  const logo = document.querySelector('.grand-logo');
  for (const li of tous('.parties li')) {
    const b = li.querySelector('button'), p = li.dataset.partie;
    b.setAttribute('aria-pressed', 'false');
    let fixe = false;
    const montrer = oui => { if (oui) logo.dataset.partie = p; else delete logo.dataset.partie; };
    b.addEventListener('click', () => {
      fixe = b.getAttribute('aria-pressed') !== 'true';
      tous('.parties button').forEach(x => x.setAttribute('aria-pressed', x === b && fixe));
      montrer(fixe);
    });
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') montrer(true); });
    li.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      const choisi = document.querySelector('.parties [aria-pressed=true]');
      if (choisi) logo.dataset.partie = choisi.parentElement.dataset.partie; else montrer(false);
    });
  }

  // Les vidéos se lisent dans la page, et YouTube n'est chargé qu'au clic.
  for (const v of tous('.video')) {
    v.querySelector('a').addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1&rel=0`;
      f.title = v.querySelector('b').textContent;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      e.currentTarget.replaceWith(f);
      f.focus();
    });
  }

  // Ce qui est sous l'écran se dévoile une fois, à l'arrivée.
  if (!calme) {
    const guetteur = new IntersectionObserver(entrees => {
      for (const { isIntersecting, target } of entrees) {
        if (!isIntersecting) continue;
        guetteur.unobserve(target);
        target.classList.add('montre');
        target.classList.remove('cache');
      }
    }, { rootMargin: '0px 0px -8%' });
    for (const e of tous('.bloc h2, .vue, .portes li, .marches li, .devise span, .histoire li, .video, .pasteurs li, .rythmes div, .lignes div')) {
      if (e.getBoundingClientRect().top < innerHeight) continue;
      e.style.setProperty('--d', `${e.matches('li, .devise span, .rythmes div') ? [...e.parentElement.children].indexOf(e) % 5 * .08 : 0}s`);
      e.classList.add('cache');
      guetteur.observe(e);
    }
  }
}
