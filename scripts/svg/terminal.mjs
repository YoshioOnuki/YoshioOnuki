// Cabecera del perfil: una terminal que teclea `php artisan make:developer`
// y `php artisan about`, con la actividad real de GitHub.
//
// El texto se maqueta en columnas fijas y cada tramo lleva textLength: así
// los puntos guía y los valores alineados a la derecha quedan exactos con
// cualquier fuente monoespaciada del sistema (SF Mono, Menlo, Consolas…).

import { TEMAS, MONO, SALIDA } from './tema.mjs';
import { esc, r, azar } from './comun.mjs';
import { patron } from './kene.mjs';

// La ventana ocupa todo el ancho de la imagen. En escritorio mide 828 px,
// como el resto de las piezas del perfil, para que todas compartan bordes.
const VARIANTES = {
  escritorio: { ancho: 828, columnas: 85, barra: 40, padY: 20, fs: 15, lh: 22, titulo: 12.5 },
  movil: { ancho: 419, columnas: 43, barra: 34, padY: 16, fs: 15, lh: 22, titulo: 12 },
};

const RADIO = 10;
const SUBIDA = 8; // la ventana entra subiendo; este aire abajo evita que se recorte
// Toda la secuencia, parpadeo incluido, cabe en 5 s: así no hace falta un
// control para pausarla (WCAG 2.2.2) y el contenido llega pronto.
const INICIO = 0.25; // la ventana ya se ve cuando aparece el primer prompt
const ANTES_DE_TECLEAR = 0.2;
const ENTER = 0.2; // pausa entre la última tecla y la salida
const ENTRE_LINEAS = 0.04; // la salida llega como un flujo, no de golpe
const ENTRE_COMANDOS = 0.25;
const PARPADEO = 0.8; // un solo parpadeo del cursor final

const largo = (texto) => [...texto].length;

function contenido(movil, d) {
  const fila = (clave, valor, claveMovil, valorMovil) => ({
    tipo: 'fila',
    clave: movil && claveMovil ? claveMovil : clave,
    valor: movil && valorMovil ? valorMovil : valor,
  });

  const creado = movil
    ? [
        { tipo: 'info', partes: [['Developer ', 400], ['[YoshioOnuki.php]', 700]] },
        { tipo: 'sigue', partes: [['created successfully.', 400]] },
      ]
    : [
        {
          tipo: 'info',
          partes: [['Developer ', 400], ['[app/Developers/YoshioOnuki.php]', 700], [' created successfully.', 400]],
        },
      ];

  return [
    { comando: 'php artisan make:developer YoshioOnuki', salida: [{ tipo: 'vacia' }, ...creado, { tipo: 'vacia' }] },
    {
      comando: 'php artisan about',
      salida: [
        { tipo: 'vacia' },
        { tipo: 'seccion', titulo: 'Desarrollador' },
        fila('Nombre', 'Yoshio Onuki Navas'),
        fila('Rol', 'Desarrollador de software'),
        fila('Trabajo', 'Universidad Nacional Intercultural de la Amazonía', null, 'UNIA'),
        fila('Ubicación', 'Pucallpa, Perú'),
        fila('Especialidad', 'Laravel, Livewire y bases de datos relacionales', null, 'Laravel y Livewire'),
        { tipo: 'vacia' },
        { tipo: 'seccion', titulo: 'Actividad en GitHub' },
        fila('Contribuciones en el último año', d.total, 'Contribuciones (último año)'),
        fila('Racha actual', d.rachaActual),
        fila('Racha más larga', d.rachaMax),
        { tipo: 'vacia' },
      ],
    },
  ];
}

// Tiempos de cada tecla: entre 22 y 46 ms, con una pausa breve en los espacios.
function tecleo(comando) {
  const siguiente = azar(comando);
  const tiempos = [];
  let t = 0;
  for (const letra of comando) {
    t += 0.022 + siguiente() * 0.024 + (letra === ' ' ? 0.015 : 0);
    tiempos.push(t);
  }
  return tiempos;
}

