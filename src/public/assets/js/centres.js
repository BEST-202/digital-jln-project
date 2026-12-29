{
  // Le nom survolé, ou atteint au clavier, change la photo du fond. Une photo n'est chargée qu'à ce moment.
  const index = document.querySelector('.index');
  const photos = new Map();
  const montrer = async lien => {
    const adresse = lien.dataset.photo;
    if (!photos.has(adresse)) {
      const img = new Image();
      img.alt = '';
      img.src = adresse;
      index.querySelector('img:last-of-type').after(img);
      photos.set(adresse, img);
    }
    const img = photos.get(adresse);
    index.dataset.voulue = adresse;
    await img.decode().catch(() => {});
    if (index.dataset.voulue !== adresse) return;
    index.querySelectorAll(':scope > img').forEach(i => i.classList.toggle('vue', i === img));
  };
  for (const lien of index.querySelectorAll('[data-photo]')) {
    lien.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') montrer(lien); });
    lien.addEventListener('focus', () => montrer(lien));
  }
}
