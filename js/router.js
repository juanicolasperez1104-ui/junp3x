// Secciones como páginas: el sitio se divide en cinco vistas (Inicio, Proyectos, Chatbots,
// Cómo trabajamos y Cotizar). Solo se muestra una a la vez; los enlaces internos (#proyectos,
// #cotizar…) abren la vista que los contiene y el botón "Atrás" del navegador funciona.
import { $, $$, reduce } from './utils.js?v=20261202a';

const ORDER = ['inicio', 'proyectos', 'chatbots', 'proceso', 'cotizar'];
const NAMES = { inicio: 'Inicio', proyectos: 'Proyectos', chatbots: 'Chatbots', proceso: 'Cómo trabajamos', cotizar: 'Cotizar' };

const sections = $$('main > section[data-view]');
const next = $('#nextView');
let current = '';

const viewOf = id => {
  if (ORDER.includes(id)) return id;
  return document.getElementById(id)?.closest('[data-view]')?.dataset.view || '';
};

function render(view) {
  current = view;
  let first = true;
  sections.forEach(s => {
    const on = s.dataset.view === view;
    s.hidden = !on;
    s.classList.toggle('view-top', on && first);
    if (on) first = false;
  });
  document.documentElement.dataset.view = view;
  const top = sections.find(s => !s.hidden);
  if (top?.dataset.tone) document.body.style.backgroundColor = top.dataset.tone;
  // menú de arriba, barra de abajo y pie: marcan la vista abierta
  $$('[data-nav]').forEach(a => {
    const on = a.dataset.nav === view;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  // al final de cada vista, un paso claro hacia la siguiente
  const i = ORDER.indexOf(view);
  const after = ORDER[i + 1];
  next.hidden = !after;
  if (after) {
    $('a', next).href = `#${after}`;
    $('b', next).textContent = NAMES[after];
  }
  // las piezas que miden su tamaño (vitrina, lienzos) se recalculan al aparecer
  dispatchEvent(new Event('resize'));
}

function go(id, { push = true, smooth = true } = {}) {
  const view = viewOf(id) || 'inicio';
  const target = document.getElementById(id);
  const changing = view !== current;
  const land = () => {
    const isTop = !target || ORDER.includes(id) || target.classList.contains('view-top');
    if (isTop) scrollTo({ top: 0, behavior: 'instant' });
    else target.scrollIntoView({ behavior: changing || reduce || !smooth ? 'instant' : 'smooth', block: 'start' });
  };
  if (push) history.pushState(null, '', `#${id}`);
  if (!changing) return land();
  const swap = () => {
    render(view);
    land();
    // el foco va al comienzo de la vista para quien navega con teclado o lector de pantalla
    const heading = $('h1, h2', sections.find(s => !s.hidden));
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  };
  if (document.startViewTransition && !reduce && smooth) document.startViewTransition(swap);
  else swap();
}

export function initRouter() {
  if (!sections.length) return;
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!id || !viewOf(id)) return;
    e.preventDefault();
    go(id);
  });
  addEventListener('popstate', () => go(location.hash.slice(1) || 'inicio', { push: false, smooth: false }));
  const start = location.hash.slice(1);
  render(viewOf(start) || 'inicio');
  if (start && !ORDER.includes(start)) requestAnimationFrame(() => document.getElementById(start)?.scrollIntoView({ block: 'start' }));
}
