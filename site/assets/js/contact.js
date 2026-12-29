{
  // ---- Destination des messages : c'est ici qu'on la change. ----
  const WHATSAPP = '243999964995'; // numéro international, sans + ni espaces
  const EMAIL = '';                // si une adresse est indiquée, elle remplace WhatsApp
  // ----------------------------------------------------------------

  const sections = [...document.querySelectorAll('main section')];
  const liens = [...document.querySelectorAll('.onglets a')];
  const pret = document.getElementById('pret');
  const bouton = pret.querySelector('.bouton');
  const copier = pret.querySelector('[data-copier]');
  let actuelle;

  document.documentElement.classList.add('js');
  bouton.textContent = EMAIL ? 'Ouvrir ma messagerie' : 'Envoyer sur WhatsApp';
  pret.querySelector('[data-consigne]').textContent = EMAIL
    ? 'Il n’est pas encore envoyé. Ouvrez votre messagerie, puis envoyez-le.'
    : 'Il n’est pas encore envoyé. Ouvrez WhatsApp, puis appuyez sur Envoyer.';
  for (const note of document.querySelectorAll('[data-note]')) note.textContent = EMAIL
    ? 'Ce site n’enregistre rien. Vous enverrez votre message par e-mail, et la mission verra votre adresse.'
    : 'Ce site n’enregistre rien. Vous enverrez votre message par WhatsApp, et la mission verra votre numéro.';

  function afficher() {
    const avant = sections.indexOf(actuelle);
    actuelle = sections.find(s => '#' + s.id === location.hash) || sections[0];
    const i = sections.indexOf(actuelle);
    document.body.dataset.onglet = actuelle.id; // couleur de la page
    // Première arrivée : le contenu monte. Ensuite : il vient de la droite ou de la gauche.
    const cote = avant < 0 || avant === i ? 0 : Math.sign(i - avant);
    actuelle.style.setProperty('--dx', `${cote * 36}px`);
    actuelle.style.setProperty('--dy', cote ? '0px' : '16px');
    pret.hidden = true;
    for (const s of sections) s.hidden = s !== actuelle;
    for (const a of liens) {
      if (a.hash === '#' + actuelle.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }

  // Un lien vers le formulaire déjà affiché ne déclenche pas « hashchange ».
  for (const a of liens) a.addEventListener('click', () => setTimeout(afficher));
  addEventListener('hashchange', () => {
    afficher();
    if (location.hash) actuelle.scrollIntoView();
  });

  const deux = n => String(n).padStart(2, '0');
  const jour = document.getElementById('rdv-jour');
  const auj = new Date();
  jour.min = `${auj.getFullYear()}-${deux(auj.getMonth() + 1)}-${deux(auj.getDate())}`;

  // Clinique de l'âme : chaque mardi et jeudi, à partir de demain. Un autre jour : rendez-vous exceptionnel.
  const JOURS_CLINIQUE = [2, 4]; // 0 = dimanche, 2 = mardi, 4 = jeudi
  // Heures possibles sur rendez-vous. Le mardi avant 15 h, on vient sans rendez-vous.
  const HEURES = {
    2: { min: '15:00', max: '', texte: 'Le mardi, à partir de 15\u00a0h.' },
    4: { min: '08:00', max: '12:00', texte: 'Le jeudi, de 8\u00a0h à 12\u00a0h.' },
  };
  const SEMAINES = 12;           // nombre de semaines proposées
  const enClair = date => date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const dates = document.getElementById('rdv-dates');
  const autres = dates.querySelector('button');
  const exception = document.getElementById('rdv-type-2');
  const VISIBLES = 12;           // dates affichées avant « Voir d'autres dates »
  let nombre = 0;
  for (let i = 1; i <= SEMAINES * 7; i++) {
    const date = new Date(auj.getFullYear(), auj.getMonth(), auj.getDate() + i);
    if (!JOURS_CLINIQUE.includes(date.getDay())) continue;
    const pastille = document.createElement('label');
    const choix = Object.assign(document.createElement('input'), {
      type: 'radio', id: `rdv-date-${date.getFullYear()}-${deux(date.getMonth() + 1)}-${deux(date.getDate())}`,
      name: 'Créneau', value: enClair(date), required: true,
    });
    choix.dataset.nom = 'Jour souhaité';
    choix.dataset.semaine = date.getDay();
    if (!nombre) choix.dataset.erreur = 'Choisissez un mardi ou un jeudi.';
    const texte = document.createElement('span');
    const numero = document.createElement('b');
    numero.textContent = date.getDate();
    texte.append(date.toLocaleDateString('fr-FR', { weekday: 'long' }), numero, date.toLocaleDateString('fr-FR', { month: 'long' }));
    pastille.append(choix, texte);
    pastille.hidden = nombre++ >= VISIBLES;
    autres.before(pastille);
  }
  autres.addEventListener('click', () => {
    const suivantes = [...dates.querySelectorAll('label[hidden]')];
    for (const l of suivantes) l.hidden = false;
    autres.hidden = true;
    suivantes[0].querySelector('input').focus();
  });
  function choisirType() {
    dates.hidden = dates.disabled = exception.checked;
    jour.closest('label').hidden = jour.disabled = !exception.checked;
    document.getElementById('rdv-type-note').hidden = !exception.checked;
  }
  // L'heure demandée doit tomber dans les heures du jour choisi.
  const heure = document.getElementById('rdv-heure');
  const plage = document.getElementById('rdv-plage');
  const plageGenerale = plage.textContent;
  function choisirHeures() {
    const choix = dates.querySelector('input:checked');
    const h = !exception.checked && choix ? HEURES[choix.dataset.semaine] : null;
    heure.min = h ? h.min : '';
    heure.max = h ? h.max : '';
    heure.dataset.erreur = h ? `${h.texte} Choisissez une heure.` : 'Choisissez une heure.';
    plage.textContent = exception.checked ? '' : h ? h.texte : plageGenerale;
    if (heure.value || heure.hasAttribute('aria-invalid')) verifier(heure);
  }
  exception.form.addEventListener('change', () => { choisirType(); choisirHeures(); });
  choisirType();
  choisirHeures();

  // Menu des pasteurs : la ligne fermée reprend la photo et le nom du choix en cours.
  const menu = document.querySelector('.pasteurs details');
  const resume = menu.querySelector('summary');
  function montrerPasteur() {
    const [image, nom] = [...menu.querySelector('label:has(:checked)').children].slice(1).map(el => el.cloneNode(true));
    nom.id = 'rdv-past-choix';
    resume.replaceChildren(image, nom);
  }
  function fermer() {
    if (!menu.open) return;
    if (menu.contains(document.activeElement)) resume.focus({ preventScroll: true });
    menu.open = false;
  }
  // Seulement pour ce choix : refaire la ligne pendant qu'on la touche empêcherait le menu de s'ouvrir.
  menu.addEventListener('change', montrerPasteur);
  // Un toucher choisit et referme. Au clavier, les flèches parcourent la liste ; Entrée ou Échap referme.
  menu.querySelector('.liste').addEventListener('click', e => { if (e.target.matches('input') && e.detail > 0) fermer(); });
  menu.addEventListener('keydown', e => {
    if (!menu.open || e.key !== 'Escape' && !(e.key === 'Enter' && e.target.matches('input'))) return;
    e.preventDefault();
    fermer();
  });
  menu.addEventListener('toggle', () => {
    if (menu.open) menu.querySelector('.liste').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  document.addEventListener('pointerdown', e => { if (!menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; });
  montrerPasteur();

  function rediger(form) {
    const lignes = [];
    for (const champ of form.elements) {
      if (champ.matches(':disabled')) continue;
      if (champ.type === 'radio' && !champ.checked) continue;
      let valeur = champ.name ? champ.value.trim() : '';
      if (!valeur) continue;
      if (champ.type === 'date') {
        const [a, m, j] = valeur.split('-').map(Number);
        valeur = enClair(new Date(a, m - 1, j));
      }
      if (champ.type === 'time') valeur = valeur.replace(':', ' h ');
      lignes.push(`${champ.dataset.nom || champ.name} : ${valeur}`);
    }
    return `${form.dataset.titre}\n\n${lignes.join('\n')}`;
  }

  // Erreurs écrites sous le champ, retirées dès que la saisie est bonne.
  function verifier(champ) {
    if (!champ.dataset.erreur || champ.matches(':disabled')) return true;
    const bon = champ.validity.valid && champ.value.trim() !== '';
    let texte = document.getElementById(champ.id + '-erreur');
    if (bon) {
      texte?.remove();
      champ.removeAttribute('aria-invalid');
      if (champ.dataset.aide) champ.setAttribute('aria-describedby', champ.dataset.aide);
      else champ.removeAttribute('aria-describedby');
    } else if (texte) {
      texte.textContent = champ.dataset.erreur;
    } else {
      texte = document.createElement('span');
      texte.id = champ.id + '-erreur';
      texte.className = 'erreur';
      texte.textContent = champ.dataset.erreur;
      if (champ.type === 'radio') champ.closest('fieldset').append(texte);
      else champ.closest('label').append(texte);
      champ.setAttribute('aria-invalid', 'true');
      champ.setAttribute('aria-describedby', [texte.id, champ.dataset.aide].filter(Boolean).join(' '));
    }
    return bon;
  }

  for (const form of document.forms) form.noValidate = true;
  for (const form of document.forms) form.addEventListener('input', e => {
    for (const champ of form.querySelectorAll('[aria-invalid]')) if (champ === e.target || champ.name === e.target.name) verifier(champ);
  });
  for (const form of document.forms) form.addEventListener('submit', e => {
    e.preventDefault();
    const faux = [...form.elements].filter(champ => !verifier(champ));
    if (faux.length) {
      faux[0].focus({ preventScroll: true });
      faux[0].scrollIntoView({ block: 'center' });
      return;
    }
    const message = rediger(form);
    pret.querySelector('pre').textContent = message;
    bouton.href = EMAIL
      ? `mailto:${EMAIL}?subject=${encodeURIComponent(form.dataset.titre)}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`
      : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    copier.textContent = 'Copier le message';
    actuelle.hidden = true;
    pret.hidden = false;
    pret.focus({ preventScroll: true });
    pret.scrollIntoView();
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
  pret.querySelector('.retour').addEventListener('click', () => {
    afficher();
    actuelle.querySelector('input,textarea').focus({ preventScroll: true });
    actuelle.scrollIntoView();
  });

  afficher();
}
