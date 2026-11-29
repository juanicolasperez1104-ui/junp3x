// Precios de lanzamiento en pesos colombianos (COP) y datos del negocio: una sola fuente para el cotizador y el asistente.
export const WHATSAPP = '573204108873';
export const EMAIL = 'junp3x.contact@gmail.com';

export const TYPES = {
  landing: { name: 'Página de presentación', base: [150000, 200000], includes: 3, unit: 'bloques' },
  sitio: { name: 'Sitio completo con animaciones', base: [250000, 330000], includes: 5, unit: 'secciones' },
  pedidos: { name: 'Menú o catálogo con pedidos', base: [280000, 380000], includes: 5, unit: 'secciones' },
  chatbot: { name: 'Chatbot para WhatsApp', base: [300000, 450000] },
  marca: { name: 'Logo e identidad visual', base: [150000, 200000] },
};
export const EXTRAS = {
  textos: { name: 'Textos redactados', price: [25000, 40000] },
  dominio: { name: 'Dominio y alojamiento configurados', price: [25000, 40000], notForBrand: true },
  bot: { name: 'Asistente de chat en la página', price: [100000, 150000], webOnly: true },
  '3d': { name: 'Efectos 3D premium', price: [50000, 80000], webOnly: true },
};
export const PER_SECTION = [20000, 25000];
export const RUSH = 1.2;

// formato colombiano: $150.000
export const cop = n => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
