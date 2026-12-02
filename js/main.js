// Punto de entrada: arma cada parte de la página en orden.
import { initHero } from './hero.js?v=20261202b';
import { initMotion } from './motion.js?v=20261202b';
import { initSections } from './sections.js?v=20261202b';
import { initScenes } from './scenes.js?v=20261202b';
import { initQuote } from './quote.js?v=20261202b';
import { buildLogo } from './logo.js?v=20261202b';
import { showHero } from './hero.js?v=20261202b';
import { initAssistant } from './assistant.js?v=20261202b';
import { initAmbient } from './ambient.js?v=20261202b';
import { initRouter } from './router.js?v=20261202b';

// Cada parte arranca por separado: si una falla en algún navegador, el resto sigue
// funcionando.
const safe = fn => { try { fn(); } catch (err) { console.error(err); } };
safe(() => buildLogo(document.getElementById('logoSmall'), { small: true }));
[initRouter, initAmbient, initHero, initMotion, initScenes, initSections, initQuote, initAssistant].forEach(safe);
// sin entrada: la portada aparece de inmediato
safe(() => { document.querySelector('.brand').classList.add('vt'); showHero(); });
