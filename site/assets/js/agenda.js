{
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
}
