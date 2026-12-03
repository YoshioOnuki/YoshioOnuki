// Portada del perfil, como un video corto: un barrido revela el kené del
// SIGA, el nombre se descifra letra por letra y un procesador con el
// símbolo de código se enciende cuando le llegan los pulsos de sus pistas.
//
// Toda la secuencia termina antes de 5 s (WCAG 2.2.2) y con movimiento
// reducido se ve directamente el cuadro final.

import { TEMAS, MONO, SALIDA, FUENTES } from './tema.mjs';
import { esc, r, azar } from './comun.mjs';
import { patron } from './kene.mjs';
import { icono } from './stack.mjs';

const VARIANTES = {
  escritorio: {
    ancho: 828,
    alto: 340,
    franja: 26,
    x: 40,
    saludo: 96,
    nombre: [{ y: 154, texto: 'Yoshio Onuki Navas' }],
    fs: 44,
    barra: 176,
    rol: { y: 216, fs: 22 },
    linea: { y: 242, fs: 15, texto: 'Laravel, Livewire y bases de datos relacionales' },
    iconos: { y: 262, tam: 30 },
    chip: { cx: 672, cy: 170, tam: 96 },
    // La trama se ve a la derecha y se apaga hacia el nombre.
    fundido: { x2: 1, y2: 0, desde: 0.4, hasta: 0.74 },
    pistas: [
      [[720, 146], [742, 146], [762, 126], [828, 126]],
      [[720, 170], [828, 170]],
      [[720, 194], [742, 194], [762, 214], [828, 214]],
      [[648, 122], [648, 100], [628, 80], [586, 80]],
      [[672, 122], [672, 46]],
      [[696, 122], [696, 100], [716, 80], [774, 80], [792, 62]],
      [[648, 218], [648, 240], [628, 260], [586, 260]],
      [[672, 218], [672, 294]],
      [[696, 218], [696, 240], [716, 260], [774, 260], [792, 278]],
      [[624, 146], [594, 146], [578, 130], [578, 110]],
      [[624, 170], [566, 170]],
      [[624, 194], [594, 194], [578, 210], [578, 230]],
    ],
  },
  movil: {
    ancho: 358,
    alto: 470,
    franja: 20,
    x: 20,
    saludo: 190,
    nombre: [
      { y: 236, texto: 'Yoshio Onuki' },
      { y: 278, texto: 'Navas' },
    ],
    fs: 34,
    barra: 298,
    rol: { y: 334, fs: 19 },
    linea: { y: 358, fs: 14, texto: 'Laravel, Livewire y bases de datos' },
    iconos: { y: 380, tam: 28 },
    chip: { cx: 179, cy: 98, tam: 72 },
    // En el celular la trama va arriba, detrás del procesador, y se apaga
    // antes del saludo para no cruzarse con texto pequeño.
    fundido: { x2: 0, y2: 1, desde: 0.2, hasta: 0.36 },
    pistas: [
      [[215, 80], [240, 80], [256, 64], [358, 64]],
      [[215, 98], [358, 98]],
      [[215, 116], [240, 116], [256, 132], [358, 132]],
      [[143, 80], [118, 80], [102, 64], [0, 64]],
      [[143, 98], [0, 98]],
      [[143, 116], [118, 116], [102, 132], [0, 132]],
      [[179, 62], [179, 34]],
      [[179, 134], [179, 160]],
    ],
  },
};

const TECNOLOGIAS = ['php', 'laravel', 'livewire', 'mysql', 'alpinejs', 'tailwind'];
// Lo que se lee dentro del procesador.
export const SIGLA = '</>';
const GLIFOS = '01<>/{}[]=+*#$%&?ABCDEFGHJKLMNPQRSTUVWXYZ';
const PASOS = 6; // glifos al azar antes de la letra final

// Cronología, en segundos.
const T = {
  barrido: [0.1, 1.2],
  saludo: 0.3,
  nombre: 0.35,
  entreLetras: 0.035,
  letra: 0.42,
  chip: 0.45,
  pistas: 0.6,
  barra: 1.55,
  rol: 1.7,
  linea: 1.82,
  iconos: 2.0,
  pulsos: 2.15,
  encender: 3.2,
};

