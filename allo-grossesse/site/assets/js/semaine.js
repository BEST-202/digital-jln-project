{
  // Semaine de grossesse, comptée depuis le premier jour des dernières règles.
  // Terme estimé à 40 semaines, soit 280 jours. Rien ne quitte la page.
  const JOUR = 864e5;
  const champ = document.getElementById('regles');
  const sortie = document.getElementById('semaine');
  const jauge = document.querySelector('.jauge');
  const minuit = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const iso = t => new Date(t).toISOString().slice(0, 10);
  const auj = minuit(new Date());
  champ.min = iso(auj - 300 * JOUR);
  champ.max = iso(auj);

  function dire(titre, detail, part) {
    const b = document.createElement('b');
    const s = document.createElement('span');
    b.textContent = titre;
    s.textContent = detail;
    sortie.replaceChildren(b, s);
    jauge.style.setProperty('--fait', `${part}%`);
  }
  const depart = [sortie.querySelector('b').textContent, sortie.querySelector('span').textContent];

  champ.addEventListener('input', () => {
    if (!champ.value) return dire(...depart, 100);
    const debut = Date.parse(champ.value);
    const jours = Math.round((auj - debut) / JOUR);
    if (jours < 0 || jours > 300) return dire('Vérifiez la date', 'Elle doit se situer dans les dix derniers mois.', 0);
    const n = Math.floor(jours / 7);
    const terme = new Date(debut + 280 * JOUR).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    if (n >= 40) return dire('40 semaines passées', 'Le terme estimé est atteint. Contactez votre maternité dès aujourd’hui si ce n’est pas déjà fait.', 100);
    dire(n === 0 ? 'Première semaine' : `${n} semaine${n > 1 ? 's' : ''}`, `Terme estimé vers le ${terme}. Seule la consultation prénatale peut confirmer cette date.`, n * 2.5);
  });
}
