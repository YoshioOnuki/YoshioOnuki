// Botones de contacto: ícono, nombre del canal y el dato. Van en enlaces,
// así que hay una sola versión por tema (ver tarjeta.mjs): tres por fila en
// escritorio (280 px cada uno, con 12 transparentes a la derecha) y uno por
// fila en el celular.

import { TEMAS, FUENTES } from './tema.mjs';
import { esc, r } from './comun.mjs';
import { linea, LINKEDIN } from './iconos.mjs';

const ANCHO = 268;
const SEPARACION = 12;
const ALTO = 60;
const PIE = 10;

export function contacto({ canal, tema }) {
  const c = TEMAS[tema];
  const w = ANCHO;
  const icono =
    canal.id === 'linkedin'
      ? `<path transform="translate(24 22) scale(0.6667)" d="${LINKEDIN}" fill="${c.acento}"/>`
      : linea(canal.id === 'correo' ? 'correo' : 'mundo', 23, 21, 18, c.acento);

  const anchoSvg = w + SEPARACION;
  const altoSvg = ALTO + PIE;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${anchoSvg}" height="${altoSvg}" viewBox="0 0 ${anchoSvg} ${altoSvg}" role="img" aria-labelledby="titulo">
  <title id="titulo">${esc(`${canal.etiqueta}: ${canal.valor}`)}</title>
  <style>${FUENTES}</style>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${ALTO - 1}" rx="12" fill="${c.tarjeta}" stroke="${c.borde}"/>
  <rect x="14" y="14" width="32" height="32" rx="8" fill="${c.vivo}" fill-opacity="${c.tinte}"/>
  ${icono}
  <text class="sans" x="60" y="27" fill="${c.texto}" style="font-size:13.5px;font-weight:600">${esc(canal.etiqueta)}</text>
  <text class="mono" x="60" y="45" fill="${c.tenue}" textLength="${r(canal.valor.length * 11.5 * 0.6)}" lengthAdjust="spacing" style="font-size:11.5px">${esc(canal.valor)}</text>
  ${linea('flecha', w - 30, 23, 14, c.tenue, 1.6)}
</svg>
`;
}
