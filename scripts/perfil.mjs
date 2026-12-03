// Genera las imágenes del perfil: portada, terminal con la actividad de
// GitHub, proyectos, stack y contacto. Cada imagen trae su tema claro y su
// tema oscuro y elige sola (ver svg/adaptable.mjs); la portada, la terminal
// y el stack tienen además una versión para celular.
//
//   GITHUB_TOKEN=$(gh auth token) node scripts/perfil.mjs dist
//
// En GitHub lo corre cada día el workflow «Imágenes del perfil», que publica
// el resultado en la rama `output`; el README lee las imágenes de allí.

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { actividad } from './datos.mjs';
import { PROYECTOS, CONTACTO } from './proyectos.mjs';
import { portada } from './svg/portada.mjs';
import { terminal } from './svg/terminal.mjs';
import { stack } from './svg/stack.mjs';
import { tarjeta } from './svg/tarjeta.mjs';
import { contacto } from './svg/contacto.mjs';
import { adaptable } from './svg/adaptable.mjs';

const usuario = process.env.PERFIL_USUARIO || 'YoshioOnuki';
const salida = process.argv[2] || 'dist';

const datos = await actividad(usuario, process.env.GITHUB_TOKEN);
await mkdir(salida, { recursive: true });

const guardar = (nombre, svg) => writeFile(join(salida, `${nombre}.svg`), svg);

// Genera la versión clara y la oscura y las une en un solo SVG.
const ambos = async (generar) => adaptable(await generar('claro'), await generar('oscuro'));

for (const variante of ['escritorio', 'movil']) {
  const sufijo = variante === 'movil' ? '-movil' : '';
  await guardar(`portada${sufijo}`, await ambos((tema) => portada({ tema, variante })));
  await guardar(`terminal${sufijo}`, await ambos((tema) => terminal({ tema, variante, datos })));
  await guardar(`stack${sufijo}`, await ambos((tema) => stack({ tema, variante })));
}
// Tarjetas y contacto van dentro de enlaces: sin versión para celular, que las escala.
for (const proyecto of PROYECTOS) await guardar(`proyecto-${proyecto.id}`, await ambos((tema) => tarjeta({ proyecto, tema })));
for (const canal of CONTACTO) await guardar(`contacto-${canal.id}`, await ambos((tema) => contacto({ canal, tema })));

console.log(
  `Imágenes en ${salida}/: ${datos.total} contribuciones en el último año, ` +
    `racha actual de ${datos.rachaActual} y racha más larga de ${datos.rachaMax}.`
);
