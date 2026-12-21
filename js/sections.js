// Secciones con comportamiento propio: fichas de caso, demo del chatbot y contacto.
import { $, $$, reduce } from './utils.js?v=20261220';
import { buildLogo } from './logo.js?v=20261220';

/* ---------- Proyectos: ficha del caso con transición desde la imagen ---------- */
// Solo datos reales de cada proyecto: contexto, necesidad, solución y funcionalidades.
const PROJECTS = {
  corp: {
    title: 'Corporación Tame Historia y Cultura',
    context: 'Corporación cultural de Tame, Arauca, que guarda la historia del municipio.',
    need: 'Contar cuatro siglos de historia de forma que atraiga a jóvenes y visitantes, y actualizar el contenido sin depender de un programador.',
    solution: 'Un sitio inmersivo con dominio propio y un panel para editar el contenido; la comunidad también puede enviar aportes.',
    features: ['Reloj de bolsillo en 3D', 'Línea de tiempo con puertas por épocas', 'Libros que giran y el sonido del cuatro llanero', 'Panel de edición y aportes de la comunidad'],
    tech: 'HTML, CSS, JavaScript, Three.js y Supabase',
    link: 'https://corporaciontamehistoriaycultura.co/',
    quote: 'sitio',
  },
};

function projects() {
  const dlg = $('#caseDlg'), artBox = $('#caseArt'), link = $('#caseLink'), quote = $('#caseQuote');
  const canVT = () => document.startViewTransition && !reduce;
  let source = null, bigArt = null;

  const facts = d => [['Contexto', d.context], ['Necesidad', d.need], ['Solución', d.solution], ['Funcionalidades', d.features], ['Tecnología', d.tech]]
    .flatMap(([k, v]) => {
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd');
      if (Array.isArray(v)) {
        const ul = document.createElement('ul');
        ul.append(...v.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));
        dd.append(ul);
      } else dd.textContent = v;
      return [dt, dd];
    });

  const open = btn => {
    const d = PROJECTS[btn.dataset.proj];
    $('#caseTitle').textContent = d.title;
    $('#caseFacts').replaceChildren(...facts(d));
    link.hidden = !d.link;
    if (d.link) link.href = d.link;
    quote.dataset.type = d.quote;
    dlg.classList.toggle('case-tall', Boolean(d.img));
    // la imagen del caso: la misma del panel (con transición) o una propia
    const root = btn.closest('.work');
    source = d.img || !root ? null : $('[data-case-img]', root);
    if (source) {
      bigArt = source.cloneNode(true);
      bigArt.removeAttribute('data-case-img');
      bigArt.className = '';
      bigArt.loading = 'eager';
    } else {
      bigArt = document.createElement('img');
      bigArt.src = d.img;
      bigArt.alt = '';
    }
    artBox.replaceChildren(bigArt);
    if (!canVT() || !source) return dlg.showModal();
    source.style.viewTransitionName = 'case-art';
    document.startViewTransition(() => {
      source.style.viewTransitionName = '';
      bigArt.style.viewTransitionName = 'case-art';
      dlg.showModal();
    }).finished.finally(() => { bigArt.style.viewTransitionName = ''; });
  };

  const close = () => {
    if (!dlg.open) return;
    if (!canVT() || !source) return dlg.close();
    const src = source;
    bigArt.style.viewTransitionName = 'case-art';
    document.startViewTransition(() => {
      bigArt.style.viewTransitionName = '';
      dlg.close();
      src.style.viewTransitionName = 'case-art';
    }).finished.finally(() => { src.style.viewTransitionName = ''; });
  };

  $$('[data-proj]').forEach(btn => {
    btn.addEventListener('click', () => open(btn));
  });
  $('#caseClose').addEventListener('click', close);
  quote.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
}

