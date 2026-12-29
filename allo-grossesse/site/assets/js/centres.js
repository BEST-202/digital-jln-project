{
  // ---- Adresses des autres centres de JLN Mission : c'est ici, et seulement ici, qu'on les change. ----
  // Pour masquer un centre dont le site n'est pas encore en ligne, supprimer sa ligne.
  const CENTRES = [
    ['Terre Sacrée', 'https://terresacree.jlnmission.org/'],
    ['Refuge d’Amour', 'https://refugeamour.jlnmission.org/'],
    ['Kenawe Éditions', 'https://kenawe.jlnmission.org/'],
    ['Alliance Academy', 'https://aa.jlnmission.org/'],
    ['JLN Partenaire', 'https://partenaire.jlnmission.org/'],
    ['JLN Média', 'https://media.jlnmission.org/'],
    ['Losambo', 'https://losambo.jlnmission.org/'],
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
