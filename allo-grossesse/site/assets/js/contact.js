{
  // ---- Destination des messages : c'est ici qu'on la change. ----
  const WHATSAPP = '243810500503'; // numéro international, sans + ni espaces
  // Changer aussi le numéro affiché dans contact.html et dans le pied de chaque page.
  // ----------------------------------------------------------------
  const form = document.querySelector('form');
  const pret = document.querySelector('.pret');
  const envoyer = pret.querySelector('.bouton');
  const copier = pret.querySelector('[data-copier]');
  const semaines = document.getElementById('semaines');
  const enceinte = document.getElementById('sit-bebe');
  form.noValidate = true;

  // Les liens « contact#desir » et « contact#bebe » cochent la bonne situation.
  function situation() {
    const choix = document.getElementById(`sit-${location.hash.slice(1)}`);
    if (choix) choix.checked = true;
    adapter();
  }
  function adapter() {
    semaines.closest('label').hidden = semaines.disabled = !enceinte.checked;
  }
  form.addEventListener('change', adapter);
  addEventListener('hashchange', situation);
  situation();

  // Chaque erreur s'écrit sous son champ et disparaît dès que la réponse est bonne.
  function verifier(champ) {
    const note = document.getElementById(`${champ.id}-erreur`);
    if (!note) return true;
    const bon = champ.disabled || (champ.validity.valid && (!champ.required || champ.value.trim() !== ''));
    note.hidden = bon;
    if (bon) champ.removeAttribute('aria-invalid');
    else champ.setAttribute('aria-invalid', 'true');
    return bon;
  }
  form.addEventListener('input', e => { if (e.target.hasAttribute('aria-invalid')) verifier(e.target); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const faux = [...form.elements].filter(c => !verifier(c));
    if (faux.length) return faux[0].focus();
    const lignes = [];
    for (const c of form.elements) {
      if (!c.name || c.disabled || (c.type === 'radio' && !c.checked) || !c.value.trim()) continue;
      lignes.push(`${c.name} : ${c.value.trim()}`);
    }
    const message = `Demande à Allô Grossesse\n\n${lignes.join('\n')}`;
    pret.querySelector('pre').textContent = message;
    envoyer.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    copier.textContent = 'Copier le message';
    copier.classList.remove('fait');
    form.hidden = true;
    pret.hidden = false;
    pret.focus();
  });

  copier.addEventListener('click', async () => {
    const pre = pret.querySelector('pre');
    try {
      await navigator.clipboard.writeText(pre.textContent);
      copier.textContent = 'Message copié';
      copier.classList.add('fait');
    } catch {
      getSelection().selectAllChildren(pre);
      copier.textContent = 'Texte sélectionné, copiez-le';
    }
  });
  pret.querySelector('[data-retour]').addEventListener('click', () => {
    pret.hidden = true;
    form.hidden = false;
    form.querySelector('textarea').focus();
  });
}
