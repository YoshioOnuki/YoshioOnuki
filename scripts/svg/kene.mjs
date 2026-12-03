// Kené del SIGA de la UNIA (assets/kene, preparado con scripts/kene.py),
// incrustado en las imágenes como PNG: un SVG mostrado como imagen no puede
// cargar archivos externos.

import { readFileSync } from 'node:fs';

const cache = new Map();

export function kene(nombre) {
  if (!cache.has(nombre)) {
    const png = readFileSync(new URL(`../../assets/kene/${nombre}.png`, import.meta.url));
    cache.set(nombre, {
      uri: `data:image/png;base64,${png.toString('base64')}`,
      ancho: png.readUInt32BE(16), // cabecera IHDR del PNG
      alto: png.readUInt32BE(20),
    });
  }
  return cache.get(nombre);
}

// Patrón que repite la imagen a un alto dado (las franjas) o a un ancho dado (la trama).
export function patron(id, nombre, { alto, ancho, x = 0, y = 0 }) {
  const img = kene(nombre);
  const w = ancho ?? (img.ancho * alto) / img.alto;
  const h = alto ?? (img.alto * ancho) / img.ancho;
  const r = (n) => Math.round(n * 100) / 100;
  return `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"><image href="${img.uri}" width="${r(w)}" height="${r(h)}"/></pattern>`;
}
