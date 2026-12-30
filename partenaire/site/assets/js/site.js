{
  // Sans ce fichier, les pages restent complètes ; seules les bandes de l'accueil
  // ne s'ouvrent plus au toucher (les liens de l'en-tête mènent au même formulaire).
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tous = (s, d = document) => [...d.querySelectorAll(s)];

  const haut = document.querySelector('.haut');
  const suivre = () => haut.classList.toggle('bas', scrollY > 40);
  addEventListener('scroll', suivre, { passive: true });
  suivre();

  // Accueil : une bande s'ouvre quand on la survole, qu'on la touche ou qu'on l'atteint au clavier.
  const bandes = tous('.bande');
  const ouvrir = (bande, clavier) => {
    for (const b of bandes) {
      b.classList.toggle('ouvert', b === bande);
      b.querySelector('button').setAttribute('aria-expanded', b === bande);
    }
    if (clavier) bande.querySelector('.lien').focus({ preventScroll: true });
  };
  let attente;
  for (const b of bandes) {
    b.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(attente);
      attente = setTimeout(ouvrir, 90, b);
    });
    b.addEventListener('pointerleave', () => clearTimeout(attente));
    b.querySelector('button').addEventListener('click', e => ouvrir(b, e.detail === 0));
  }

  // Copier une coordonnée.
  for (const bouton of tous('[data-copie]')) {
    const nom = bouton.textContent;
    bouton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bouton.dataset.copie);
        bouton.textContent = 'Copié';
        bouton.classList.add('fait');
      } catch {
        bouton.textContent = 'Copiez à la main';
      }
      setTimeout(() => { bouton.textContent = nom; bouton.classList.remove('fait'); }, 2500);
    });
  }

  if (!calme) {
    // Cinq lames qui se rejoignent pour former la photo, une fois, à l'arrivée.
    const assembler = async cadre => {
      const image = cadre.querySelector('img');
      try { await image.decode(); } catch { return cadre.classList.remove('attend'); }
      const lames = Array.from({ length: 5 }, (_, i) => {
        const l = image.cloneNode();
        l.alt = '';
        l.classList.add('lame');
        l.style.clipPath = `inset(0 ${80 - i * 20 - (i < 4 ? .1 : 0)}% 0 ${i * 20}%)`;
        return l;
      });
      cadre.append(...lames);
      await Promise.all(lames.map((l, i) => l.animate(
        [{ transform: `translateY(${i % 2 ? -101 : 101}%)` }, { transform: 'none' }],
        { duration: 1100, delay: i * 70, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'both' }).finished));
      cadre.classList.remove('attend');
      lames.forEach(l => l.remove());
    };
    const guetteur = new IntersectionObserver(entrees => {
      for (const { isIntersecting, target } of entrees) {
        if (!isIntersecting) continue;
        guetteur.unobserve(target);
        if (target.matches('.lames')) { assembler(target); continue; }
        target.classList.add('montre');
        target.classList.remove('cache');
      }
    }, { rootMargin: '0px 0px -12%' });
    for (const e of tous('.lames, .bloc h2, .grand, .oeuvres > *, .centres > *, .compte > *')) {
      if (e.getBoundingClientRect().top < innerHeight) continue;
      if (e.matches('.lames')) {
        e.querySelector('img').loading = 'eager';
        e.classList.add('attend');
      } else {
        const rang = [...e.parentElement.children].indexOf(e);
        e.style.setProperty('--d', `${e.matches('li, .compte > *') ? rang % 4 * .08 : 0}s`);
        e.classList.add('cache');
      }
      guetteur.observe(e);
    }
  }
}
