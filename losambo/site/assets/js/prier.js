{
  // Chaque jour, une province et trois sujets. Le tour des 26 provinces recommence sans fin.
  // Pour changer un sujet, modifier la liste SUJETS ci-dessous.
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

  const $ = s => document.querySelector(s);
  const carte = $('.carte'), commencer = $('.commencer'), choix = $('.autre select');
  const forme = i => carte.querySelector(`[data-p="${i}"]`);
  const ici = new Date();
  const jour = Math.floor(Date.UTC(ici.getFullYear(), ici.getMonth(), ici.getDate()) / 864e5);
  const duJour = jour % PROVINCES.length;
  let choisie = duJour;

  const sujets = i => [0, 1, 2].map(n => SUJETS[((jour + i) * 3 + n) % SUJETS.length]);

  function montrer(i) {
    choisie = i;
    const [nom, avec] = PROVINCES[i];
    $('.nom').textContent = nom;
    $('.date').textContent = i === duJour
      ? `Aujourd’hui, ${ici.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}`
      : 'Vous avez choisi';
    commencer.textContent = `Prier pour ${avec}`;
    choix.value = i;
    carte.querySelectorAll('[data-p]').forEach(p => p.classList.toggle('choisie', +p.dataset.p === i));
  }

  // La carte : les provinces déjà portées pendant ce tour restent allumées.
  PROVINCES.forEach(([nom], i) => {
    choix.add(new Option(i === duJour ? `${nom} (aujourd’hui)` : nom, i));
    if (i < duJour) forme(i).classList.add('portee');
  });
  $('.compte').textContent = `Jour ${duJour + 1} sur ${PROVINCES.length}`;
  $('.autre').hidden = false;
  carte.addEventListener('click', e => { if (e.target.dataset.p) montrer(+e.target.dataset.p); });
  choix.addEventListener('change', () => montrer(+choix.value));
  montrer(duJour);

  // La prière guidée : un sujet à la fois, puis le partage.
  const guide = document.createElement('dialog');
  guide.className = 'guide';
  guide.setAttribute('aria-labelledby', 'guide-titre');
  guide.innerHTML = `<header><div class="pas" aria-hidden="true"><i></i><i></i><i></i></div><span class="lieu"></span><button type="button" class="lien" data-fermer>Quitter</button></header>
    <div class="scene"><svg class="forme" aria-hidden="true"><path/></svg><div aria-live="polite"><h2 id="guide-titre" tabindex="-1"></h2><p class="texte"></p></div></div>
    <footer><button type="button" class="bouton" data-suite></button><a class="bouton whatsapp" target="_blank" rel="noopener">Partager les sujets</a><button type="button" class="lien" data-retour>Revenir</button></footer>`;
  document.body.append(guide);
  const g = s => guide.querySelector(s);
  let pas = 0;

  function etape(n) {
    pas = n;
    const [, avec] = PROVINCES[choisie], trois = sujets(choisie), fin = n === trois.length;
    g('h2').textContent = fin ? 'Amen' : trois[n][0];
    g('.texte').textContent = fin ? `Vous avez prié pour ${avec}. Invitez quelqu’un à continuer.` : trois[n][1];
    guide.querySelectorAll('.pas i').forEach((b, i) => b.classList.toggle('fait', i <= n));
    g('[data-suite]').hidden = fin;
    g('[data-suite]').textContent = n === trois.length - 1 ? 'Terminer' : 'Sujet suivant';
    g('.whatsapp').hidden = !fin;
    g('[data-retour]').hidden = n === 0;
    g('[data-fermer]').textContent = fin ? 'Fermer' : 'Quitter';
    g('h2').focus();
  }
  commencer.addEventListener('click', e => {
    e.preventDefault();
    const [nom, avec] = PROVINCES[choisie], trace = forme(choisie), b = trace.getBBox();
    g('.forme').setAttribute('viewBox', `${b.x} ${b.y} ${b.width} ${b.height}`);
    g('.forme path').setAttribute('d', trace.getAttribute('d'));
    g('.lieu').textContent = nom;
    const liste = sujets(choisie).map(([t, x]) => `${t} : ${x}`).join('\n\n');
    g('.whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`Prions ensemble pour ${avec} (RDC).\n\n${liste}\n\nStructure de prière Losambo`)}`;
    guide.showModal();
    etape(0);
  });
  g('[data-suite]').addEventListener('click', () => etape(pas + 1));
  g('[data-retour]').addEventListener('click', () => etape(pas - 1));
  g('[data-fermer]').addEventListener('click', () => guide.close());
}
