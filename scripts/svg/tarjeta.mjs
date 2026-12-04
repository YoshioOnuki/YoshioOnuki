// Tarjeta de un proyecto: ícono, nombre, origen, estado, descripción,
// tecnologías y a dónde lleva el enlace.
//
// Va dentro de un enlace, y GitHub saca la imagen de un <picture> enlazado:
// por eso hay una sola versión por tema (README con #gh-light-mode-only y
// #gh-dark-mode-only) y en el celular se escala. Dos por fila en escritorio
// (420 + 420 px); la separación transparente va a la derecha para que en el
// celular todas queden alineadas al texto.

import { TEMAS, FUENTES } from './tema.mjs';
import { esc, r } from './comun.mjs';
import { linea } from './iconos.mjs';
import { destino } from '../proyectos.mjs';

const ANCHO = 408;
const SEPARACION = 12;
const PIE = 16;
const LINEAS = 3; // todas las tarjetas reservan tres líneas: misma altura en cada fila

const PAD = 20;
const DESC = { fs: 14, lh: 20 };
const CHIP = { fs: 11.5, alto: 24, hueco: 6 };
const ENLACE_FS = 12;

// Ancho aproximado en la fuente del sistema, solo para partir líneas; se
// queda corto a propósito para que ninguna fuente se salga de la tarjeta.
function anchoAprox(texto, fs) {
  let em = 0;
  for (const ch of texto) {
    if (" il.,;:!|'()".includes(ch)) em += 0.3;
    else if ('ftrjI'.includes(ch)) em += 0.38;
    else if ('mwMW'.includes(ch)) em += 0.86;
    else if (/[A-ZÁÉÍÓÚÑ]/.test(ch)) em += 0.68;
    else if (/[0-9]/.test(ch)) em += 0.58;
    else em += 0.55;
  }
  return em * fs * 1.04;
}

function partir(texto, fs, maximo) {
  const lineas = [];
  let actual = '';
  for (const palabra of texto.split(' ')) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (actual && anchoAprox(prueba, fs) > maximo) {
      lineas.push(actual);
      actual = palabra;
    } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

export function tarjeta({ proyecto: p, tema }) {
  const c = TEMAS[tema];
  const w = ANCHO;
  const capas = [];

  // Cabecera: ícono, nombre, origen y estado.
  capas.push(
    `<rect x="${PAD}" y="${PAD}" width="40" height="40" rx="10" fill="${c.vivo}" fill-opacity="${c.tinte}"/>`,
    linea(p.icono, PAD + 9, PAD + 9, 22, c.acento),
    `<text class="sans" x="72" y="38" fill="${c.texto}" style="font-size:18px;font-weight:700">${esc(p.nombre)}</text>`,
    `<text class="sans" x="72" y="58" fill="${c.tenue}" style="font-size:13px">${esc(p.origen)}</text>`
  );
  if (p.estado) {
    const tono = c[p.estado.tono];
    const cw = 11 * 0.6;
    const ancho = 10 + 6 + 6 + p.estado.texto.length * cw + 10;
    const x = w - PAD - ancho;
    capas.push(
      `<rect x="${r(x)}" y="22" width="${r(ancho)}" height="24" rx="12" fill="${tono}" fill-opacity="${c.tinte}"/>`,
      `<circle cx="${r(x + 13)}" cy="34" r="3" fill="${tono}"/>`,
      `<text class="mono" x="${r(x + 22)}" y="38" fill="${tono}" textLength="${r(p.estado.texto.length * cw)}" lengthAdjust="spacing" style="font-size:11px;font-weight:600">${esc(p.estado.texto)}</text>`
    );
  }

  // Descripción.
  const lineas = partir(p.descripcion, DESC.fs, w - PAD * 2);
  if (lineas.length > LINEAS) throw new Error(`Tarjeta ${p.id}: la descripción pasa de ${LINEAS} líneas`);
  let y = 90;
  lineas.forEach((texto, k) => {
    capas.push(`<text class="sans" x="${PAD}" y="${y + k * DESC.lh}" fill="${c.tenue}" style="font-size:${DESC.fs}px">${esc(texto)}</text>`);
  });
  y += LINEAS * DESC.lh - DESC.lh;

  // Tecnologías, en monoespaciada para que cada chip mida exacto. El aire
  // se mide desde la última línea reservada: con tres líneas escritas, las
  // tecnologías no quedan pegadas a la descripción.
  let cx = PAD;
  let cy = y + 24;
  const cwChip = CHIP.fs * 0.6;
  for (const tec of p.stack) {
    const ancho = tec.length * cwChip + 16;
    if (cx + ancho > w - PAD) {
      cx = PAD;
      cy += CHIP.alto + CHIP.hueco;
    }
    capas.push(
      `<rect x="${r(cx)}" y="${cy}" width="${r(ancho)}" height="${CHIP.alto}" rx="6" fill="${c.chip}" stroke="${c.borde}"/>`,
      `<text class="mono" x="${r(cx + 8)}" y="${cy + 16}" fill="${c.tenue}" textLength="${r(tec.length * cwChip)}" lengthAdjust="spacing" style="font-size:${CHIP.fs}px">${esc(tec)}</text>`
    );
    cx += ancho + CHIP.hueco;
  }
  y = cy + CHIP.alto + 16;

  // Pie: a dónde lleva el enlace.
  const texto = destino(p.enlace);
  const anchoEnlace = texto.length * ENLACE_FS * 0.6;
  capas.push(
    `<rect x="${PAD}" y="${y}" width="${w - PAD * 2}" height="1" fill="${c.borde}"/>`,
    `<text class="mono" x="${PAD}" y="${y + 24}" fill="${c.acento}" textLength="${r(anchoEnlace)}" lengthAdjust="spacing" style="font-size:${ENLACE_FS}px">${esc(texto)}</text>`,
    linea('flecha', r(PAD + anchoEnlace + 4), y + 14, 12, c.acento, 1.6)
  );
  const alto = y + 39;
  if (PAD + anchoEnlace + 16 > w - PAD) throw new Error(`Tarjeta ${p.id}: el enlace no cabe`);

  const anchoSvg = w + SEPARACION;
  const altoSvg = alto + PIE;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${anchoSvg}" height="${altoSvg}" viewBox="0 0 ${anchoSvg} ${altoSvg}" role="img" aria-labelledby="titulo">
  <title id="titulo">${esc(`${p.nombre}. ${p.descripcion} ${p.stack.join(', ')}.`)}</title>
  <style>${FUENTES}</style>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${alto - 1}" rx="12" fill="${c.tarjeta}" stroke="${c.borde}"/>
  ${capas.join('\n  ')}
</svg>
`;
}
