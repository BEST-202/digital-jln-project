// Signale une page vue à compter.php. Ni cookie ni enregistrement sur l'appareil du visiteur.
{
  const compter = () => {
    const vue = new URLSearchParams({
      p: location.pathname,
      r: document.referrer,
      f: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    });
    // Facebook ajoute « fbclid » aux liens, même quand son application cache la provenance.
    if (/[?&]fbclid=/.test(location.search)) vue.set('r', 'https://www.facebook.com/');
    navigator.sendBeacon?.('/visites/compter.php', vue);
  };
  if (navigator.webdriver) { /* navigateur piloté par un programme */ }
  else if (document.prerendering) document.addEventListener('prerenderingchange', compter, { once: true });
  else compter();
}
