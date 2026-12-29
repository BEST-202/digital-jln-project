{
  // ---- Destination des messages : c'est ici qu'on la change. ----
  const WHATSAPP = '243999964995'; // numéro international, sans + ni espaces
  // Changer aussi le numéro affiché dans contact.html et aider.html.
  // ----------------------------------------------------------------
  const form = document.querySelector('form');
  const pret = document.querySelector('.pret');
  const envoyer = pret.querySelector('a');
  const copier = pret.querySelector('[data-copier]');
  const message = document.getElementById('message');
  const erreur = document.getElementById('message-erreur');
  const groupes = [...form.querySelectorAll('[data-pour]')];
  form.noValidate = true;

  // Seules les questions utiles restent affichées.
  function adapter() {
    const choix = form.querySelector('[name="Demande"]:checked').id;
    for (const g of groupes) g.hidden = g.disabled = g.dataset.pour !== choix;
    document.getElementById('avis-don').hidden = choix !== 'aider' || !document.getElementById('dons').checked;
  }
  // « contact#besoin », « contact#aider » ou « contact#priere » cochent la bonne réponse.
  function arriver() {
    const c = document.getElementById(location.hash.slice(1));
    if (c?.type === 'radio') {
      c.checked = true;
      if (c.closest('[data-pour="aider"]')) document.getElementById('aider').checked = true;
    }
    adapter();
  }
  form.addEventListener('change', adapter);
  addEventListener('hashchange', arriver);
  arriver();

  function verifier() {
    const bon = message.value.trim() !== '';
    erreur.hidden = bon;
    if (bon) message.removeAttribute('aria-invalid');
    else message.setAttribute('aria-invalid', 'true');
    return bon;
  }
  message.addEventListener('input', () => { if (message.hasAttribute('aria-invalid')) verifier(); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!verifier()) return message.focus();
    const lignes = [];
    for (const c of form.elements) {
      if (!c.name || c.matches(':disabled') || (c.type === 'radio' && !c.checked) || !c.value.trim()) continue;
      lignes.push(`${c.name} : ${c.value.trim()}`);
    }
    const texte = `Message pour Refuge d’Amour\n\n${lignes.join('\n')}`;
    pret.querySelector('pre').textContent = texte;
    envoyer.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`;
    copier.textContent = 'Copier le message';
    form.hidden = true;
    pret.hidden = false;
    pret.focus({ preventScroll: true });
    pret.scrollIntoView({ block: 'start' });
  });
  copier.addEventListener('click', async () => {
    const pre = pret.querySelector('pre');
    try {
      await navigator.clipboard.writeText(pre.textContent);
      copier.textContent = 'Message copié';
    } catch {
      getSelection().selectAllChildren(pre);
      copier.textContent = 'Texte sélectionné, copiez-le';
    }
  });
  pret.querySelector('[data-retour]').addEventListener('click', () => {
    pret.hidden = true;
    form.hidden = false;
    message.focus();
  });
}