/* ---------- Demo del chatbot: un iPhone con WhatsApp que se puede usar ---------- */
// Recrea el flujo real del bot de Team Hair (sedes, servicios y mensajes tomados del bot
// publicado). Se usa tocando los botones o escribiendo. Todo pasa en la página: no se envía
// nada a ningún lado y el texto se muestra siempre como texto (nunca como HTML).
const SEDES = ['Av. Suba', 'Éxito Colina', 'Salitre', 'Vidall y Beto', 'Gran Estación'];
const SERVICIOS = [['Corte de barbería', '$25.000', '40 min'], ['Arreglo de barba', '$18.000', '30 min']];
const CATEGORIAS = ['Peluquería · 5 servicios', 'Barbería · 2 servicios', 'Uñas · 2 servicios', 'Cejas y pestañas · 1 servicio', 'Estética · 2 servicios', 'Spa · 2 servicios'];
const HORAS = { 'Mañana': ['9:00 a. m.', '10:00 a. m.', '11:00 a. m.'], 'Tarde': ['2:00 p. m.', '3:00 p. m.', '4:00 p. m.'] };
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function demo() {
  const log = $('#waLog'), form = $('#waForm'), input = $('#waText'), status = $('#waStatus');
  if (!log) return;
  const cita = {};
  let token = 0, choices = [];

  const now = () => new Date().toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
  const scroll = () => log.scrollTo({ top: log.scrollHeight, behavior: reduce ? 'instant' : 'smooth' });
  // quita los botones de la respuesta anterior: en WhatsApp solo se usan una vez
  const lockOld = () => $$('.wa-btns button', log).forEach(b => { b.disabled = true; });

  const bubble = (text, who) => {
    const p = document.createElement('div');
    p.className = `wa-msg ${who}`;
    const t = document.createElement('span');
    t.className = 'wa-text';
    t.textContent = text;
    const meta = document.createElement('span');
    meta.className = 'wa-meta';
    meta.textContent = now();
    if (who === 'out') {
      const ticks = document.createElement('i');
      ticks.className = 'wa-ticks';
      ticks.setAttribute('aria-hidden', 'true');
      meta.append(ticks);
      setTimeout(() => ticks.classList.add('read'), reduce ? 0 : 500);
    }
    p.append(t, meta);
    log.append(p);
    scroll();
    return p;
  };

  // el bot "escribe" un momento antes de responder, como en WhatsApp
  const say = (lines, opts) => {
    const my = ++token;
    lockOld();
    choices = opts;
    status.textContent = 'escribiendo…';
    const typing = document.createElement('div');
    typing.className = 'wa-msg in wa-typing';
    typing.setAttribute('aria-label', 'escribiendo');
    typing.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));
    log.append(typing);
    scroll();
    setTimeout(() => {
      if (my !== token) return;
      typing.remove();
      status.textContent = 'en línea';
      let last;
      lines.forEach(l => { last = bubble(l, 'in'); });
      // botones de respuesta pegados al último mensaje, como los botones interactivos de WhatsApp
      const box = document.createElement('div');
      box.className = 'wa-btns';
      box.append(...opts.map(([label, next]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.addEventListener('click', () => pick(label, next));
        return b;
      }));
      last.after(box);
      scroll();
    }, reduce ? 0 : 750);
  };
  const pick = (label, next) => { bubble(label, 'out'); next(label); };

  const menu = () => say(['¡Hola! 👋 Bienvenid@ a Team Hair ✨ Soy el asistente virtual y te ayudo a agendar tu cita en segundos, a cualquier hora.', '¿Qué quieres hacer?'], [
    ['📅 Agendar cita', sede],
    ['💇 Ver servicios', () => say(['Estas son nuestras categorías:\n' + CATEGORIAS.join('\n')], [['📅 Agendar cita', sede], ['↩️ Menú', menu]])],
    ['📍 Sedes y horarios', sedes],
    ['🙋 Hablar con una persona', () => say(['Listo, una persona del equipo de Team Hair te responde por este chat. (En la demo termina aquí.)'], [['↩️ Menú', menu]])],
  ]);
  const sedes = () => say(['Nuestras sedes:\n' + SEDES.join('\n')], [['📅 Agendar cita', sede], ['↩️ Menú', menu]]);
  const sede = () => say(['¿En qué sede quieres tu cita?'], SEDES.map(s => [s, v => { cita.sede = v; servicio(); }]));
  const servicio = () => say(['Barbería: elige el servicio.'], SERVICIOS.map(([n, precio, dur]) => [`${n} · ${precio}`, () => { cita.servicio = n; cita.precio = precio; cita.dur = dur; profesional(); }]));
  const profesional = () => say(['¿Con quién quieres tu cita? Si tienes un profesional favorito, elígelo.'], [['Julián', v => { cita.pro = v; dia(); }], ['El primero disponible', () => { cita.pro = 'el primero disponible'; dia(); }]]);
  const dia = () => say(['¿Qué día te queda bien?'], [['Hoy', v => { cita.dia = v; momento(); }], ['Mañana', v => { cita.dia = v; momento(); }]]);
  const momento = () => say([`Para ${cita.dia.toLowerCase()} hay horarios libres. ¿En qué momento del día?`], Object.keys(HORAS).map(m => [m, () => hora(m)]));
  const hora = m => say(['Elige la hora:'], HORAS[m].map(h => [h, () => { cita.hora = h; confirmar(); }]));
  const confirmar = () => say([`${cita.servicio}\n👤 ${cita.pro}\n📍 Sede ${cita.sede}\n📅 ${cita.dia}, ${cita.hora}\n💲 ${cita.precio} · ${cita.dur} aprox.`, '¿La confirmo?'], [['✅ Confirmar', listo], ['✏️ Cambiar algo', sede], ['↩️ Menú', menu]]);
  const listo = () => say([`¡Listo! ✅ Tu cita quedó agendada: ${cita.dia.toLowerCase()} a las ${cita.hora} con ${cita.pro} en la sede ${cita.sede}.`, 'Te enviaré un recordatorio 1 hora antes. Si necesitas cambiarla, escribe "menú".'], [['⏰ Ver el recordatorio', recordatorio], ['↩️ Menú', menu]]);
  const recordatorio = () => say([`⏰ Recordatorio de Team Hair\nHola, tu cita de ${cita.servicio.toLowerCase()} es en 1 hora (${cita.hora}) en la sede ${cita.sede}. ¿Nos confirmas tu asistencia?`], [
    ['👍 Ahí estaré', () => say(['¡Te esperamos! 💈'], [['🔄 Reiniciar la demo', restart]])],
    ['🔁 Reprogramar', sede],
    ['❌ Cancelar', () => say(['Cita cancelada. El horario quedó libre para otro cliente.'], [['🔄 Reiniciar la demo', restart]])],
  ]);
  const restart = () => { $$('.wa-msg, .wa-btns', log).forEach(n => n.remove()); bubble('Hola', 'out'); menu(); };

  // lo que la persona escribe: si coincide con un botón lo usa; si no, entiende palabras clave
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.replace(/\s+/g, ' ').trim().slice(0, 120);
    if (!text) return;
    input.value = '';
    const q = norm(text);
    const hit = choices.find(([label]) => { const l = norm(label); return l.includes(q) || q.includes(l.replace(/^[^a-z0-9$]+/, '')); });
    bubble(text, 'out');
    if (hit) return hit[1](hit[0]);
    if (/menu|hola|buen|inicio/.test(q)) return menu();
    if (/cita|agend|reserv|turno/.test(q)) return sede();
    if (/sede|donde|direcc|horario/.test(q)) return sedes();
    if (/precio|cuanto|valor|servicio|corte|barba/.test(q)) return servicio();
    if (/persona|asesor|humano/.test(q)) return say(['Listo, una persona del equipo de Team Hair te responde por este chat. (En la demo termina aquí.)'], [['↩️ Menú', menu]]);
    say(['No entendí bien 🙈 Toca una de las opciones o escribe "menú".'], choices.length ? choices : [['↩️ Menú', menu]]);
  });

  // arranca cuando el celular aparece en pantalla, como si el cliente escribiera "Hola"
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    bubble('Hola', 'out');
    menu();
  }, { threshold: .3 }).observe(log);
}

