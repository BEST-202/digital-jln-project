{
  // Prochain programme de la semaine, à l'heure de Kinshasa (UTC+1 toute l'année).
  const maintenant = new Date(Date.now() + 3600e3);
  const PROGRAMMES = {
    breche: { nom: 'Monte à la Brèche', debut: 5, fin: 6, lieu: ' sur Zoom', quand: d => d.getUTCDate() === 1 || d.getUTCDay() >= 1 && d.getUTCDay() <= 5 },
    cliniques: { nom: 'Cliniques de l’âme', debut: 8, fin: 15, quand: d => d.getUTCDay() === 2 },
    impact: { nom: 'Culte d’Impact', debut: 17, fin: 19, quand: d => d.getUTCDay() === 3 },
    jeunesse: { nom: 'Jeunesse Sacrée', debut: 17, fin: 19, quand: d => d.getUTCDay() === 6 },
    decouvertes: { nom: 'Culte des Découvertes', debut: 9, fin: 12, quand: d => d.getUTCDay() === 0 },
  };
  const heure = maintenant.getUTCHours();
  chercher: for (let i = 0; i < 8; i++) {
    const jour = new Date(maintenant.getTime() + i * 864e5);
    for (const [cle, p] of Object.entries(PROGRAMMES)) {
      if (!p.quand(jour) || !i && heure >= p.fin) continue;
      const nomDuJour = jour.toLocaleDateString('fr-FR', { weekday: 'long', timeZone: 'UTC' });
      const quand = !i && heure >= p.debut ? 'En ce moment' : ['Aujourd’hui', 'Demain'][i] || nomDuJour[0].toUpperCase() + nomDuJour.slice(1);
      const lien = document.getElementById('prochain');
      lien.querySelector('b').textContent = p.nom;
      lien.querySelector('span span').textContent = `${p.lieu ? quand : 'Dans nos églises, ' + quand.toLowerCase()}, ${p.debut}\u00a0h à ${p.fin}\u00a0h${p.lieu || ''}`;
      document.querySelector(`[data-programme="${cle}"]`).classList.add('suivant');
      break chercher;
    }
  }
}
