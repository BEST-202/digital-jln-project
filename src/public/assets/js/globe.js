{
  // Le globe des églises : la Terre est dessinée par la carte graphique (WebGL), sans bibliothèque.
  // On le tourne au doigt ou à la souris ; un nom de la liste y conduit. Sans WebGL, la liste suffit.
  // Image de la Terre : NASA, domaine public.
  const planete = document.querySelector('.planete');
  const [terre, points] = planete.querySelectorAll('canvas');
  const fiche = document.querySelector('.fiche');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RAD = Math.PI / 180;
  const boutons = [...document.querySelectorAll('[data-lieu]')];
  const lieux = boutons.map(b => { const [lat, lon] = b.dataset.lieu.split(' ').map(Number); return { b, lat, lon }; });
  const vue = { lat: 12, lon: -30, zoom: 1 };
  let vers = { lat: 6, lon: 16, zoom: 1 };
  let choisi = null, prise = null, repos = true, visible = false, image = 0, pret = false, avant = 0;

  // ---- La fiche de la ville choisie
  const choisir = lieu => {
    choisi = lieu;
    boutons.forEach(b => b.setAttribute('aria-pressed', b === lieu.b));
    const { nom, adresse, parcours } = lieu.b.dataset; // « parcours » : ville de notre histoire, pas un lieu de culte annoncé
    const [titre, texte, lien] = fiche.children;
    titre.textContent = nom;
    texte.textContent = adresse || (parcours !== undefined ? 'Une ville de notre parcours international.' : 'Écrivez-nous : nous vous donnerons l’adresse.');
    lien.textContent = parcours !== undefined ? 'Nous écrire' : adresse ? 'Préparer ma visite' : 'Demander l’adresse';
    lien.href = 'https://wa.me/243999964995?text=' + encodeURIComponent(parcours !== undefined ? `Bonjour, je voudrais des informations sur JLN à ${nom}.` : `Bonjour, je voudrais venir pour la première fois. Ma ville est : ${nom}`);
  };
  const montrer = lieu => {
    choisir(lieu);
    fiche.classList.remove('change'); void fiche.offsetWidth; fiche.classList.add('change');
    repos = false;
    // Par le chemin le plus court.
    const ecart = ((lieu.lon - vue.lon + 540) % 360 + 360) % 360 - 180;
    vers = { lat: lieu.lat, lon: vue.lon + ecart, zoom: lieu.lat > 20 ? 1.7 : 1.9 };
    lancer();
  };
  lieux.forEach(l => l.b.addEventListener('click', () => {
    montrer(l);
    // Sur téléphone, le globe est au-dessus de la liste : on y remonte.
    if (planete.getBoundingClientRect().bottom < innerHeight * .35) planete.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
  }));

  // ---- Dessin
  const gl = terre.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  const ctx = points.getContext('2d');
  let u = null;
  if (gl) {
    const prog = gl.createProgram();
    const nuance = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(prog, s); };
    nuance(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
    nuance(gl.FRAGMENT_SHADER, `precision highp float;
      uniform vec2 taille,centre;uniform float rayon,entree;uniform sampler2D carte;
      void main(){
        vec2 p=(gl_FragCoord.xy-taille*.5)/rayon;float d=length(p);
        // Halo de l'atmosphère, plus fort en haut à gauche, d'où vient la lumière.
        float cote=.55+.45*dot(normalize(p+1e-5),normalize(vec2(-.6,.8)));
        float halo=exp(-max(d-1.,0.)*9.)*.55*cote;
        vec3 ciel=vec3(.42,.68,.82);
        vec4 fond=vec4(ciel*halo,halo);
        if(d>=1.){gl_FragColor=fond*entree;return;}
        float z=sqrt(1.-d*d),c=cos(centre.x),s=sin(centre.x);
        float y=p.y*c+z*s,zz=z*c-p.y*s;
        float lat=asin(clamp(y,-1.,1.)),lon=centre.y+atan(p.x,zz);
        vec3 t=texture2D(carte,vec2(fract(lon/6.2831853+.5),.5-lat/3.14159265)).rgb;
        float lum=.62+.55*max(dot(vec3(p,z),normalize(vec3(-.45,.5,.75))),0.);
        t=t*lum*vec3(1.,1.04,1.08)+ciel*pow(1.-z,3.)*.75*cote;
        float bord=smoothstep(1.,1.-2.5/rayon,d);
        gl_FragColor=mix(fond,vec4(t,1.),bord)*entree;
      }`);
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.bindAttribLocation(prog, 0, 'p');
      gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
      u = Object.fromEntries(['taille', 'centre', 'rayon', 'entree'].map(n => [n, gl.getUniformLocation(prog, n)]));
    }
  }

  const mesurer = () => {
    const e = Math.min(devicePixelRatio || 1, 2);
    for (const c of [terre, points]) { c.width = Math.round(planete.clientWidth * e); c.height = Math.round(planete.clientHeight * e); }
    if (gl) gl.viewport(0, 0, terre.width, terre.height);
    lancer();
  };
  const rayon = () => Math.min(terre.width, terre.height) * .43 * vue.zoom;
  const placer = (lat, lon) => {
    const a = lat * RAD, b = (lon - vue.lon) * RAD, c = vue.lat * RAD, r = rayon();
    return {
      x: points.width / 2 + r * Math.cos(a) * Math.sin(b),
      y: points.height / 2 - r * (Math.cos(c) * Math.sin(a) - Math.sin(c) * Math.cos(a) * Math.cos(b)),
      z: Math.sin(c) * Math.sin(a) + Math.cos(c) * Math.cos(a) * Math.cos(b),
    };
  };
  let entree = 0;
  const dessiner = t => {
    if (!u || !pret) return;
    gl.uniform2f(u.taille, terre.width, terre.height);
    gl.uniform2f(u.centre, vue.lat * RAD, vue.lon * RAD);
    gl.uniform1f(u.rayon, rayon());
    gl.uniform1f(u.entree, entree);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const e = points.width / planete.clientWidth;
    ctx.clearRect(0, 0, points.width, points.height);
    ctx.globalAlpha = entree;
    // La ville choisie se dessine en dernier, par-dessus ses voisines.
    for (const l of [...lieux.filter(l => l !== choisi), choisi]) {
      if (!l) continue;
      const p = placer(l.lat, l.lon);
      if (p.z < .05) continue;
      const actif = l === choisi;
      if (actif) {
        const o = calme ? .5 : t / 2200 % 1;
        ctx.beginPath(); ctx.arc(p.x, p.y, (8 + 26 * o) * e, 0, 7);
        ctx.fillStyle = `rgb(245 134 52/${.45 * (1 - o)})`; ctx.fill();
      }
      ctx.beginPath(); ctx.arc(p.x, p.y, (actif ? 7 : 4) * e, 0, 7);
      if (!actif && l.b.dataset.parcours !== undefined) { ctx.lineWidth = 1.5 * e; ctx.strokeStyle = '#fff'; ctx.stroke(); continue; }
      ctx.fillStyle = actif ? '#f58634' : '#fff'; ctx.fill();
      if (actif) { ctx.lineWidth = 2 * e; ctx.strokeStyle = '#fff'; ctx.stroke(); }
    }
  };
  const boucle = t => {
    const dt = Math.min(t - avant, 50); avant = t;
    if (repos && !calme) vers.lon += dt * .0035;
    const k = calme ? 1 : 1 - Math.exp(-dt / 260);
    for (const c of ['lat', 'lon', 'zoom']) vue[c] += (vers[c] - vue[c]) * (prise ? 1 : k);
    if (pret) entree = calme ? 1 : Math.min(1, entree + dt / 900);
    dessiner(t);
    image = visible && !calme ? requestAnimationFrame(boucle) : 0;
  };
  function lancer() { if (!image && visible) image = requestAnimationFrame(t => { avant = t; boucle(t); }); }

  // ---- Tourner à la main
  planete.addEventListener('pointerdown', e => {
    prise = { x: e.clientX, y: e.clientY };
    vers = { ...vue }; repos = false;
    planete.setPointerCapture(e.pointerId);
  });
  planete.addEventListener('pointermove', e => {
    if (!prise) return;
    const f = 90 / (rayon() / (points.width / planete.clientWidth)) * .64;
    vers.lon -= (e.clientX - prise.x) * f;
    vers.lat = Math.max(-75, Math.min(75, vers.lat + (e.clientY - prise.y) * f));
    prise = { x: e.clientX, y: e.clientY };
    lancer();
  });
  for (const fin of ['pointerup', 'pointercancel']) planete.addEventListener(fin, () => { prise = null; });

  // ---- L'image de la Terre ne se charge qu'à l'approche du globe.
  const charger = async () => {
    const img = new Image();
    // Si le navigateur refuse la lecture directe du fichier, on passe par une image ordinaire.
    img.src = await fetch(terre.dataset.image).then(r => r.blob()).then(b => URL.createObjectURL(b)).catch(() => terre.dataset.image);
    await img.decode();
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [cle, val] of [['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE'], ['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + cle], gl[val]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    URL.revokeObjectURL(img.src);
    pret = true;
    lancer();
  };
  // eglises#paris ouvre le globe sur Paris.
  const lireAdresse = () => {
    const l = lieux.find(l => l.b.id && l.b.id === location.hash.slice(1));
    if (!l) return false;
    montrer(l);
    return true;
  };
  addEventListener('hashchange', lireAdresse);
  if (!lireAdresse()) choisir(lieux[0]);
  if (u) {
    let demande = false;
    new IntersectionObserver(([v]) => {
      visible = v.isIntersecting;
      if (visible && !demande) { demande = true; charger().catch(() => planete.remove()); }
      lancer();
    }, { rootMargin: '300px' }).observe(planete);
    new ResizeObserver(mesurer).observe(planete);
  } else planete.remove();
}
