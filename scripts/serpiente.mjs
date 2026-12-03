// Termina la serpiente que genera Platane/snk en su tema claro:
//
// - le agrega el tema oscuro: snk pinta con variables CSS (--ce, --c0…--c4,
//   --cs) y aquí se redefinen con prefers-color-scheme, que en un SVG
//   mostrado como imagen sigue el tema de GitHub;
// - la detiene para quien pide movimiento reducido.
//
//   node scripts/serpiente.mjs dist/serpiente.svg

import { readFile, writeFile } from 'node:fs/promises';

// Rampa en el rojo de Laravel (OKLCH, mismo tono); el primer color es el día sin actividad.
const OSCURO = {
  vacio: '#161b22',
  niveles: ['#161b22', '#532620', '#8c352b', '#d83427', '#f76d5c'],
  serpiente: '#e6edf3',
};

const MARCA = '/* scripts/serpiente.mjs */';
const REGLAS = `<style>${MARCA}
@media (prefers-color-scheme: dark) { :root { --ce: ${OSCURO.vacio}; --cs: ${OSCURO.serpiente}; ${OSCURO.niveles.map((c, i) => `--c${i}: ${c};`).join(' ')} } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>`;

for (const archivo of process.argv.slice(2)) {
  const svg = await readFile(archivo, 'utf8');
  if (svg.includes(MARCA)) continue;
  if (!/--ce:/.test(svg) || !/--c4:/.test(svg)) throw new Error(`${archivo}: snk ya no usa --ce y --c0…--c4; revisar los colores del tema oscuro`);
  if (!/<\/svg>\s*$/.test(svg)) throw new Error(`${archivo} no termina en </svg>`);
  await writeFile(archivo, svg.replace(/<\/svg>\s*$/, `${REGLAS}</svg>\n`));
}
