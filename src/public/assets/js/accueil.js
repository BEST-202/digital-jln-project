{
  // L'en-tête est posé sur la photo, puis devient blanc dès qu'on descend.
  const haut = document.querySelector('.haut');
  const poser = () => haut.classList.toggle('pose', scrollY > 40);
  addEventListener('scroll', poser, { passive: true });
  poser();

  // Sept centres : la bande survolée, touchée ou atteinte au clavier s'ouvre.
  const bandes = [...document.querySelectorAll('.centres li')];
  const large = matchMedia('(min-width:1001px)');
  const ouvrir = li => bandes.forEach(b => b.classList.toggle('ouverte', b === li));
  ouvrir(bandes[0]);
  for (const li of bandes) {
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') ouvrir(li); });
    li.addEventListener('focusin', () => { if (li.querySelector(':focus-visible')) ouvrir(li); });
    // Au doigt sur une grande tablette, le premier appui ouvre et le second suit le lien.
    li.addEventListener('click', e => {
      if (!large.matches || li.classList.contains('ouverte')) return;
      e.preventDefault();
      ouvrir(li);
    });
  }
}
