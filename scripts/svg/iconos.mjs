// Íconos de línea en una cuadrícula de 24, trazados con stroke (currentColor
// no sirve dentro de una imagen: el color lo pone quien los dibuja).

export const LINEAS = {
  universidad: 'M3 21h18M5 21v-9M9.5 21v-9M14.5 21v-9M19 21v-9M2.5 9.5 12 4l9.5 5.5z',
  datos: 'M4 5.5a8 3 0 1 0 16 0 8 3 0 1 0-16 0zM4 5.5v13a8 3 0 0 0 16 0v-13M4 12a8 3 0 0 0 16 0',
  factura: 'M6 2.5h12v19l-3-2-3 2-3-2-3 2zM9 7.5h6M9 11.5h6M9 15.5h3.5',
  libro: 'M2.5 5h6A3.5 3.5 0 0 1 12 8.5V20a2.5 2.5 0 0 0-2.5-2.5h-7zM21.5 5h-6A3.5 3.5 0 0 0 12 8.5V20a2.5 2.5 0 0 1 2.5-2.5h7z',
  birrete: 'M22 9.5 12 4.5 2 9.5l10 5 10-5zM6 11.5V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.5M22 9.5V15',
  medalla: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 21.5l5-2.8 5 2.8-1.5-7.5',
  mapa: 'M12 21.5s7-6.2 7-11.5a7 7 0 0 0-14 0c0 5.3 7 11.5 7 11.5zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  correo: 'M3 5.5h18v13H3zM3.5 6l8.5 6.5L20.5 6',
  mundo: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  flecha: 'M7 17 17 7M8.5 7H17v8.5',
};

// LinkedIn va relleno: es su marca, no un ícono de línea.
export const LINKEDIN =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.948 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

// Ícono de línea en (x, y) con lado `tam`.
export function linea(nombre, x, y, tam, color, grosor = 1.75) {
  const escala = tam / 24;
  return `<path transform="translate(${x} ${y}) scale(${escala})" d="${LINEAS[nombre]}" fill="none" stroke="${color}" stroke-width="${grosor / escala}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