/* ---------- Contacto: el logo se arma al llegar y se copia el correo ---------- */
function contact() {
  const logo = buildLogo($('#logoEnd'));
  if (!reduce) {
    const scatter = logo.groups.map(() => ({ x: (Math.random() - .5) * 260, y: (Math.random() - .5) * 200 - 60, r: (Math.random() - .5) * 120 }));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const n = logo.groups.length;
      logo.groups.forEach((g, i) => g.animate(
        [{ transform: `translate(${scatter[i].x}px,${scatter[i].y}px) rotate(${scatter[i].r}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 1100, delay: i * 28, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
      logo.code.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: n * 28 + 500, easing: 'cubic-bezier(.22,1.25,.36,1)', fill: 'both' });
      logo.core.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: n * 28 + 400, fill: 'backwards' });
    }, { threshold: .5 });
    io.observe($('#logoEnd'));
  }
  const btn = $('#mailCopy');
  btn.addEventListener('click', () => {
    const done = () => { btn.textContent = 'Copiado'; setTimeout(() => { btn.textContent = 'Copiar'; }, 1800); };
    const fallback = () => {
      const range = document.createRange();
      range.selectNodeContents($('#mailTxt'));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      btn.textContent = 'Selecciónalo y copia';
    };
    try { navigator.clipboard.writeText('junp3x.contact@gmail.com').then(done, fallback); } catch { fallback(); }
  });
}

export function initSections() {
  projects();
  demo();
  contact();
}
