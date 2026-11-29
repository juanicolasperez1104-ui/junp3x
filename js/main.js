// Punto de entrada: arma cada parte de la página en orden.
import { initHero, showHero } from './hero.js';
import { initMotion } from './motion.js';
import { initSections } from './sections.js';
import { initScenes } from './scenes.js';
import { initQuote } from './quote.js';
import { buildLogo } from './logo.js';
import { initAssistant } from './assistant.js';
import { initAmbient } from './ambient.js';

// cada parte arranca por separado: si una falla, el resto de la página sigue funcionando
const safe = fn => { try { fn(); } catch (err) { console.error(err); } };
safe(() => buildLogo(document.getElementById('logoSmall'), { small: true }));
[initAmbient, initHero, initMotion, initScenes, initSections, initQuote, initAssistant].forEach(safe);
// sin pantalla de entrada: la portada aparece de inmediato
safe(() => { document.querySelector('.brand').classList.add('vt'); showHero(); });
