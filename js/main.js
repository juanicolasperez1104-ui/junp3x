// Punto de entrada: arma cada parte de la página en orden.
import { initHero } from './hero.js?v=20261220';
import { initMotion } from './motion.js?v=20261220';
import { initSections } from './sections.js?v=20261220';
import { initScenes } from './scenes.js?v=20261220';
import { initQuote } from './quote.js?v=20261220';
import { buildLogo } from './logo.js?v=20261220';
import { showHero } from './hero.js?v=20261220';
import { initAssistant } from './assistant.js?v=20261220';
import { initAmbient } from './ambient.js?v=20261220';
import { initRouter } from './router.js?v=20261220';

// Cada parte arranca por separado: si una falla en algún navegador, el resto sigue
// funcionando.
const safe = fn => { try { fn(); } catch (err) { console.error(err); } };
safe(() => buildLogo(document.getElementById('logoSmall'), { small: true }));
[initRouter, initAmbient, initHero, initMotion, initScenes, initSections, initQuote, initAssistant].forEach(safe);
// sin entrada: la portada aparece de inmediato
safe(() => { document.querySelector('.brand').classList.add('vt'); showHero(); });
