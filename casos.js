/* Diseño único para la ventana "Ver caso": 2 imágenes 16:9, paleta en código y texto a color.
   Se carga DESPUÉS del </script> principal: <script src="casos.js"></script> */
(() => {
  /* PALETAS: corrige o agrega aquí los HEX (por id de proyecto).
     Las marcas que no estén se detectan automáticamente desde su logo. */
  const PALETAS = {
    1:  ['#F41300', '#14C97D', '#F8CB30', '#006E7F'],   // Andén
    5:  ['#E02322', '#333332', '#C9CCD1', '#FFFFFF'],   // Código Sports
    6: ['#F9C64D', '#BD3B02', '#F87A0B', '#F6D527'],     // Circles Of The Self
    9: ['#DFDE3B', '#FCBA3B', '#FF3C82', '#2FD4A7', '#FC5B3A'],  // Tákim
    12: ['#012840', '#91CDF2', '#D9CD23', '#8C851F', '#F2F2F2'],  // FLUSH
    14: ['#2A8FE6', '#FFFF93', '#520E00', '#FFFFFF'],   // Oreja de Caldero
    15: ['#F2B705', '#5C0A0A', '#FFFFFF'],            // Cañaña
    16: ['#F92D1A', '#2E4C8C', '#FFF3E1', '#FFFFFF', '#FF8E00']  // Ñapa
  };
  /* FONDO de la foto principal de cada marca. Escribe un HEX para personalizarlo;
     si queda vacío (''), se usa el color más oscuro de su paleta. */
  const FONDOS = {
    1: '#F8CB30',   // Andén
    16: '#FFF3E1',  // Ñapa
    15: '#5C0A0A',  // Cañaña
    2: '',          // Narval
    4: '#B0AF46',   // La Orilla Médica
    5: '#E02322',   // Código Sports
    6: '#F87A0B',   // Circles Of The Self
    8: '#012F36',   // Vaivén
    9: '#FF3C82',   // Tákim
    12: '#012840',  // FLUSH
    14: '#520E00'   // Oreja de Caldero
  };
  const CLAVES = ['identidad', 'marca', 'logotipo', 'logo', 'imagotipo', 'tipografía',
    'paleta', 'concepto', 'diseño', 'confianza', 'cultura', 'movimiento', 'color'];

  document.head.insertAdjacentHTML('beforeend', `<style>
    .mod .hero-i{aspect-ratio:16/9;min-height:0;grid-template:minmax(0,1fr)/minmax(0,1fr)}
    .mod .hero-i img{width:100%;height:100%;max-height:none;object-fit:contain}
    .duo{display:grid;gap:16px}
    .duo img{width:100%;aspect-ratio:16/9;object-fit:cover;border:3px solid var(--ink)}
    .mod h2,.mod h3{color:var(--t,var(--ink))}
    .mod mark{background:none;font-weight:600;color:var(--k,inherit)}
    .pal{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));border:3px solid var(--ink);margin-top:12px}
    .pal div{height:120px;display:flex;align-items:end;padding:8px;font-weight:600;font-size:13px}
  </style>`);

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  const luz = c => {
    const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * r + .7152 * g + .0722 * b;
  };
  // Oscurece un color hasta que se lea sobre el fondo hueso
  const legible = h => {
  let c = rgb(h);
  let factor = 1;

  while (
    (luz([244, 241, 236]) + .05) / (luz(c) + .05) < 4.5 &&
    factor > 0.35
  ) {
    factor -= 0.05;
    c = rgb(h).map(v => v * factor);
  }

  return hex(c);
};

  // Toma los colores dominantes del logo
  const detectar = ruta => new Promise((ok, mal) => {
    const im = new Image();
    im.onerror = mal;
    im.onload = () => {
      try {
        const x = Object.assign(document.createElement('canvas'), { width: 80, height: 80 }).getContext('2d');
        x.drawImage(im, 0, 0, 80, 80);
        const d = x.getImageData(0, 0, 80, 80).data, grupos = {};
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 220) continue;
          const g = grupos[[d[i] >> 5, d[i + 1] >> 5, d[i + 2] >> 5]] ||= [0, 0, 0, 0];
          g[0] += d[i]; g[1] += d[i + 1]; g[2] += d[i + 2]; g[3]++;
        }
        const colores = [];
        Object.values(grupos).sort((a, b) => b[3] - a[3]).forEach(g => {
          const c = [g[0] / g[3], g[1] / g[3], g[2] / g[3]];
          if (colores.length < 5 && colores.every(o => Math.hypot(...c.map((v, i) => v - o[i])) > 70)) colores.push(c);
        });
        colores.length ? ok(colores.map(hex)) : mal();
      } catch (e) { mal(e); }
    };
    im.src = encodeURI(ruta);
  });

  const resaltar = t => t.replace(
    new RegExp(`(?<!\\p{L})(${CLAVES.join('|')})(?!\\p{L})`, 'giu'), '<mark>$1</mark>');
  const foto = (ruta, alt) => `<img src="${encodeURI(ruta)}" alt="${alt}" loading="lazy">`;

  let turno = 0;
  window.openCase = async i => {
    const p = P[i], dlg = document.getElementById('dlg'), mod = document.getElementById('mod');
    const portada = (innerWidth <= 768 && p.mobileHero) || p.image;
    const actual = ++turno;

    mod.innerHTML = `
      <button class="btn fill" id="cx" style="justify-self:end">Cerrar ✕</button>
      <div class="hero-i" style="--c:${FONDOS[p.id] || '#111111'}">${foto(portada, p.title)}</div>
      <div><h2 style="margin-bottom:8px">${p.title}</h2><p>${p.subtitle} · ${p.year}</p></div>
      <div><h3>Descripción</h3><p>${resaltar(p.description)}</p></div>
      <div><h3>Concepto</h3><p>${resaltar(p.concept)}</p></div>
      <div><h3>Herramientas</h3><div class="tags">${p.tools.map(t => `<span>${t}</span>`).join('')}</div></div>
      <div><h3>Paleta de color</h3><div class="pal" id="pal"></div></div>
      <div class="duo">${p.images.slice(0, 2).map((r, k) => foto(r, `${p.title} ${k + 1}`)).join('')}</div>
      ${p.pdf ? `<a class="btn fill" href="${encodeURI(p.pdf)}" target="_blank" rel="noopener" style="justify-self:start">Ver manual de marca (PDF)</a>` : ''}`;

    mod.querySelector('#cx').onclick = () => dlg.close();
    const pal = mod.querySelector('#pal');
    mod.style.removeProperty('--t');
    dlg.showModal();
    dlg.scrollTop = 0;

    const colores = PALETAS[p.id] || await detectar(p.image).catch(() => ['#C4572F', '#111111']);
    if (actual !== turno) return;

    if (!FONDOS[p.id]) {
      let c = rgb([...colores].sort((a, b) => luz(rgb(a)) - luz(rgb(b)))[0]);
      while (luz(c) > .06) c = c.map(v => v * .9);
      mod.querySelector('.hero-i').style.setProperty('--c', hex(c));
    }

    pal.innerHTML = colores.map(c =>
      `<div style="background:${c};color:${luz(rgb(c)) > .35 ? '#111' : '#fff'}">${c}</div>`).join('');
    // Para el texto se prefieren los colores con tono (ni blancos, ni grises, ni negros)
    const vivos = colores.filter(c => Math.max(...rgb(c)) - Math.min(...rgb(c)) > 50);
    const texto = (vivos.length ? vivos : colores).map(legible);
    mod.style.setProperty('--t', texto[0]);
    mod.querySelectorAll('mark').forEach((m, k) => m.style.setProperty('--k', texto[k % texto.length]));
  };
})();
