{
  // Sans ce fichier, ou si l'appareil demande moins d'animations, les pages restent complètes.
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tous = (s, d = document) => [...d.querySelectorAll(s)];
  const haut = document.querySelector('.haut');

  // Accueil : chaque formation déploie ses manuels. Sans script, l'onglet mène à la page Formations.
  const onglets = tous('[role=tab]');
  const choisir = (o, focus) => {
    for (const a of onglets) {
      const oui = a === o;
      a.setAttribute('aria-selected', oui);
      a.tabIndex = oui ? 0 : -1;
      document.getElementById(a.getAttribute('aria-controls')).hidden = !oui;
    }
    if (focus) o.focus();
    o.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calme ? 'auto' : 'smooth' });
  };
  onglets.forEach((o, i) => {
    o.tabIndex = i ? -1 : 0;
    o.addEventListener('click', e => { e.preventDefault(); choisir(o); });
    o.addEventListener('keydown', e => {
      const pas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (pas) { e.preventDefault(); choisir(onglets[(i + pas + onglets.length) % onglets.length], true); }
      if (e.key === ' ') { e.preventDefault(); choisir(o); }
    });
  });

  // Le texte marqué « allumer » s'éclaire mot après mot quand on descend.
  const allumes = calme ? [] : tous('.allumer').map(bloc => {
    bloc.innerHTML = bloc.textContent.split(' ').map(m => `<span class="mot">${m}</span>`).join(' ');
    return [bloc, tous('.mot', bloc)];
  });

  let prevu = false;
  const suivre = () => {
    prevu = false;
    haut.classList.toggle('bas', scrollY > 30);
    for (const [bloc, mots] of allumes) {
      const r = bloc.getBoundingClientRect();
      const part = (innerHeight * .9 - r.top) / (r.height + innerHeight * .25);
      mots.forEach((m, i) => m.classList.toggle('vu', part > i / mots.length));
    }
  };
  addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(suivre); } }, { passive: true });
  addEventListener('resize', suivre);
  suivre();

  // Les blocs sous l'écran se dévoilent une seule fois, à l'arrivée.
  if (!calme) {
    const guetteur = new IntersectionObserver(liste => {
      for (const { isIntersecting, target } of liste) {
        if (!isIntersecting) continue;
        guetteur.unobserve(target);
        target.classList.add('montre');
        target.classList.remove('cache');
      }
    }, { rootMargin: '0px 0px -8%' });
    for (const e of tous('.volets, .carte, .equipe li, .livres li, .cadre, .niveaux li, .album img')) {
      if (e.getBoundingClientRect().top < innerHeight) continue;
      const rang = e.matches('.volets, .cadre') ? 0 : [...e.parentElement.children].indexOf(e);
      e.style.setProperty('--d', `${rang % 6 * .07}s`);
      e.classList.add('cache');
      guetteur.observe(e);
    }
  }
}
