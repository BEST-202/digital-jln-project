{
  // Une photo touchée s'ouvre en grand, entière. Sans script, le lien ouvre l'image.
  const vue = document.createElement('dialog');
  vue.className = 'visionneuse';
  vue.setAttribute('aria-label', 'Photo en grand');
  vue.innerHTML = '<button type="button" class="fermer">Fermer</button><img alt=""><p aria-live="polite"></p><div class="tourner"><button type="button">Photo précédente</button><button type="button">Photo suivante</button></div>';
  document.body.append(vue);
  const [avant, apres] = vue.querySelectorAll('.tourner button');
  let photos = [], place = 0;

  const montrer = i => {
    place = (i + photos.length) % photos.length;
    const { alt } = photos[place].querySelector('img');
    vue.querySelector('img').src = photos[place].href;
    vue.querySelector('img').alt = alt;
    vue.querySelector('p').textContent = alt;
  };
  // La photo passe de la galerie au grand format, et retour. Sinon, l'ouverture est immédiate.
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  const grande = vue.querySelector('img');
  const passer = async (de, vers, changer) => {
    if (calme.matches || !document.startViewTransition) return changer();
    const page = document.documentElement;
    page.classList.add('photo-ouvre');
    de.style.viewTransitionName = 'photo';
    const passage = document.startViewTransition(async () => {
      de.style.viewTransitionName = '';
      changer();
      const but = vers();
      if (but) but.style.viewTransitionName = 'photo';
      if (vue.open) await grande.decode().catch(() => {});
    });
    await passage.finished.catch(() => {});
    page.classList.remove('photo-ouvre');
    for (const img of [grande, ...photos.map(p => p.querySelector('img'))]) img.style.viewTransitionName = '';
  };
  const fermer = () => passer(grande, () => {
    const img = photos[place].querySelector('img'), r = img.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight ? img : null;
  }, () => vue.close());
  const tourner = sens => {
    if (photos.length < 2) return;
    montrer(place + sens);
    if (!calme.matches) grande.animate([{ opacity: 0, transform: `translateX(${sens * 32}px)` }, {}], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };

  document.addEventListener('click', e => {
    const lien = e.target.closest('.galerie a');
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || !vue.showModal) return;
    e.preventDefault();
    photos = [...lien.closest('.galerie').querySelectorAll('a')];
    vue.querySelector('.tourner').hidden = photos.length < 2;
    passer(lien.querySelector('img'), () => grande, () => { montrer(photos.indexOf(lien)); vue.showModal(); });
  });
  avant.addEventListener('click', () => tourner(-1));
  apres.addEventListener('click', () => tourner(1));
  vue.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') tourner(-1);
    if (e.key === 'ArrowRight') tourner(1);
  });
  // Au doigt, on passe d'une photo à l'autre en glissant.
  let depart = null;
  vue.addEventListener('pointerdown', e => { depart = e.pointerType === 'mouse' || !e.isPrimary ? null : e.clientX; });
  vue.addEventListener('pointerup', e => {
    if (depart !== null && Math.abs(e.clientX - depart) > 50) tourner(e.clientX < depart ? 1 : -1);
    depart = null;
  });
  vue.addEventListener('pointercancel', () => { depart = null; });
  vue.querySelector('.fermer').addEventListener('click', fermer);
  vue.addEventListener('cancel', e => { e.preventDefault(); fermer(); });
  vue.addEventListener('click', e => { if (e.target === vue) fermer(); });

  // Un grand album montre d'abord sept photos. Sur téléphone, il se fait glisser : tout y est déjà.
  for (const album of document.querySelectorAll('.album .galerie')) {
    const nombre = album.children.length;
    if (nombre < 9) continue;
    album.classList.add('courte');
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'bouton toutes';
    bouton.textContent = `Voir les ${nombre} photos`;
    bouton.addEventListener('click', () => {
      album.classList.remove('courte');
      bouton.remove();
      album.children[7].querySelector('a').focus({ preventScroll: true });
    });
    album.after(bouton);
  }
}
