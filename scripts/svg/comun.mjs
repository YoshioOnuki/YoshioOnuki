// Utilidades pequeñas para armar SVG a mano.

export const esc = (texto) =>
  String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Redondea para que el SVG no cargue decimales de más.
export const r = (n) => Math.round(n * 100) / 100;

// Generador pseudoaleatorio con semilla: el tecleo varía entre comandos,
// pero cada comando se teclea igual en cada ejecución.
export function azar(semilla) {
  let h = 1779033703 ^ semilla.length;
  for (let i = 0; i < semilla.length; i++) {
    h = Math.imul(h ^ semilla.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}
