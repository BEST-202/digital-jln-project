{
  // Les publications viennent de Facebook et d'Instagram, avec leurs modules officiels.
  // Rien ne leur est demandé avant l'accord du visiteur, retenu sur son appareil.
  const partie = document.querySelector('#publications');
  const fil = partie.querySelector('.fil');
  const liens = [...partie.querySelectorAll('[data-reseau]')];
  let accord = false;
  try { accord = localStorage.getItem('publications') === 'oui'; } catch { /* mémoire du navigateur fermée */ }

  const adresse = lien => {
    const { origin, pathname } = new URL(lien.href);
    if (lien.dataset.reseau === 'instagram') return `${origin}${pathname.replace(/\/?$/, '/')}embed/`;
    const largeur = Math.min(500, Math.floor(fil.clientWidth));
    const seule = /\/(posts|photos?|videos|reel|share|permalink\.php|photo\.php|story\.php)(\/|$)/.test(pathname);
    const reglages = new URLSearchParams({ href: lien.href, width: largeur, locale: 'fr_FR' });
    if (seule) reglages.set('show_text', 'true');
    else for (const [cle, valeur] of [['tabs', 'timeline'], ['height', 700], ['small_header', 'true'], ['hide_cover', 'false'], ['show_facepile', 'false']]) reglages.set(cle, valeur);
    return `https://www.facebook.com/plugins/${seule ? 'post' : 'page'}.php?${reglages}`;
  };
  const texte = (balise, contenu) => Object.assign(document.createElement(balise), { textContent: contenu });

  const montrer = lien => {
    for (const l of liens) l.setAttribute('aria-current', l === lien);
    const reseau = lien.dataset.reseau === 'facebook' ? 'Facebook' : 'Instagram';
    if (!accord) {
      const demande = document.createElement('div');
      demande.className = 'demande';
      const bouton = texte('button', 'Afficher les publications');
      bouton.type = 'button';
      bouton.className = 'bouton';
      bouton.addEventListener('click', () => {
        accord = true;
        try { localStorage.setItem('publications', 'oui'); } catch { /* idem */ }
        montrer(lien);
      });
      demande.append(texte('p', `Les publications sont chargées depuis ${reseau}, qui peut alors déposer des cookies sur votre appareil.`), bouton);
      fil.replaceChildren(demande);
      return;
    }
    const cadre = document.createElement('iframe');
    cadre.title = lien.textContent.trim();
    cadre.loading = 'lazy';
    cadre.allow = 'encrypted-media; picture-in-picture; web-share';
    cadre.src = adresse(lien);
    const sortie = texte('a', `Ouvrir dans ${reseau}`);
    sortie.className = 'lien';
    sortie.href = lien.href;
    fil.replaceChildren(cadre, sortie);
  };

  for (const lien of liens) lien.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    montrer(lien);
  });
  // Là où les cadres extérieurs sont interdits, comme dans un aperçu, on le dit.
  document.addEventListener('securitypolicyviolation', e => {
    if (!/^(frame|child|default)-src/.test(e.effectiveDirective) || !/facebook|instagram/.test(e.blockedURI)) return;
    fil.querySelector('iframe')?.replaceWith(Object.assign(texte('p', 'Les publications ne peuvent pas s’afficher dans cet aperçu. Elles s’afficheront sur le site en ligne.'), { className: 'demande' }));
  });
  fil.hidden = false;
  montrer(liens[0]);
}
