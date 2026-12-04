// Menu mobile et année du pied de page. Le site reste lisible sans JavaScript.
(function () {
  var bouton = document.querySelector('.bouton-menu');
  var nav = document.getElementById('menu');
  if (bouton && nav) {
    bouton.addEventListener('click', function () {
      var ouvert = nav.classList.toggle('ouvert');
      bouton.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });
  }
  var annee = document.getElementById('annee');
  if (annee) annee.textContent = new Date().getFullYear();
})();
