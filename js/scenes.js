// Escenas: portada del portafolio con parallax, proceso que aparece al bajar, color de fondo,
// menú activo y cursor. Nada depende de la rueda del mouse.
import { $, $$, reduce, fine, pointer } from './utils.js?v=20261220';

/* ---------- Portafolio: portada de la Corporación con parallax ---------- */
// Al bajar, cada capa se mueve a otra velocidad: la página de fondo va lenta, la ventana
// del medio un poco más rápida y el título se adelanta y se desvanece. Con el mouse, las
// capas también se inclinan levemente hacia el puntero.
function works() {
  const cover = $('#corpCover');
  if (!cover) return;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) cover.classList.add('seen'); }, { threshold: .25 });
  io.observe(cover);
  if (reduce) return;
  let raf = 0, mx = 0, my = 0;
  const paint = () => {
    raf = 0;
    const r = cover.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    // 0 cuando la portada está arriba, 1 cuando ya salió de la pantalla
    const p = Math.max(-1, Math.min(1, -r.top / (r.height || 1)));
    cover.style.setProperty('--p', p.toFixed(4));
    cover.style.setProperty('--mx', mx.toFixed(3));
    cover.style.setProperty('--my', my.toFixed(3));
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  if (fine) cover.addEventListener('pointermove', e => {
    mx = e.clientX / innerWidth - .5;
    my = e.clientY / innerHeight - .5;
    queue();
  });
  paint();
}

/* ---------- Proceso: cada paso entra al llegar a él y se apila sobre el anterior ---------- */
function process() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('on');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -25% 0px' });
  $$('#proceso .sx-panel').forEach(p => io.observe(p));
}

/* ---------- Color de fondo que cambia con cada sección ---------- */
function tones() {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) document.body.style.backgroundColor = e.target.dataset.tone;
  }), { rootMargin: '-50% 0px -50% 0px' });
  $$('[data-tone]').forEach(el => io.observe(el));
}

/* ---------- Cursor: un círculo con una palabra sobre las imágenes que se abren ---------- */
function cursor() {
  if (!fine || reduce) return;
  const dot = $('#cursor'), label = $('span', dot);
  document.documentElement.classList.add('has-cursor');
  let x = pointer.x, y = pointer.y, raf = 0, on = false;
  const loop = () => {
    x += (pointer.x - x) * .2; y += (pointer.y - y) * .2;
    dot.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor]');
    on = !!t;
    dot.classList.toggle('on', on);
    if (!t) return;
    label.textContent = t.dataset.cursor;
    if (!raf) { x = pointer.x; y = pointer.y; raf = requestAnimationFrame(loop); }
  });
}

export function initScenes() {
  tones();
  // lo que recibe el foco del teclado aparece aunque su animación de entrada no haya corrido
  document.addEventListener('focusin', e => e.target.closest('.rise, .sx-panel')?.classList.add('seen', 'on'));
  works();
  process();
  cursor();
}
