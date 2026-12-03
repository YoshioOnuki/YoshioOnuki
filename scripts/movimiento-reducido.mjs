// Detiene la serpiente para quien pide movimiento reducido en su sistema:
// se ve el calendario completo, sin animación.
//
//   node scripts/movimiento-reducido.mjs dist/serpiente-*.svg

import { readFile, writeFile } from 'node:fs/promises';

const REGLA = '<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>';

for (const archivo of process.argv.slice(2)) {
  const svg = await readFile(archivo, 'utf8');
  if (svg.includes(REGLA)) continue;
  if (!/<\/svg>\s*$/.test(svg)) throw new Error(`${archivo} no termina en </svg>`);
  await writeFile(archivo, svg.replace(/<\/svg>\s*$/, `${REGLA}</svg>\n`));
}
