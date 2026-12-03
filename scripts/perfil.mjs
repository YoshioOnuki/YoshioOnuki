// Genera las imágenes del perfil: la terminal con la actividad de GitHub y el
// stack, en tema claro y oscuro, para escritorio y celular.
//
//   GITHUB_TOKEN=$(gh auth token) node scripts/perfil.mjs dist
//
// En GitHub lo corre cada día el workflow «Imágenes del perfil», que publica
// el resultado en la rama `output`; el README lee las imágenes de allí.

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { actividad } from './datos.mjs';
import { terminal } from './svg/terminal.mjs';
import { stack } from './svg/stack.mjs';

const usuario = process.env.PERFIL_USUARIO || 'YoshioOnuki';
const salida = process.argv[2] || 'dist';

const datos = await actividad(usuario, process.env.GITHUB_TOKEN);
await mkdir(salida, { recursive: true });

for (const tema of ['oscuro', 'claro']) {
  for (const variante of ['escritorio', 'movil']) {
    const sufijo = variante === 'movil' ? '-movil' : '';
    await writeFile(join(salida, `terminal-${tema}${sufijo}.svg`), terminal({ tema, variante, datos }));
    await writeFile(join(salida, `stack-${tema}${sufijo}.svg`), await stack({ tema, variante }));
  }
}

console.log(
  `Imágenes en ${salida}/: ${datos.total} contribuciones en el último año, ` +
    `racha actual de ${datos.rachaActual} y racha más larga de ${datos.rachaMax}.`
);
