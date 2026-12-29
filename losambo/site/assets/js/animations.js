{
  // Toutes les animations du site. Sans ce fichier, ou si le téléphone demande moins
  // d'animations, les pages restent complètes et immobiles.
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tous = (s, d = document) => [...d.querySelectorAll(s)];
  const haut = document.querySelector('.haut');

  // Ouverture : une photo toutes les six secondes, avec un bouton pour arrêter.
  const ouverture = document.querySelector('.ouverture');
  const vues = tous('.vues img');
  if (vues.length > 1 && !calme) {
    const pause = ouverture.querySelector('.pause');
    let n = 0, minuterie;
    const suivante = () => {
      vues[n].classList.remove('vue');
      n = (n + 1) % vues.length;
      vues[n].classList.add('vue');
    };
    const lancer = () => { minuterie = setInterval(suivante, 6000); };
    vues.forEach(v => { v.loading = 'eager'; });
    pause.hidden = false;
    pause.addEventListener('click', () => {
      const fige = ouverture.classList.toggle('fige');
      pause.textContent = fige ? 'Reprendre le défilé' : 'Arrêter le défilé';
      if (fige) clearInterval(minuterie); else lancer();
    });
    lancer();
  }

  // Le texte marqué « allumer » est découpé en mots, qui s'éclairent quand on descend.
  const allumes = calme ? [] : tous('.allumer').map(bloc => {
    const textes = document.createTreeWalker(bloc, NodeFilter.SHOW_TEXT), noeuds = [];
    while (textes.nextNode()) noeuds.push(textes.currentNode);
    for (const t of noeuds) {
      t.replaceWith(...t.data.split(/( |\n)/).map(m => {
        if (!m.trim()) return m;
        const s = document.createElement('span');
        s.className = 'mot';
        s.textContent = m;
        return s;
      }));
    }
    return [bloc, tous('.mot', bloc)];
  });
  const bandes = calme ? [] : tous('.bande');

  let prevu = false;
  function suivre() {
    prevu = false;
    haut.classList.toggle('bas', scrollY > 40);
    for (const [bloc, mots] of allumes) {
      const r = bloc.getBoundingClientRect();
      const part = (innerHeight * .88 - r.top) / (r.height + innerHeight * .3);
      mots.forEach((m, i) => m.classList.toggle('vu', part > i / mots.length));
    }
    for (const b of bandes) {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))).toFixed(4));
    }
  }
  addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(suivre); } }, { passive: true });
  addEventListener('resize', suivre);
  suivre();

  // Les éléments sous l'écran se dévoilent une seule fois, à l'arrivée.
  if (!calme) {
    const guetteur = new IntersectionObserver(entrees => {
      for (const { isIntersecting, target } of entrees) {
        if (!isIntersecting) continue;
        guetteur.unobserve(target);
        target.classList.add('montre');
        target.classList.remove('cache');
      }
    }, { rootMargin: '0px 0px -8%' });
    for (const e of tous('main h2, .rencontres > *, .livres > *, .postes > *, .photos > *, main details, .pleine, .affiches > *')) {
      if (e.getBoundingClientRect().top < innerHeight) continue;
      const rang = [...e.parentElement.children].indexOf(e);
      e.style.setProperty('--d', `${e.matches('h2, .pleine') ? 0 : rang % 4 * .09}s`);
      e.classList.add('cache');
      guetteur.observe(e);
    }
  }

  // Galerie : toucher une photo pour l'agrandir, puis passer à la suivante.
  const liens = tous('.photos a');
  if (liens.length) {
    const g = document.createElement('dialog');
    g.className = 'galerie';
    g.setAttribute('aria-label', 'Photo agrandie');
    g.innerHTML = '<img alt=""><div><button type="button" data-pas="-1">Précédente</button><button type="button" data-fermer>Fermer</button><button type="button" data-pas="1">Suivante</button></div>';
    document.body.append(g);
    let n = 0;
    const montrer = i => {
      n = (i + liens.length) % liens.length;
      const image = g.querySelector('img').cloneNode();
      image.src = liens[n].href;
      image.alt = liens[n].querySelector('img').alt;
      g.querySelector('img').replaceWith(image);
    };
    liens.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); montrer(i); g.showModal(); g.querySelector('[data-pas="1"]').focus(); }));
    g.addEventListener('click', e => {
      if (e.target.dataset.pas) montrer(n + +e.target.dataset.pas);
      else if (e.target.tagName !== 'IMG') g.close();
    });
    g.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') montrer(n + 1);
      if (e.key === 'ArrowLeft') montrer(n - 1);
    });
  }
}
