{
  // Chaque jour, une province et trois sujets. Le tour des 26 provinces recommence sans fin.
  // Pour changer un sujet, modifier la liste ci-dessous.
  const PROVINCES = [
    ['Bas-Uélé', 'le Bas-Uélé'], ['Équateur', 'l’Équateur'], ['Haut-Katanga', 'le Haut-Katanga'], ['Haut-Lomami', 'le Haut-Lomami'],
    ['Haut-Uélé', 'le Haut-Uélé'], ['Ituri', 'l’Ituri'], ['Kasaï', 'le Kasaï'], ['Kasaï-Central', 'le Kasaï-Central'],
    ['Kasaï-Oriental', 'le Kasaï-Oriental'], ['Kinshasa', 'Kinshasa'], ['Kongo-Central', 'le Kongo-Central'], ['Kwango', 'le Kwango'],
    ['Kwilu', 'le Kwilu'], ['Lomami', 'la Lomami'], ['Lualaba', 'le Lualaba'], ['Mai-Ndombe', 'le Mai-Ndombe'],
    ['Maniema', 'le Maniema'], ['Mongala', 'la Mongala'], ['Nord-Kivu', 'le Nord-Kivu'], ['Nord-Ubangi', 'le Nord-Ubangi'],
    ['Sankuru', 'le Sankuru'], ['Sud-Kivu', 'le Sud-Kivu'], ['Sud-Ubangi', 'le Sud-Ubangi'], ['Tanganyika', 'le Tanganyika'],
    ['Tshopo', 'la Tshopo'], ['Tshuapa', 'la Tshuapa'],
  ];
  const SUJETS = [
    ['Les familles', 'Que chaque famille transmette de bonnes valeurs et une bonne éducation.'],
    ['Les autorités', 'Que ceux qui dirigent cherchent l’intérêt de la nation avant le leur.'],
    ['Le réveil spirituel', 'Que les consciences s’éveillent et que l’Église porte ce réveil.'],
    ['La justice', 'Que les juges décident avec droiture et que les faibles soient défendus.'],
    ['L’unité', 'Que nos tribus et nos villages se reconnaissent dans un même pays.'],
    ['L’éducation', 'Que les élèves et les enseignants aient de quoi apprendre et transmettre.'],
    ['L’armée et la police', 'Qu’elles protègent la population et reviennent en paix auprès des leurs.'],
    ['Ceux qui souffrent', 'Que Dieu console et guérisse, et que les secours arrivent.'],
    ['Le travail', 'Que chacun puisse vivre dignement de son métier et servir le pays.'],
  ];
  const zone = document.querySelector('.jour');
  const liste = document.querySelector('.provinces');
  const ici = new Date();
  const jour = Math.floor(Date.UTC(ici.getFullYear(), ici.getMonth(), ici.getDate()) / 864e5);
  const duJour = jour % PROVINCES.length;

  function montrer(i) {
    const [nom, avec] = PROVINCES[i];
    zone.querySelector('.nom').textContent = nom;
    zone.querySelector('.date').textContent = i === duJour
      ? `Province du ${ici.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}`
      : 'La province que vous avez choisie';
    const depart = (jour + i) * 3 % SUJETS.length;
    const trois = [0, 1, 2].map(n => SUJETS[(depart + n) % SUJETS.length]);
    zone.querySelector('.sujets').replaceChildren(...trois.map(([titre, texte]) => {
      const li = document.createElement('li'), b = document.createElement('b');
      b.textContent = titre;
      li.append(b, texte);
      return li;
    }));
    const message = `Prions ensemble pour ${avec} (RDC).\n\n${trois.map(([t, x]) => `• ${t} : ${x}`).join('\n')}\n\nStructure de prière Losambo`;
    zone.querySelector('.partager').href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    liste?.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  }
  if (liste) {
    liste.replaceChildren(...PROVINCES.map(([nom], i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = nom;
      b.addEventListener('click', () => { montrer(i); zone.scrollIntoView({ block: 'nearest' }); });
      return b;
    }));
  }
  montrer(duJour);
}
