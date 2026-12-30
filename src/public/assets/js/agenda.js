{
  // La semaine : aujourd'hui, à l'heure de Kinshasa (UTC+1 toute l'année).
  document.querySelector(`[data-jour="${new Date(Date.now() + 3600e3).getUTCDay()}"]`).classList.add('auj');

  // Les prochains mardis et jeudis des Cliniques de l'âme, à partir d'aujourd'hui.
  const JOURS = [2, 4], NOMBRE = 6;
  const liste = document.querySelector('.jours');
  const jour = new Date();
  jour.setHours(12, 0, 0, 0);
  while (liste.children.length < NOMBRE) {
    if (JOURS.includes(jour.getDay())) {
      const li = document.createElement('li');
      const numero = document.createElement('b');
      numero.textContent = jour.getDate();
      li.append(jour.toLocaleDateString('fr-FR', { weekday: 'long' }), numero, jour.toLocaleDateString('fr-FR', { month: 'long' }));
      liste.append(li);
    }
    jour.setDate(jour.getDate() + 1);
  }
  liste.hidden = false;

  // Prochain 1er du mois et prochain 1er mercredi, aujourd'hui compris.
  const auj = new Date();
  auj.setHours(0, 0, 0, 0);
  const REGLES = {
    premier: (a, m) => new Date(a, m, 1),
    mercredi: (a, m) => new Date(a, m, 1 + (3 - new Date(a, m, 1).getDay() + 7) % 7),
  };
  for (const place of document.querySelectorAll('[data-prochain]')) {
    const regle = REGLES[place.dataset.prochain];
    let date = regle(auj.getFullYear(), auj.getMonth());
    if (date < auj) date = regle(auj.getFullYear(), auj.getMonth() + 1);
    const numero = date.getDate() === 1 ? '1er' : date.getDate();
    place.textContent = `Prochain : ${numero} ${date.toLocaleDateString('fr-FR', { month: 'long' })}`;
    place.hidden = false;
  }
}
