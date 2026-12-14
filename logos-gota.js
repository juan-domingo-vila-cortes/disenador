/* Ajustes de logos. Se carga DESPUÉS del </script> principal:
   <script src="logos-gota.js"></script> */
(() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
    img.an{animation:none!important}
    .card .im{background:#fff;grid-template:minmax(0,1fr)/minmax(0,1fr)}
    .card .im img{width:100%;height:100%;min-width:0;min-height:0;object-fit:contain}
    /* Carrusel: cambia aquí el fondo y el color de los cuadrados */
    #logos{background:#F4F1EC;color:#111}
    .strip div{background:#2A2A2A;border-color:#2A2A2A}
    /* Mood board de Cañaña: bloque superior */
    .mb[aria-label$="Cañaña"] .t1{background:#fff!important}
  </style>`);

  // Versiones en negro para las tarjetas (por id de proyecto), dentro de fotos/
  const NEGROS = { 1: 'anden', 16: 'napa', 15: 'canana', 2: 'narval', 4: 'orilla', 5: 'codigo',
    6: 'circles', 8: 'vaiven', 9: 'takim', 12: 'flush', 14: 'caldero' };
  const logos = [...document.querySelectorAll('.card .im img')];
  logos.forEach((img, i) => {
    const ruta = `fotos/negro-${NEGROS[P[i].id]}.png`;
    const prueba = new Image();
    prueba.onload = () => { img.src = ruta; }; // si falta el archivo, queda el logo actual
    prueba.src = ruta;
  });

  // Gota mínima: una sola vez, cuando las tarjetas aparecen por primera vez
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const visor = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    visor.unobserve(e.target);
    e.target.animate(
      [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 450, easing: 'ease-out' });
  }), { threshold: .3 });
  logos.forEach(img => visor.observe(img));
})();