export function terminal({ tema, variante, datos }) {
  const c = TEMAS[tema];
  const v = VARIANTES[variante];
  const cw = v.fs * 0.6;
  const anchoVentana = v.ancho;
  const padX = (v.ancho - v.columnas * cw) / 2;
  const bloques = contenido(variante === 'movil', datos);
  const filas = bloques.reduce((n, b) => n + 1 + b.salida.length, 0) + 1;
  const altoVentana = v.barra + v.padY * 2 + filas * v.lh;
  const ancho = anchoVentana;
  const alto = altoVentana + SUBIDA;
  const x0 = 0;
  const y0 = 0;
  const xt = x0 + padX;
  const yt = y0 + v.barra + v.padY;
  const x = (col) => r(xt + col * cw);
  const yFila = (i) => r(yt + i * v.lh);
  const base = (i) => r(yt + i * v.lh + (v.lh + v.fs * 0.7) / 2);
  const centro = (i) => r(yt + i * v.lh + v.lh / 2);

  const defs = [];
  const reglas = [];
  const capas = [];
  let fila = 0;
  let t = INICIO;
  let id = 0;

  const texto = (col, i, contenidoTexto, { color = c.texto, peso = 400, ancla, clase, estilo, extra = '' } = {}) => {
    const n = largo(contenidoTexto);
    return `<text x="${x(col)}" y="${base(i)}" fill="${color}"${peso !== 400 ? ` font-weight="${peso}"` : ''}${
      ancla ? ` text-anchor="${ancla}"` : ''
    }${clase ? ` class="${clase}"` : ''}${estilo ? ` style="${estilo}"` : ''} textLength="${r(n * cw)}" lengthAdjust="spacing"${extra}>${esc(contenidoTexto)}</text>`;
  };

  const prompt = (i) => {
    const cx = x(2) + cw / 2;
    const cy = centro(i);
    return (
      texto(0, i, '~', { color: c.tenue }) +
      `<path d="M${r(cx - 2.5)} ${r(cy - 4.5)}L${r(cx + 2)} ${cy}L${r(cx - 2.5)} ${r(cy + 4.5)}" fill="none" stroke="${c.acento}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    );
  };

  const aparece = (segundos) => `animation-delay:${r(segundos)}s`;

  for (const bloque of bloques) {
    // Prompt y tecleo del comando.
    const i = fila++;
    const tiempos = tecleo(bloque.comando);
    const empieza = t + ANTES_DE_TECLEAR;
    const n = tiempos.length;
    const tecleado = tiempos[n - 1];
    const termina = empieza + tecleado;
    const k = id++;

    // Tecleo con keyframes CSS en saltos (step-end), uno por tecla. No se usa
    // SMIL: Chrome lo congela mientras la imagen está fuera de pantalla y se
    // desfasaría de las demás animaciones, que son CSS.
    const pct = (s, total) => `${Math.round((s / total) * 100000) / 1000}%`;
    reglas.push(
      `@keyframes teclear${k} { 0% { transform: scaleX(0); } ${tiempos.map((s, j) => `${pct(s, tecleado)} { transform: scaleX(${Math.round(((j + 1) / n) * 10000) / 10000}); }`).join(' ')} }`,
      `.teclear${k} { transform-box: fill-box; transform-origin: left center; animation: teclear${k} ${r(tecleado)}s step-end ${r(empieza)}s both; }`,
      `@keyframes cursor${k} { 0% { transform: translateX(0); } ${tiempos.map((s, j) => `${pct(s, tecleado + ENTER)} { transform: translateX(${r((j + 1) * cw)}px); }`).join(' ')} 100% { transform: translateX(${r(n * cw)}px); opacity: 0; } }`,
      `.cursor${k} { animation: cursor${k} ${r(tecleado + ENTER)}s step-end ${r(empieza)}s both; }`
    );

    capas.push(`<g class="l" style="${aparece(t)}">${prompt(i)}</g>`);
    defs.push(`<clipPath id="t${k}"><rect class="teclear${k}" x="${x(4)}" y="${yFila(i)}" width="${r(n * cw)}" height="${v.lh}"/></clipPath>`);
    capas.push(texto(4, i, bloque.comando, { clase: 't', extra: ` clip-path="url(#t${k})"` }));
    capas.push(
      `<g class="l k" style="${aparece(t)}"><rect class="cursor${k}" x="${x(4)}" y="${r(yFila(i) + 3)}" width="${r(cw)}" height="${v.lh - 6}" fill="${c.acento}" fill-opacity="0.85"/></g>`
    );
    t = termina + ENTER;

    // Salida del comando, línea por línea.
    for (const linea of bloque.salida) {
      const j = fila++;
      if (linea.tipo === 'vacia') continue;
      t += ENTRE_LINEAS;
      const partes = [];

      if (linea.tipo === 'info' || linea.tipo === 'sigue') {
        if (linea.tipo === 'info') {
          partes.push(
            `<rect x="${x(2)}" y="${r(yFila(j) + 3)}" width="${r(6 * cw)}" height="${v.lh - 6}" rx="2" fill="${c.info}"/>`,
            texto(3, j, 'INFO', { color: c.infoTexto, peso: 700 })
          );
        }
        const total = linea.partes.map(([s]) => s).join('');
        const tspans = linea.partes
          .map(([s, peso]) => `<tspan${peso !== 400 ? ` font-weight="${peso}"` : ''}>${esc(s)}</tspan>`)
          .join('');
        partes.push(
          `<text x="${x(9)}" y="${base(j)}" fill="${c.texto}" textLength="${r(largo(total) * cw)}" lengthAdjust="spacing" xml:space="preserve">${tspans}</text>`
        );
        comprobar(9 + largo(total) <= v.columnas, `«${total}» no cabe en ${variante}`);
      }

      if (linea.tipo === 'seccion') {
        const desde = 2 + largo(linea.titulo) + 1;
        partes.push(
          texto(2, j, linea.titulo, { color: c.acento, peso: 700 }),
          texto(desde, j, '.'.repeat(v.columnas - desde), { color: c.puntos })
        );
      }

      if (linea.tipo === 'fila') {
        const desde = 2 + largo(linea.clave) + 1;
        const hasta = v.columnas - largo(linea.valor) - 1;
        comprobar(hasta - desde >= 3, `«${linea.clave}: ${linea.valor}» no cabe en ${variante}`);
        partes.push(
          texto(2, j, linea.clave),
          texto(desde, j, '.'.repeat(hasta - desde), { color: c.puntos }),
          texto(v.columnas, j, linea.valor, { peso: 700, ancla: 'end' })
        );
      }

      capas.push(`<g class="l" style="${aparece(t)}">${partes.join('')}</g>`);
    }
    t += ENTRE_COMANDOS;
  }

  // Prompt final con el cursor, que parpadea una vez y se queda.
  const i = fila++;
  capas.push(`<g class="l" style="${aparece(t)}">${prompt(i)}</g>`);
  capas.push(
    `<rect class="c" style="animation-delay:${r(t)}s,${r(t + 0.1)}s" x="${x(4)}" y="${r(yFila(i) + 3)}" width="${r(cw)}" height="${v.lh - 6}" fill="${c.acento}" fill-opacity="0.85"/>`
  );

  comprobar(t + 0.1 + PARPADEO <= 5, `la animación dura ${r(t + 0.1 + PARPADEO)} s y el tope es 5 s`);

  // Barra de título con la franja de kené del SIGA, que se desvanece hacia el título.
  const cyBarra = r(y0 + v.barra / 2);
  const ventana = `
  <rect x="${x0}" y="${y0}" width="${r(anchoVentana)}" height="${r(altoVentana)}" rx="${RADIO}" fill="${c.ventana}"/>
  <g clip-path="url(#marco)">
    <rect x="${x0}" y="${y0}" width="${r(anchoVentana)}" height="${v.barra}" fill="${c.barra}"/>
    <rect x="${x0}" y="${y0}" width="${r(anchoVentana)}" height="${v.barra}" fill="url(#kene)" mask="url(#desvanecer)" opacity="${c.franjaOpacidad}"/>
    <rect x="${x0}" y="${r(y0 + v.barra - 1)}" width="${r(anchoVentana)}" height="1" fill="${c.borde}"/>
  </g>
  <rect x="${r(x0 + 0.5)}" y="${r(y0 + 0.5)}" width="${r(anchoVentana - 1)}" height="${r(altoVentana - 1)}" rx="${RADIO - 0.5}" fill="none" stroke="${c.borde}"/>
  ${[0, 1, 2].map((k) => `<circle cx="${x0 + 20 + k * 18}" cy="${cyBarra}" r="5.5" fill="${c.borde}"/>`).join('')}
  <text x="${r(x0 + anchoVentana / 2)}" y="${r(cyBarra + v.titulo * 0.35)}" text-anchor="middle" fill="${c.tenue}" style="font-size:${v.titulo}px">yoshio@pucallpa: ~</text>`;

  const kene = `
    ${patron('kene', `franja-${tema}`, { alto: v.barra - 1, x: x0, y: y0 })}
    <linearGradient id="fundido" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0.58" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#fff"/>
    </linearGradient>
    <mask id="desvanecer"><rect x="${x0}" y="${y0}" width="${r(anchoVentana)}" height="${v.barra}" fill="url(#fundido)"/></mask>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${r(ancho)}" height="${r(alto)}" viewBox="0 0 ${r(ancho)} ${r(alto)}" role="img" aria-labelledby="titulo descripcion">
  <title id="titulo">Terminal de Yoshio Onuki</title>
  <desc id="descripcion">php artisan make:developer YoshioOnuki crea al desarrollador; php artisan about muestra su nombre, rol, trabajo, ubicación, especialidad y su actividad en GitHub: ${esc(datos.total)} contribuciones en el último año, racha actual de ${esc(datos.rachaActual)} y racha más larga de ${esc(datos.rachaMax)}.</desc>
  <style>
    text { font-family: ${MONO}; font-size: ${v.fs}px; }
    .v { animation: ventana 400ms ${SALIDA} both; }
    .l { animation: linea 240ms ${SALIDA} both; }
    .c { animation: linea 240ms ${SALIDA} both, parpadeo ${PARPADEO}s steps(1, end) 1; }
    @keyframes ventana { from { opacity: 0; transform: translateY(${SUBIDA}px); } }
    @keyframes linea { from { opacity: 0; transform: translateY(3px); } }
    @keyframes parpadeo { 50% { opacity: 0; } }
    @keyframes aparecer { from { opacity: 0; } }
    ${reglas.join('\n    ')}
    @media (prefers-reduced-motion: reduce) {
      .v, .l, .c { animation: aparecer 200ms ease-out both; animation-delay: 0s !important; }
      .t { clip-path: none; }
      .k { display: none; }
    }
  </style>
  <defs>
    <clipPath id="marco"><rect x="${x0}" y="${y0}" width="${r(anchoVentana)}" height="${r(altoVentana)}" rx="${RADIO}"/></clipPath>${kene}
    ${defs.join('\n    ')}
  </defs>
  <g class="v">${ventana}
  ${capas.join('\n  ')}
  </g>
</svg>
`;
}

function comprobar(condicion, mensaje) {
  if (!condicion) throw new Error(`Terminal: ${mensaje}. Acorte el texto o use su versión corta.`);
}
