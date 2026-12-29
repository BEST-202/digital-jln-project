{
  // Les vidéos se lancent dans la page. Rien n'est demandé à YouTube avant le clic.
  // data-dehors : la chaîne interdit la lecture sur d'autres sites, le lien ouvre donc YouTube.
  // Sans script, ou avec Ctrl + clic, le lien ouvre YouTube.
  const lecteur = document.createElement('dialog');
  lecteur.className = 'lecteur';
  lecteur.setAttribute('aria-labelledby', 'titre-video');
  lecteur.innerHTML = '<div class="barre"><p id="titre-video"></p><button class="bouton petit ic-fermer" type="button">Fermer</button></div><div class="ecran"></div><a target="_blank" rel="noopener">Ouvrir dans YouTube (nouvel onglet)</a>';
  document.body.append(lecteur);
  const ecran = lecteur.querySelector('.ecran');

  document.addEventListener('click', e => {
    const lien = e.target.closest('a[href*="youtube.com/watch?v="]');
    if (!lien || lecteur.contains(lien) || 'dehors' in lien.dataset || e.ctrlKey || e.metaKey || e.shiftKey || !lecteur.showModal) return;
    e.preventDefault();
    const titre = lien.dataset.titre || lien.querySelector('b').textContent;
    const cadre = document.createElement('iframe');
    cadre.title = titre;
    cadre.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    cadre.allowFullscreen = true;
    // YouTube refuse la lecture (erreur 153) s'il ne sait pas quel site l'affiche.
    cadre.referrerPolicy = 'strict-origin-when-cross-origin';
    cadre.src = `https://www.youtube-nocookie.com/embed/${new URL(lien.href).searchParams.get('v')}?autoplay=1&rel=0&playsinline=1&hl=fr`;
    lecteur.querySelector('p').textContent = titre;
    lecteur.querySelector('a').href = lien.href;
    ecran.replaceChildren(cadre);
    lecteur.showModal();
  });
  lecteur.querySelector('button').addEventListener('click', () => lecteur.close());
  lecteur.addEventListener('click', e => { if (e.target === lecteur) lecteur.close(); });
  // Retirer le cadre arrête le son.
  lecteur.addEventListener('close', () => ecran.replaceChildren());
  // Là où les cadres extérieurs sont interdits, comme dans un aperçu, on le dit.
  document.addEventListener('securitypolicyviolation', e => {
    if (!lecteur.open || !/^(frame|child|default)-src/.test(e.effectiveDirective)) return;
    const refus = document.createElement('p');
    refus.className = 'refus';
    refus.textContent = 'La vidéo ne peut pas s’afficher ici. Ouvrez-la dans YouTube.';
    ecran.replaceChildren(refus);
  });

  // Filtres de la page Émissions
  const filtres = document.querySelector('.filtres');
  if (filtres) {
    filtres.hidden = false;
    const cartes = [...document.querySelectorAll('.videos li')];
    for (const b of filtres.querySelectorAll('button')) {
      const nombre = document.createElement('small');
      nombre.textContent = cartes.filter(li => !b.value || li.dataset.genre === b.value).length;
      b.append(' ', nombre);
    }
    filtres.addEventListener('click', e => {
      const choisi = e.target.closest('button');
      if (!choisi) return;
      for (const b of filtres.querySelectorAll('button')) b.setAttribute('aria-pressed', b === choisi);
      for (const li of cartes) li.hidden = !!choisi.value && li.dataset.genre !== choisi.value;
    });
  }
}
