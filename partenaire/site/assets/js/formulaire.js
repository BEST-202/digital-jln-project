{
  // ---- Destination des messages : c'est ici qu'on la change. ----
  const WHATSAPP = '243999964995'; // numéro international, sans + ni espaces
  // Changer aussi le numéro affiché dans le pied de chaque page et dans donner.html.
  // ----------------------------------------------------------------
  const form = document.querySelector('form');
  const facons = [...form.querySelectorAll('[name=facon]')];
  const nom = form.querySelector('#nom'), ville = form.querySelector('#ville'), mot = form.querySelector('#mot');
  const aide = document.getElementById('mot-aide'), bulle = document.querySelector('.bulle');
  const envoyer = document.getElementById('envoyer'), copier = document.getElementById('copier');

  const AIDES = {
    priere: 'Par exemple, un sujet que vous portez déjà.',
    finances: 'Par exemple, l’activité que vous voulez soutenir. N’écrivez ni code ni mot de passe.',
    materiel: 'Par exemple, le bien ou l’équipement, et où il se trouve.',
    temps: 'Par exemple, votre métier et vos jours libres.',
    experience: 'Par exemple, votre domaine et vos années de pratique.',
  };

  function composer() {
    const choix = facons.filter(f => f.checked);
    const lignes = ['Bonjour, je souhaite devenir partenaire de JLN Mission.'];
    if (choix.length) lignes.push('', ...choix.map(f => `• ${f.value}`));
    if (mot.value.trim()) lignes.push('', mot.value.trim());
    if (nom.value.trim() || ville.value.trim()) lignes.push('', [nom.value.trim(), ville.value.trim()].filter(Boolean).join(', '));
    const message = lignes.join('\n');
    bulle.textContent = message;
    envoyer.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    aide.textContent = AIDES[choix.at(-1)?.id.slice(6)] ?? 'Quelques mots suffisent.';
    return message;
  }

  // Chaque erreur s'écrit sous son champ et disparaît dès que la réponse est bonne.
  function verifier() {
    const fautes = [];
    const noter = (champ, note, bon) => {
      document.getElementById(note).hidden = bon;
      champ.toggleAttribute('aria-invalid', false);
      if (!bon) { if (champ === nom) champ.setAttribute('aria-invalid', 'true'); fautes.push(champ); }
    };
    noter(facons[0], 'facon-erreur', facons.some(f => f.checked));
    noter(nom, 'nom-erreur', nom.value.trim() !== '');
    return fautes;
  }
  let essaye = false;
  const pret = e => {
    essaye = true;
    const fautes = verifier();
    if (!fautes.length) return true;
    e.preventDefault();
    fautes[0].focus();
    return false;
  };

  form.addEventListener('submit', e => { e.preventDefault(); envoyer.click(); });
  form.addEventListener('input', () => { composer(); if (essaye) verifier(); });
  envoyer.addEventListener('click', pret);
  copier.addEventListener('click', async e => {
    if (!pret(e)) return;
    try {
      await navigator.clipboard.writeText(composer());
      copier.textContent = 'Message copié';
    } catch {
      getSelection().selectAllChildren(bulle);
      copier.textContent = 'Texte sélectionné, copiez-le';
    }
    setTimeout(() => { copier.textContent = 'Copier le message'; }, 3000);
  });

  // « devenir-partenaire#priere » arrive avec la bonne case cochée.
  const cocher = () => {
    const f = facons.find(c => c.id === `facon-${location.hash.slice(1)}`);
    if (f) f.checked = true;
    composer();
  };
  addEventListener('hashchange', cocher);
  cocher();
}