export async function portada({ tema, variante, sigla = SIGLA }) {
  const c = TEMAS[tema];
  const v = VARIANTES[variante];
  const { ancho: W, alto: H, franja: F } = v;
  const cw = v.fs * 0.6;
  const lh = v.fs * 1.2;
  const capas = [];
  const defs = [];
  const retraso = (s) => `animation-delay:${r(s)}s`;

  // Fondo, franjas y trama de kené revelada por el barrido.
  defs.push(
    `<clipPath id="marco"><rect width="${W}" height="${H}" rx="12"/></clipPath>`,
    patron('franjaArriba', `franja-${tema}`, { alto: F }),
    patron('franjaAbajo', `franja-abajo-${tema}`, { alto: F, y: H - F }),
    patron('trama', `trama-${tema}`, { ancho: variante === 'movil' ? 170 : 210, y: F }),
    `<linearGradient id="fundido" x1="0" y1="0" x2="${v.fundido.x2}" y2="${v.fundido.y2}">
      <stop offset="${v.fundido.desde}" stop-color="#fff" stop-opacity="${v.fundido.x2 ? 0 : 1}"/>
      <stop offset="${v.fundido.hasta}" stop-color="#fff" stop-opacity="${v.fundido.x2 ? 1 : 0}"/>
    </linearGradient>`,
    // El barrido es CSS, como todo lo demás: SMIL se congela con la imagen fuera de pantalla.
    `<clipPath id="barrido"><rect class="barrido" width="${W}" height="${H}" style="${retraso(T.barrido[0])}"/></clipPath>`,
    `<mask id="revelado">
      <g clip-path="url(#barrido)"><rect width="${W}" height="${H}" fill="url(#fundido)"/></g>
      <rect class="rm" width="${W}" height="${H}" fill="url(#fundido)"/>
    </mask>`,
    `<filter id="difuso" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${variante === 'movil' ? 10 : 14}"/></filter>`
  );

  capas.push(
    `<rect width="${W}" height="${H}" fill="${c.lienzo}"/>`,
    `<rect y="${F}" width="${W}" height="${H - 2 * F}" fill="url(#trama)" mask="url(#revelado)" opacity="${c.tramaOpacidad}"/>`,
    `<rect width="${W}" height="${F}" fill="url(#franjaArriba)" opacity="${c.franjaOpacidad}"/>`,
    `<rect y="${H - F}" width="${W}" height="${F}" fill="url(#franjaAbajo)" opacity="${c.franjaOpacidad}"/>`,
    `<g class="haz" opacity="0" style="${retraso(T.barrido[0])}">
      <rect x="-14" y="${F}" width="28" height="${H - 2 * F}" fill="${c.vivo}" opacity="0.3" filter="url(#difuso)"/>
      <rect x="-1" y="${F}" width="2" height="${H - 2 * F}" fill="${c.vivo}"/>
    </g>`
  );

  // Pistas del procesador: se dibujan desde el chip y luego les llegan pulsos de afuera.
  v.pistas.forEach((puntos, k) => {
    const d = `M${puntos.map(([px, py]) => `${px} ${py}`).join('L')}`;
    const [fx, fy] = puntos[puntos.length - 1];
    const sale = fx <= 0 || fx >= W;
    const dibujo = T.pistas + k * 0.04;
    capas.push(
      // Contorno del color del fondo para que la pista se lea sobre el kené.
      `<path class="pista" pathLength="1" d="${d}" fill="none" stroke="${c.lienzo}" stroke-width="6" stroke-linejoin="round" style="${retraso(dibujo)}"/>`,
      `<path class="pista" pathLength="1" d="${d}" fill="none" stroke="${c.pista}" stroke-width="1.5" stroke-linejoin="round" style="${retraso(dibujo)}"/>`,
      `<path class="encendido" d="${d}" fill="none" stroke="${c.pistaEncendida}" stroke-width="1.5" stroke-linejoin="round" style="${retraso(T.encender)}"/>`,
      `<path class="pulso" pathLength="1" d="${d}" fill="none" stroke="${c.vivo}" stroke-width="2.5" style="${retraso(T.pulsos + k * 0.05)}"/>`
    );
    if (!sale) {
      capas.push(
        `<circle class="via" cx="${fx}" cy="${fy}" r="3.5" fill="${c.lienzo}" stroke="${c.pista}" stroke-width="1.5" style="${retraso(dibujo + 0.45)}"/>`,
        `<circle class="encendido" cx="${fx}" cy="${fy}" r="3.5" fill="${c.lienzo}" stroke="${c.vivo}" stroke-width="1.5" style="${retraso(T.encender)}"/>`
      );
    }
  });

  // Procesador con las iniciales.
  const { cx, cy, tam } = v.chip;
  const m = tam / 2;
  const pines = [];
  for (const off of [-0.25, 0, 0.25]) {
    const p = off * tam;
    pines.push(
      `<rect x="${r(cx + p - 2)}" y="${r(cy - m - 7)}" width="4" height="7" rx="1"/>`,
      `<rect x="${r(cx + p - 2)}" y="${r(cy + m)}" width="4" height="7" rx="1"/>`,
      `<rect x="${r(cx - m - 7)}" y="${r(cy + p - 2)}" width="7" height="4" rx="1"/>`,
      `<rect x="${r(cx + m)}" y="${r(cy + p - 2)}" width="7" height="4" rx="1"/>`
    );
  }
  // Monoespaciada: la sigla cabe en el núcleo del chip (deja 14 px a cada lado).
  const yoFs = Math.min(tam * 0.32, (tam - 28) / (0.6 * [...sigla].length));
  const yoAncho = r(yoFs * 0.6 * [...sigla].length);
  capas.push(`<g class="s" style="${retraso(T.chip)}">
      <rect class="brillo" x="${r(cx - m)}" y="${r(cy - m)}" width="${tam}" height="${tam}" rx="16" fill="${c.vivo}" opacity="0.4" filter="url(#difuso)" style="${retraso(T.encender)}"/>
      <g fill="${c.chipBorde}">${pines.join('')}</g>
      <rect x="${r(cx - m)}" y="${r(cy - m)}" width="${tam}" height="${tam}" rx="${r(tam / 6)}" fill="${c.superficie}" stroke="${c.chipBorde}" stroke-width="1.5"/>
      <rect x="${r(cx - m + 10)}" y="${r(cy - m + 10)}" width="${tam - 20}" height="${tam - 20}" rx="${r(tam / 10)}" fill="none" stroke="${c.pista}"/>
      <text class="mono" x="${cx}" y="${r(cy + yoFs * 0.36)}" text-anchor="middle" fill="${c.tenue}" style="font-size:${r(yoFs)}px;font-weight:700" textLength="${yoAncho}" lengthAdjust="spacing">${esc(sigla)}</text>
      <text class="encendido mono" x="${cx}" y="${r(cy + yoFs * 0.36)}" text-anchor="middle" fill="${c.vivo}" style="font-size:${r(yoFs)}px;font-weight:700;${retraso(T.encender)}" textLength="${yoAncho}" lengthAdjust="spacing">${esc(sigla)}</text>
    </g>`);

  // Texto: saludo, nombre que se descifra, barra, rol, línea y tecnologías.
  const saludo = 'HOLA, SOY';
  const fsSaludo = variante === 'movil' ? 11.5 : 12;
  capas.push(
    `<text class="s mono" x="${v.x}" y="${v.saludo}" fill="${c.acento}" style="font-size:${fsSaludo}px;font-weight:700;${retraso(T.saludo)}" textLength="${r(saludo.length * fsSaludo * 0.75)}" lengthAdjust="spacing">${saludo}</text>`
  );

  let letra = 0;
  for (const linea of v.nombre) {
    [...linea.texto].forEach((caracter, i) => {
      if (caracter === ' ') return;
      const x = v.x + i * cw;
      const siguiente = azar(`${linea.texto}${i}`);
      const glifos = [' '];
      for (let k = 0; k < PASOS - 1; k++) glifos.push(GLIFOS[Math.floor(siguiente() * GLIFOS.length)]);
      glifos.push(caracter);
      const id = `celda${letra}`;
      defs.push(`<clipPath id="${id}"><rect x="${r(x)}" y="${r(linea.y - v.fs * 0.9)}" width="${r(cw + 1)}" height="${r(lh)}"/></clipPath>`);
      const textos = glifos
        .map((g, k) => {
          if (g === ' ') return '';
          const final = k === glifos.length - 1;
          return `<text class="n" x="${r(x)}" y="${r(linea.y + k * lh)}" fill="${final ? c.texto : c.vivo}"${final ? '' : ' opacity="0.8"'} textLength="${r(cw)}" lengthAdjust="spacingAndGlyphs">${esc(g)}</text>`;
        })
        .join('');
      capas.push(
        `<g clip-path="url(#${id})"><g class="r" style="${retraso(T.nombre + letra * T.entreLetras)}">${textos}</g></g>`
      );
      letra++;
    });
  }

  capas.push(
    `<rect class="b" x="${v.x}" y="${v.barra}" width="56" height="4" rx="2" fill="${c.vivo}" style="${retraso(T.barra)}"/>`,
    `<text class="s sans" x="${v.x}" y="${v.rol.y}" fill="${c.texto}" style="font-size:${v.rol.fs}px;font-weight:600;${retraso(T.rol)}">Desarrollador de software</text>`,
    `<text class="s sans" x="${v.x}" y="${v.linea.y}" fill="${c.tenue}" style="font-size:${v.linea.fs}px;font-weight:400;${retraso(T.linea)}">${esc(v.linea.texto)}</text>`
  );

  for (const [k, nombre] of TECNOLOGIAS.entries()) {
    const x = v.x + k * (v.iconos.tam + 8);
    capas.push(
      `<g class="p" style="${retraso(T.iconos + k * 0.07)}">${await icono(nombre, c, x, v.iconos.y, v.iconos.tam)}</g>`
    );
  }

  const fin = T.encender + 0.4;
  if (fin > 5) throw new Error(`Portada: la animación dura ${fin} s y el tope es 5 s.`);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="titulo descripcion">
  <title id="titulo">Yoshio Onuki Navas, desarrollador de software</title>
  <desc id="descripcion">Portada animada: el nombre se descifra letra por letra sobre el kené del SIGA de la UNIA y un procesador con el símbolo de código se enciende. Laravel, Livewire y bases de datos relacionales.</desc>
  <!-- Kené del SIGA de la UNIA. Íconos: skillicons.dev (MIT) y Simple Icons (CC0). -->
  <style>
    text { font-family: ${MONO}; }
    ${FUENTES}
    .n { font-size: ${v.fs}px; font-weight: 700; }
    .v { animation: aparecer 300ms ease-out both; }
    .s { animation: subir 320ms ${SALIDA} both; }
    .r { animation: descifrar ${T.letra}s steps(${PASOS}, end) both; }
    .b { transform-box: fill-box; transform-origin: left center; animation: crecer 320ms ${SALIDA} both; }
    .p { transform-box: fill-box; transform-origin: center; animation: brotar 260ms ${SALIDA} both; }
    .pista { stroke-dasharray: 1; animation: trazar 500ms ${SALIDA} both; }
    .pulso { stroke-dasharray: 0.1 1.3; stroke-dashoffset: -1; animation: pulsar 600ms ease-in-out both; }
    .via { animation: aparecer 200ms ease-out both; }
    .brillo { animation: aparecer 400ms ease-out both; }
    .encendido { animation: aparecer 350ms ease-out both; }
    .haz { animation: barrer ${T.barrido[1]}s linear both; }
    .barrido { transform-box: fill-box; transform-origin: left center; animation: revelar ${T.barrido[1]}s linear both; }
    .rm { display: none; }
    @keyframes aparecer { from { opacity: 0; } }
    @keyframes subir { from { opacity: 0; transform: translateY(6px); } }
    @keyframes descifrar { to { transform: translateY(-${r(PASOS * lh)}px); } }
    @keyframes crecer { from { transform: scaleX(0); } }
    @keyframes revelar { from { transform: scaleX(0); } }
    @keyframes brotar { from { opacity: 0; transform: scale(0.85); } }
    @keyframes trazar { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
    @keyframes pulsar { from { stroke-dashoffset: -1; } to { stroke-dashoffset: 0.1; } }
    @keyframes barrer { from { opacity: 0; transform: translateX(0); } 8%, 92% { opacity: 1; } to { opacity: 0; transform: translateX(${W}px); } }
    @media (prefers-reduced-motion: reduce) {
      .v, .s, .b, .p, .pista, .via, .brillo, .encendido { animation: none; }
      .r { animation: none; transform: translateY(-${r(PASOS * lh)}px); }
      .pulso, .haz { display: none; }
      .rm { display: inline; }
    }
  </style>
  <defs>
    ${defs.join('\n    ')}
  </defs>
  <g class="v" clip-path="url(#marco)">
  ${capas.join('\n  ')}
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="11.5" fill="none" stroke="${c.borde}"/>
</svg>
`;
}
