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
  document.addEventListener('click', e => {
    const lien = e.target.closest('.galerie a');
    if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || !vue.showModal) return;
    e.preventDefault();
    photos = [...lien.closest('.galerie').querySelectorAll('a')];
    vue.querySelector('.tourner').hidden = photos.length < 2;
    montrer(photos.indexOf(lien));
    vue.showModal();
  });
  avant.addEventListener('click', () => montrer(place - 1));
  apres.addEventListener('click', () => montrer(place + 1));
  vue.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') montrer(place - 1);
    if (e.key === 'ArrowRight') montrer(place + 1);
  });
  vue.querySelector('.fermer').addEventListener('click', () => vue.close());
  vue.addEventListener('click', e => { if (e.target === vue) vue.close(); });
}
