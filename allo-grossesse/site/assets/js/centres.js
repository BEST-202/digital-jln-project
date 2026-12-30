{
  // ---- Adresses des autres centres de JLN Mission : c'est ici, et seulement ici, qu'on les change. ----
  // Pour masquer un centre dont le site n'est pas encore en ligne, supprimer sa ligne.
  const CENTRES = [
    ['Terre Sacrée', 'https://www.jlnmission.org/terresacree/'],
    ['Refuge d’Amour', 'https://www.jlnmission.org/refugeamour/'],
    ['Kenawe Éditions', 'https://www.jlnmission.org/kenawe/'],
    ['Alliance Academy', 'https://aa.jlnmission.org/'],
    ['JLN Partenaire', 'https://www.jlnmission.org/partenaire/'],
    ['JLN Média', 'https://www.jlnmission.org/media/'],
    ['Losambo', 'https://www.jlnmission.org/losambo/'],
  ];
  // -----------------------------------------------------------------------------------------------------
  const bloc = document.querySelector('.centres');
  for (const [nom, adresse] of CENTRES) {
    const lien = document.createElement('a');
    lien.href = adresse;
    lien.textContent = nom;
    const li = document.createElement('li');
    li.append(lien);
    bloc.querySelector('ul').append(li);
  }
  bloc.hidden = !CENTRES.length;
}
