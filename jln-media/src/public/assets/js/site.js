const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const un = (s, d = document) => d.querySelector(s);
const tous = (s, d = document) => [...d.querySelectorAll(s)];

// En-tête : transparent sur l'image d'ouverture, plein dès qu'on descend. Menu plein écran sur téléphone.
{
  const haut = un('.haut'), bascule = un('.bascule');
  const poser = () => haut.classList.toggle('pose', scrollY > 30);
  addEventListener('scroll', poser, { passive: true });
  poser();
  const ouvrir = oui => {
    haut.classList.toggle('ouvert', oui);
    bascule.setAttribute('aria-expanded', oui);
    document.documentElement.style.overflow = oui ? 'hidden' : '';
    for (const bloc of tous('main, .pied')) bloc.inert = oui;
  };
  bascule.addEventListener('click', () => ouvrir(!haut.classList.contains('ouvert')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && haut.classList.contains('ouvert')) { ouvrir(false); bascule.focus(); }
  });
  matchMedia('(min-width:821px)').addEventListener('change', e => { if (e.matches) ouvrir(false); });
}

// Lecteur : la vidéo se lance dans la page. Rien n'est demandé à YouTube avant le clic.
// Sans script, ou avec Ctrl + clic, le lien ouvre YouTube.
const lecteur = document.createElement('dialog');
lecteur.className = 'lecteur';
lecteur.setAttribute('aria-labelledby', 'titre-lecteur');
lecteur.innerHTML = '<div class="barre"><p id="titre-lecteur"></p><button class="fermer" type="button" aria-label="Fermer"></button></div><div class="cadre"></div><a target="_blank" rel="noopener">Ouvrir dans YouTube</a>';
document.body.append(lecteur);
{
  const cadre = un('.cadre', lecteur);
  let vignette;
  document.addEventListener('click', e => {
    const lien = e.target.closest('a[href*="youtube.com/watch?v="], a[href*="youtube.com/shorts/"]');
    if (!lien || lecteur.contains(lien) || e.ctrlKey || e.metaKey || e.shiftKey || !lecteur.showModal) return;
    e.preventDefault();
    const url = new URL(lien.href);
    const court = url.pathname.startsWith('/shorts/');
    const id = court ? url.pathname.split('/')[2] : url.searchParams.get('v');
    const titre = lien.dataset.titre || un('b', lien).textContent;
    const video = document.createElement('iframe');
    video.title = titre;
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.allowFullscreen = true;
    // YouTube refuse la lecture (erreur 153) s'il ne sait pas quel site l'affiche.
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    video.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&hl=fr`;
    vignette = (un('img', lien) || un('.ecran img:not([hidden])'))?.src;
    un('p', lecteur).textContent = titre;
    un('a', lecteur).href = lien.href;
    lecteur.classList.toggle('debout', court);
    cadre.replaceChildren(video);
    lecteur.showModal();
  });
  un('.fermer', lecteur).addEventListener('click', () => lecteur.close());
  lecteur.addEventListener('click', e => { if (e.target === lecteur) lecteur.close(); });
  lecteur.addEventListener('close', () => cadre.replaceChildren()); // retirer le cadre arrête le son
  // Là où les cadres extérieurs sont interdits, comme dans un aperçu, on le dit.
  document.addEventListener('securitypolicyviolation', e => {
    if (!lecteur.open || !/^(frame|child|default)-src/.test(e.effectiveDirective)) return;
    const refus = document.createElement('p');
    refus.className = 'refus';
    refus.textContent = 'L’aperçu bloque la lecture. Elle se fera ici une fois le site en ligne.';
    if (vignette) cadre.style.setProperty('--image', `url("${vignette}")`);
    cadre.replaceChildren(refus);
  });
}

// Écran d'ouverture : chaque nom de programme change l'image et la vidéo à lancer.
const tele = un('.tele');
if (tele) {
  const images = tous('.ecran img', tele), fiches = tous('.fiche', tele), chaines = tous('.chaines button', tele);
  const piste = un('.chaines', tele), pause = un('.pause', tele);
  let ici = 0, minuteur, sortie, arret = calme;
  const passer = n => {
    if (n === ici) return;
    const avant = images[ici];
    clearTimeout(sortie);
    images.forEach((img, i) => { img.hidden = i !== n && i !== ici; img.className = ''; });
    images[n].loading = 'eager';
    images[n].className = 'entre';
    sortie = setTimeout(() => { avant.hidden = true; images[n].className = ''; }, calme ? 0 : 900);
    fiches.forEach((f, i) => { f.hidden = i !== n; });
    chaines.forEach((c, i) => c.setAttribute('aria-pressed', i === n));
    const c = chaines[n].parentElement;
    piste.scrollTo({ left: c.offsetLeft - 20, behavior: calme ? 'auto' : 'smooth' });
    ici = n;
  };
  const tourner = () => {
    clearInterval(minuteur);
    tele.classList.toggle('tourne', !arret);
    pause.setAttribute('aria-label', arret ? 'Relancer le défilement' : 'Arrêter le défilement');
    if (!arret) minuteur = setInterval(() => {
      if (!lecteur.open && !document.hidden && scrollY < innerHeight * .6 && !tele.querySelector('.fiche:hover, .fiche:focus-visible')) passer((ici + 1) % images.length);
    }, 6000);
  };
  chaines.forEach((c, i) => c.addEventListener('click', () => { arret = true; tourner(); passer(i); }));
  pause.addEventListener('click', () => { arret = !arret; tourner(); });
  piste.addEventListener('keydown', e => {
    const pas = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!pas) return;
    e.preventDefault();
    const n = (ici + pas + images.length) % images.length;
    chaines[n].click();
    chaines[n].focus({ preventScroll: true });
  });
  // Glisser du doigt sur l'image change aussi de programme.
  let x, y;
  tele.addEventListener('touchstart', e => { x = e.target.closest('.zappe') ? null : e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  tele.addEventListener('touchend', e => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) chaines[(ici + (dx < 0 ? 1 : -1) + images.length) % images.length].click();
  });
  tourner();
}

// Rangées : flèches pour avancer et reculer
for (const piste of tous('.piste')) {
  const boutons = document.createElement('div');
  boutons.className = 'fleches';
  for (const [sens, nom] of [[-1, 'Précédentes'], [1, 'Suivantes']]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'rond';
    b.setAttribute('aria-label', nom);
    b.innerHTML = '<svg aria-hidden="true"><use href="#i-fleche"/></svg>';
    b.addEventListener('click', () => piste.scrollBy({ left: sens * piste.clientWidth * .8, behavior: calme ? 'auto' : 'smooth' }));
    boutons.append(b);
  }
  un('.entete', piste.parentElement).append(boutons);
  const etat = () => {
    boutons.hidden = piste.scrollWidth <= piste.clientWidth + 4;
    boutons.children[0].disabled = piste.scrollLeft < 8;
    boutons.children[1].disabled = piste.scrollLeft + piste.clientWidth > piste.scrollWidth - 8;
  };
  piste.addEventListener('scroll', etat, { passive: true });
  new ResizeObserver(etat).observe(piste);
}

// Page Vidéos : recherche, filtres, et affichage par groupes. videos.html#matondo ouvre le filtre Matondo.
const tri = un('.tri');
if (tri) {
  tri.hidden = false;
  const simple = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
  const cartes = tous('.grille li').map(li => ({ li, f: li.dataset.f.split(' '), t: simple(un('a', li).innerText || li.textContent) }));
  const champ = un('#chercher'), boutons = tous('.filtres button'), plus = un('.plus'), compte = un('.compte');
  let filtre = '', vues = 24;
  const montrer = () => {
    const mots = simple(champ.value).split(/\s+/).filter(Boolean);
    const bonnes = cartes.filter(c => (!filtre || c.f.includes(filtre)) && mots.every(m => c.t.includes(m)));
    const visibles = new Set(bonnes.slice(0, vues));
    for (const c of cartes) c.li.hidden = !visibles.has(c);
    plus.hidden = bonnes.length <= vues;
    compte.textContent = bonnes.length ? `${bonnes.length} vidéo${bonnes.length > 1 ? 's' : ''}` : 'Aucune vidéo ne correspond. Essayez un autre mot.';
  };
  const choisir = f => {
    filtre = f;
    vues = 24;
    for (const b of boutons) b.setAttribute('aria-pressed', b.value === f);
    montrer();
  };
  for (const b of boutons) b.addEventListener('click', () => { history.replaceState(null, '', b.value ? '#' + b.value : location.pathname); choisir(b.value); });
  champ.addEventListener('input', () => { vues = 24; montrer(); });
  plus.addEventListener('click', () => {
    const suivante = cartes.filter(c => !c.li.hidden).length;
    vues += 24;
    montrer();
    un('a', cartes.filter(c => !c.li.hidden)[suivante].li).focus({ preventScroll: true });
  });
  const adresse = () => choisir(boutons.some(b => b.value === location.hash.slice(1)) ? location.hash.slice(1) : '');
  addEventListener('hashchange', adresse);
  adresse();
}

// Page Photos : une photo touchée s'agrandit.
const photos = tous('.galerie a');
if (photos.length) {
  const loupe = document.createElement('dialog');
  loupe.className = 'loupe';
  loupe.setAttribute('aria-label', 'Photo agrandie');
  loupe.innerHTML = '<img alt=""><p></p><button class="fermer" type="button" aria-label="Fermer"></button><button class="rond avant" type="button" aria-label="Photo précédente"><svg aria-hidden="true"><use href="#i-fleche"/></svg></button><button class="rond apres" type="button" aria-label="Photo suivante"><svg aria-hidden="true"><use href="#i-fleche"/></svg></button>';
  document.body.append(loupe);
  let n = 0;
  const voir = i => {
    n = (i + photos.length) % photos.length;
    const img = un('img', loupe), vraie = un('img', photos[n]);
    img.src = photos[n].href;
    img.alt = vraie.alt;
    un('p', loupe).textContent = vraie.alt;
  };
  photos.forEach((a, i) => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !loupe.showModal) return;
    e.preventDefault();
    voir(i);
    loupe.showModal();
  }));
  un('.avant', loupe).addEventListener('click', () => voir(n - 1));
  un('.apres', loupe).addEventListener('click', () => voir(n + 1));
  un('.fermer', loupe).addEventListener('click', () => loupe.close());
  loupe.addEventListener('click', e => { if (e.target === loupe) loupe.close(); });
  loupe.addEventListener('keydown', e => { if (e.key === 'ArrowRight') voir(n + 1); if (e.key === 'ArrowLeft') voir(n - 1); });
  loupe.addEventListener('close', () => photos[n].focus());
}

// Apparition au défilement, et chiffres qui montent
if (!calme && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(vus => {
    vus.filter(v => v.isIntersecting || v.boundingClientRect.top < 0).forEach((v, i) => {
      const el = v.target;
      io.unobserve(el);
      el.style.setProperty('--n', Math.min(i, 5));
      el.classList.remove('cache');
      setTimeout(() => el.classList.remove('r'), 1500);
      if (el.dataset.n && v.isIntersecting) {
        const total = +el.dataset.n, debut = performance.now();
        const pas = t => {
          const p = Math.min(1, (t - debut) / 1300);
          el.textContent = (Math.round(total * (1 - (1 - p) ** 4) / 100) * 100).toLocaleString('fr-FR').replace(/\s/g, '\u00a0');
          if (p < 1) requestAnimationFrame(pas);
        };
        requestAnimationFrame(pas);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  for (const el of tous('main h2, .piste li, .canal p, .mosaique a, .audience b, .volets img, .galerie li')) {
    if (el.getBoundingClientRect().top < innerHeight * .95) continue;
    el.classList.add('r', 'cache');
    io.observe(el);
  }
}
