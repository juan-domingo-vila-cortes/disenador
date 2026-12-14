/* Efecto "gota de vidrio" para logos. Agrega data-gota a cada logo:
   <img src="logo.svg" data-gota>   y antes de </body>:
   <script src="logos-gota.js"></script>                              */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const logos = document.querySelectorAll('[data-gota]');

  logos.forEach((logo, i) => {
    const caja = document.createElement('span');
    caja.style.cssText = 'display:grid;place-items:center;isolation:isolate';
    logo.before(caja);

    const vidrio = document.createElement('span');
    const onda = document.createElement('span');
    vidrio.style.cssText =
      'grid-area:1/1;z-index:1;pointer-events:none;opacity:0;' +
      'border:1px solid #fff9;background:linear-gradient(135deg,#fff5,#fff0 45%,#7df3);' +
      'box-shadow:inset 2px 2px 8px #fff8,inset -4px -6px 14px #6cf6,0 8px 30px #0008;' +
      '-webkit-backdrop-filter:blur(2px) saturate(1.8);backdrop-filter:blur(2px) saturate(1.8)';
    onda.style.cssText =
      'grid-area:1/1;border-radius:50%;border:1px solid #9df;' +
      'pointer-events:none;opacity:0';
    logo.style.gridArea = '1/1';
    caja.append(logo, onda, vidrio);

    let activa = false;
    const animar = async (espera = 0) => {
      if (activa) return;
      activa = true;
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
        { opacity: 0, filter: 'blur(10px)', transform: 'scale(.4)' },
        { opacity: 0, filter: 'blur(10px)', transform: 'scale(.4)', offset: .25 },
        { opacity: 1, filter: 'blur(1px)', transform: 'scale(1.1)', offset: .6 },
        { opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }
      ], t).finished;
      activa = false;
    };

    // Se activa al aparecer en pantalla y al pasar el cursor o tocar
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      animar(i * 200);
      obs.disconnect();
    }, { threshold: .5 }).observe(caja);

    caja.addEventListener('pointerenter', () => animar());
  });
})();
