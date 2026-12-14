/* Efecto "gota de vidrio" para los logos del portafolio (solo tarjetas).
   Se carga en su propia línea, DESPUÉS del </script> principal:
   <script src="logos-gota.js"></script>                                        */
(() => {
  // Versiones en negro para las tarjetas (por id de proyecto), dentro de fotos/
  const NEGROS = { 1: 'anden', 16: 'napa', 15: 'canana', 2: 'narval', 4: 'orilla', 5: 'codigo',
    6: 'circles', 8: 'vaiven', 9: 'takim', 12: 'flush', 14: 'caldero' };
  document.querySelectorAll('.card .im img').forEach((img, i) => {
    const ruta = `fotos/negro-${NEGROS[P[i].id]}.png`;
    const prueba = new Image();
    prueba.onload = () => { img.src = ruta; }; // si falta el archivo, queda el logo actual
    prueba.src = ruta;
  });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const logos = document.querySelectorAll(
    '.card .im img');

  logos.forEach((logo, i) => {
    const caja = document.createElement('span');
    caja.style.cssText = 'display:grid;place-items:center;isolation:isolate;width:100%;height:100%;' +
      'min-height:0;grid-template:minmax(0,1fr)/minmax(0,1fr)';
    logo.before(caja);

    const vidrio = document.createElement('span');
    const onda = document.createElement('span');
    vidrio.style.cssText =
      'grid-area:1/1;z-index:1;pointer-events:none;opacity:0;' +
      'border:1px solid #fff9;background:linear-gradient(135deg,#fff5,#fff0 45%,#7df3);' +
      'box-shadow:inset 2px 2px 8px #fff8,inset -4px -6px 14px #6cf6,0 8px 30px #0008';
    onda.style.cssText =
      'grid-area:1/1;border-radius:50%;border:1px solid #9df;' +
      'pointer-events:none;opacity:0';
    logo.style.gridArea = '1/1';
    caja.append(logo, onda, vidrio);

    let activa = false;
    const animar = async (espera = 0) => {
      if (activa) return;
      activa = true;
      logo.loading = 'eager';
      if (logo.decode) await logo.decode().catch(() => {});
      // El vidrio toma el tamaño real del logo
      for (const capa of [vidrio, onda]) {
        capa.style.width = logo.clientWidth + 'px';
        capa.style.height = logo.clientHeight + 'px';
      }
      const t = { duration: 1800, delay: espera, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' };

      vidrio.animate([
        { opacity: 0, transform: 'translateY(-60%) scale(.1,.18)', borderRadius: '50%' },
        { opacity: 1, transform: 'translateY(0) scale(.3,.22)', borderRadius: '50%', offset: .25 },
        { opacity: 1, transform: 'scale(1.12)', borderRadius: '26%', offset: .55 },
        { opacity: 0, transform: 'scale(1)', borderRadius: '24%' }
      ], t);

      onda.animate([
        { opacity: 0, transform: 'scale(.2)' },
        { opacity: .8, transform: 'scale(.5)', offset: .25 },
        { opacity: 0, transform: 'scale(1.8)' }
      ], t);

      await logo.animate([
        { opacity: 0, transform: 'scale(.4)' },
        { opacity: 0, transform: 'scale(.4)', offset: .25 },
        { opacity: 1, transform: 'scale(1.1)', offset: .6 },
        { opacity: 1, transform: 'scale(1)' }
      ], t).finished;
      activa = false;
    };

    // Se activa al aparecer en pantalla y al pasar el cursor o tocar
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      animar((i % 3) * 200);
      obs.disconnect();
    }, { threshold: .5 }).observe(caja);

    (logo.closest('.card') || caja).addEventListener('pointerenter', () => animar());
  });
})();
