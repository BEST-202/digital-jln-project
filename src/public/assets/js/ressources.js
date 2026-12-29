{
  // Ressources : la recherche garde les livres dont le titre ou la description contient tous les mots.
  const etiquette = document.querySelector('.guide label');
  const champ = etiquette.querySelector('input');
  const vide = document.querySelector('.vide');
  const simple = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'').toLowerCase();
  const livres = [...document.querySelectorAll('.livres li')].map(li => [li, simple(li.querySelector('h3, h4').textContent + ' ' + li.querySelector('p').textContent)]);
  const parties = [...document.querySelectorAll('.theme'), ...document.querySelectorAll('.rayon')];
  etiquette.hidden = false;
  champ.addEventListener('input', () => {
    const mots = simple(champ.value).split(/\s+/).filter(Boolean);
    for (const [li, texte] of livres) li.hidden = !mots.every(m => texte.includes(m));
    for (const p of parties) p.hidden = !p.querySelector('.livres li:not([hidden])');
    vide.hidden = parties.some(p => !p.hidden);
  });
}
