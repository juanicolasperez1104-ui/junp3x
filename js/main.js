// Punto de entrada: arma cada parte de la página en orden.
import { initHero } from './hero.js?v=20261129b';
import { initMotion } from './motion.js?v=20261129b';
import { initSections } from './sections.js?v=20261129b';
import { initScenes } from './scenes.js?v=20261129b';
import { initQuote } from './quote.js?v=20261129b';
import { buildLogo } from './logo.js?v=20261129b';
import { showHero } from './hero.js?v=20261129b';
import { initAssistant } from './assistant.js?v=20261129b';
import { initAmbient } from './ambient.js?v=20261129b';

// Cada parte arranca por separado: si una falla en algún navegador, el resto sigue
// funcionando.
const safe = fn => { try { fn(); } catch (err) { console.error(err); } };
safe(() => buildLogo(document.getElementById('logoSmall'), { small: true }));
[initAmbient, initHero, initMotion, initScenes, initSections, initQuote, initAssistant].forEach(safe);
// sin entrada: la portada aparece de inmediato
safe(() => { document.querySelector('.brand').classList.add('vt'); showHero(); });
