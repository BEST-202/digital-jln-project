{
  const tous = (s, d = document) => [...d.querySelectorAll(s)];
  const un = (s, d = document) => d.querySelector(s);
  const racine = document.body.dataset.racine;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // En-tête : prend un fond quand on descend
  const haut = un('.haut');
  const suivre = () => haut.classList.toggle('bas', scrollY > 24);
  addEventListener('scroll', suivre, { passive: true });
  suivre();
  tous('#menu a').forEach(a => a.addEventListener('click', () => { const m = un('#menu'); if (m.matches(':popover-open')) m.hidePopover(); }));

  // Commande : gardée dans ce navigateur, jamais envoyée sans un geste
  const CLE = 'kenawe-commande';
  const lire = () => { try { const c = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(c) ? c : []; } catch { return []; } };
  let commande = lire();
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(commande)); } catch { /* la liste reste dans la page */ } compter(); };
  const compter = () => {
    const n = commande.reduce((s, l) => s + l.n, 0), b = un('.nombre');
    b.hidden = !n; b.textContent = n; b.setAttribute('aria-label', `${n} dans la commande`);
  };
  compter();
  const ajouter = un('.ajouter');
  if (ajouter) {
    const { id, titre } = ajouter.dataset;
    const dire = () => { ajouter.textContent = commande.some(l => l.id === id) ? 'Voir ma commande' : 'Ajouter à ma commande'; };
    ajouter.hidden = false; dire();
    ajouter.addEventListener('click', () => {
      if (commande.some(l => l.id === id)) { un('.panier').click(); return; }
      commande.push({ id, titre, n: 1 }); garder(); dire();
    });
  }
  const liste = un('.liste');
  if (liste) {
    const envoyer = un('.envoyer'), vide = envoyer.href;
    const montrer = () => {
      liste.hidden = !commande.length; un('.rien').hidden = !!commande.length;
      un('ul', liste).replaceChildren(...commande.map(l => {
        const li = document.createElement('li'), i = new Image(), a = document.createElement('a'), q = document.createElement('div');
        i.src = `assets/img/livres/${l.id}-320.webp`; i.alt = ''; i.width = 320; i.height = 480;
        a.href = `livres/${l.id}.html`; a.textContent = l.titre;
        const n = document.createElement('output'); n.textContent = l.n;
        const b = (s, nom, d) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = s; x.setAttribute('aria-label', `${nom}, ${l.titre}`); x.addEventListener('click', () => { l.n += d; commande = commande.filter(z => z.n > 0); garder(); montrer(); }); return x; };
        q.className = 'quantite'; q.append(b('−', 'Un de moins', -1), n, b('+', 'Un de plus', 1));
        li.append(i, a, q); return li;
      }));
      envoyer.href = commande.length ? `${vide.split('?')[0]}?text=${encodeURIComponent('Bonjour Kenawe Éditions, je voudrais commander :\n' + commande.map(l => `${l.n} × ${l.titre}`).join('\n'))}` : vide;
    };
    un('.vider').addEventListener('click', () => { commande = []; garder(); montrer(); });
    montrer();
    // Retour en arrière : la liste a pu changer sur une autre page
    addEventListener('pageshow', () => { commande = lire(); compter(); montrer(); });
  } else addEventListener('pageshow', v => { if (v.persisted) { commande = lire(); compter(); } });

  // Accueil : l'éventail tourne comme les pages du logo, et le fond prend la couleur du livre
  const eventail = un('.eventail');
  if (eventail) {
    const livres = tous('.livre', eventail), legende = un('.legende'), pause = un('.pause'), scene = un('.ouverture');
    let tete = 0, minuteur;
    const placer = () => {
      livres.forEach((l, k) => {
        const i = (k - tete + livres.length) % livres.length;
        l.style.setProperty('--i', i); l.classList.toggle('parti', i === livres.length - 1); l.tabIndex = i ? -1 : 0;
      });
      const l = livres[tete];
      document.body.style.setProperty('--c', l.dataset.c);
      legende.textContent = l.getAttribute('aria-label'); legende.href = l.href;
    };
    const tourner = p => { tete = (tete + p + livres.length) % livres.length; placer(); };
    const arreter = () => { clearInterval(minuteur); minuteur = 0; pause.textContent = 'Reprendre le défilé'; };
    const lancer = () => { minuteur = setInterval(() => { if (!document.hidden && !scene.matches(':has(.eventail:hover, :focus-visible)')) tourner(1); }, 4500); pause.textContent = 'Arrêter le défilé'; };
    tous('[data-pas]').forEach(b => b.addEventListener('click', () => { arreter(); tourner(+b.dataset.pas); }));
    livres.forEach((l, k) => l.addEventListener('click', v => { if (k !== tete) { v.preventDefault(); arreter(); tete = k; placer(); } }));
    pause.addEventListener('click', () => (minuteur ? arreter() : lancer()));
    let x0 = 0;
    eventail.addEventListener('touchstart', v => { x0 = v.touches[0].clientX; }, { passive: true });
    eventail.addEventListener('touchend', v => { const d = v.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) { arreter(); tourner(d < 0 ? 1 : -1); } });
    placer();
    if (calme) arreter(); else lancer();
  }

  // Questions : le livre qui répond apparaît à côté
  const qs = tous('.questions a');
  const voir = a => qs.forEach(q => q.classList.toggle('vu', q === a));
  qs.forEach(a => ['pointerenter', 'focus'].forEach(t => a.addEventListener(t, () => voir(a))));

  // Catalogue : recherche et rayon en cours
  const champ = un('#recherche');
  if (champ) {
    const simple = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'').toLowerCase();
    const cartes = tous('.grille li').map(li => [li, simple(li.textContent)]);
    const parties = tous('.theme, .etage'), rien = un('.vide');
    un('.recherche').hidden = false;
    const chercher = () => {
      const mots = simple(champ.value).split(/\s+/).filter(Boolean);
      for (const [li, t] of cartes) li.hidden = !mots.every(m => t.includes(m));
      for (const p of parties) p.hidden = !un('li:not([hidden])', p);
      rien.hidden = parties.some(p => !p.hidden);
    };
    champ.addEventListener('input', chercher);
    chercher();
    const guide = un('.guide'), etages = tous('.etage');
    const situer = () => {
      const ici = etages.filter(s => !s.hidden && s.getBoundingClientRect().top < 220).pop() || etages[0];
      tous('a', guide).forEach(a => {
        const oui = a.hash === `#${ici.id}`;
        if (oui && !a.hasAttribute('aria-current')) guide.scrollTo({ left: a.offsetLeft - 20, behavior: calme ? 'auto' : 'smooth' });
        a.toggleAttribute('aria-current', oui);
      });
    };
    addEventListener('scroll', situer, { passive: true });
    situer();
  }

  // La couverture touchée grandit jusqu'à la page du livre
  document.addEventListener('click', v => {
    const i = v.target.closest?.('a[href*="livres/"]')?.querySelector('.livre img');
    if (i && !v.defaultPrevented) { tous('.volume img').forEach(x => { x.style.viewTransitionName = 'none'; }); i.style.viewTransitionName = 'couverture'; }
  });
  addEventListener('pageshow', v => { if (v.persisted) { tous('.livre img').forEach(i => { i.style.viewTransitionName = ''; }); tous('.volume img').forEach(x => { x.style.viewTransitionName = ''; }); } });

  // Le volume suit la souris
  const volume = un('.volume');
  if (volume && !calme && matchMedia('(hover: hover)').matches) un('.fiche').addEventListener('pointermove', v => {
    volume.style.setProperty('--ry', `${-30 + v.clientX / innerWidth * 22}deg`);
    volume.style.setProperty('--rx', `${5 - v.clientY / innerHeight * 10}deg`);
  });
}
