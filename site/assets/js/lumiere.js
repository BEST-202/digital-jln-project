{
  // Une lumière éclaire le logo ; chaque lettre projette son ombre à l'opposé.
  const scene = document.querySelector('.scene');
  const canvas = scene.querySelector('canvas');
  const logo = scene.querySelector('.logo');
  const ctx = canvas.getContext('2d');
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  const etroit = matchMedia('(max-width: 820px)');
  const LOIN = 40, ARRIVEE = 1300, REPOS = 2600; // longueur des ombres, en multiples de la distance à la lumière

  // Tracé SVG -> liste de points (les courbes sont découpées en segments).
  const formes = [...logo.querySelectorAll('path')].map(path => {
    const points = [];
    for (const [, type, args] of path.getAttribute('d').matchAll(/([MLC])([^MLCZ]*)/g)) {
      const n = args.trim().split(/[\s,]+/).map(Number);
      if (type !== 'C') { points.push([n[0], n[1]]); continue; }
      const [x0, y0] = points[points.length - 1];
      for (let i = 1; i <= 16; i++) {
        const t = i / 16, u = 1 - t;
        const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
        points.push([b[0] * x0 + b[1] * n[0] + b[2] * n[2] + b[3] * n[4],
                     b[0] * y0 + b[1] * n[1] + b[2] * n[3] + b[3] * n[5]]);
      }
    }
    return points;
  });

  let L, H, cadre;          // taille de la scène, position du logo
  let pointeur = null;      // position visée par la souris, de -1 à 1
  let decalage = -1;        // position actuelle de la lumière, de -1 à 1
  let image = 0, avant = 0;
  let debut = 0, pousse = calme.matches ? 1 : 0; // arrivée : les ombres s'étirent de 0 à 1

  function mesurer() {
    const s = scene.getBoundingClientRect(), r = logo.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    L = s.width; H = s.height;
    canvas.width = Math.round(L * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cadre = { x: r.left - s.left, y: r.top - s.top, l: r.width, h: r.height };
    dessiner();
  }

  // La lumière reste du côté du texte : les ombres ne passent jamais dessus.
  function lumiere() {
    const { x, y, l, h } = cadre;
    return etroit.matches
      ? [x + l * (.5 + decalage * .55), y - h * .6]
      : [x - l * .42, y + h * (.42 + decalage * .5)];
  }

  function dessiner() {
    const [lx, ly] = lumiere(), k = cadre.l / 379.5;
    const portee = pousse < 1 ? 8 * pousse ** 3 : LOIN;
    ctx.clearRect(0, 0, L, H);
    const halo = ctx.createRadialGradient(lx, ly, 0, lx, ly, cadre.l * 1.15);
    halo.addColorStop(0, 'rgba(255,253,246,1)');
    halo.addColorStop(.35, 'rgba(255,247,230,.7)');
    halo.addColorStop(1, 'rgba(255,244,222,0)');
    ctx.globalAlpha = pousse;
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, L, H);
    ctx.globalAlpha = 1;

    // Ombres douces, qui s'effacent en s'éloignant de la lumière.
    const ombre = ctx.createRadialGradient(lx, ly, cadre.l * .4, lx, ly, cadre.l * 2.6);
    ombre.addColorStop(0, 'rgba(29,69,86,.3)');
    ombre.addColorStop(1, 'rgba(29,69,86,0)');
    ctx.fillStyle = ombre;
    ctx.beginPath();
    for (const forme of formes) {
      const p = forme.map(([px, py]) => [cadre.x + (px - 66) * k, cadre.y + (py - 62) * k]);
      p.forEach((a, i) => {
        const b = p[(i + 1) % p.length];
        // Toujours le même sens de parcours, pour que les faces s'additionnent.
        const sens = (a[0] - lx) * (b[1] - ly) - (a[1] - ly) * (b[0] - lx) > 0;
        const [d, e] = sens ? [a, b] : [b, a];
        ctx.moveTo(d[0], d[1]);
        ctx.lineTo(d[0] + (d[0] - lx) * portee, d[1] + (d[1] - ly) * portee);
        ctx.lineTo(e[0] + (e[0] - lx) * portee, e[1] + (e[1] - ly) * portee);
        ctx.lineTo(e[0], e[1]);
        ctx.closePath();
      });
    }
    ctx.fill();
  }

  function animer(t) {
    image = requestAnimationFrame(animer);
    if (pousse === 1 && t - avant < 30) return; // ensuite, 30 images par seconde suffisent
    const dt = Math.min(t - avant, 100);
    avant = t;
    debut ||= t;
    pousse = Math.min(1, Math.max(pousse, (t - debut) / ARRIVEE));
    // Quelques secondes de mouvement, puis la lumière se pose, sauf si on la guide.
    const cible = pointeur ?? Math.sin(Math.min(t - debut, REPOS) / 1400) * .75;
    decalage += (cible - decalage) * (1 - Math.exp(-dt / 650));
    dessiner();
    if (t - debut > REPOS && Math.abs(cible - decalage) < .01) { cancelAnimationFrame(image); image = 0; }
  }

  function reprendre() { avant = performance.now(); image = requestAnimationFrame(animer); }

  function demarrer() {
    cancelAnimationFrame(image);
    image = 0;
    if (calme.matches) { decalage = -.75; pousse = 1; dessiner(); }
    else if (!document.hidden) image = requestAnimationFrame(animer);
  }

  // La lumière suit la souris, ou le doigt posé sur la page.
  scene.addEventListener('pointermove', e => {
    const s = scene.getBoundingClientRect();
    pointeur = etroit.matches ? (e.clientX - s.left) / L * 2 - 1 : (e.clientY - s.top) / H * 2 - 1;
    if (!image && !calme.matches) reprendre();
  });
  for (const fin of ['pointerleave', 'pointercancel']) scene.addEventListener(fin, () => { pointeur = null; if (!image && !calme.matches) reprendre(); });
  document.addEventListener('visibilitychange', demarrer);
  calme.addEventListener('change', demarrer);
  const taille = new ResizeObserver(mesurer);
  taille.observe(scene);
  taille.observe(logo);
  mesurer();
  demarrer();
}
