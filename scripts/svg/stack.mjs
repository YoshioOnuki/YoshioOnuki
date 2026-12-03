// Stack por grupos: ícono y nombre de cada tecnología. En escritorio cada
// grupo es una fila con su título a la izquierda; en el celular el título va
// arriba y los íconos bajan de cuatro en cuatro.

import { readFile } from 'node:fs/promises';
import { TEMAS, SANS } from './tema.mjs';
import { esc, r } from './comun.mjs';

export const GRUPOS = [
  {
    titulo: 'Backend y datos',
    items: [
      ['php', 'PHP'],
      ['laravel', 'Laravel'],
      ['livewire', 'Livewire'],
      ['mysql', 'MySQL'],
      ['postgres', 'PostgreSQL'],
      ['redis', 'Redis'],
    ],
  },
  {
    titulo: 'Frontend',
    items: [
      ['alpinejs', 'Alpine.js'],
      ['vue', 'Vue.js'],
      ['tailwind', 'Tailwind CSS'],
      ['bootstrap', 'Bootstrap'],
      ['js', 'JavaScript'],
      ['html', 'HTML'],
      ['css', 'CSS'],
    ],
  },
  {
    titulo: 'Herramientas',
    items: [
      ['docker', 'Docker'],
      ['ubuntu', 'Ubuntu'],
      ['git', 'Git'],
      ['github', 'GitHub'],
      ['githubactions', 'GitHub Actions'],
      ['vscode', 'VS Code'],
      ['postman', 'Postman'],
      ['figma', 'Figma'],
    ],
  },
];

// Va en una tarjeta con fondo propio, como el resto del perfil, para que se
// lea igual sobre cualquier fondo. En escritorio, celdas de ancho fijo tras
// la columna de títulos (828 px en total, como el resto del perfil). En el celular, cuatro íconos
// repartidos en los 358 px que mide el README en un teléfono de 390 px.
const VARIANTES = {
  escritorio: { pad: 20, columnaTitulo: 124, celda: 83, porFila: 8, tituloArriba: false },
  movil: { pad: 16, contenido: 326, porFila: 4, tituloArriba: true },
};

const ICONO = 44;
const FILA = 70; // ícono, aire y nombre
const ENTRE_GRUPOS = 22;
const ALTO_TITULO = 30; // solo en el celular, donde el título va arriba
const PIE = 6; // aire bajo los últimos nombres
const ANCHO_LETRA = 6.6; // estimado para 12 px; sirve para no cortar nombres en los bordes

// Livewire no está en skillicons.dev: se dibuja con el mismo marco y el
// trazo de Simple Icons (CC0), en el rosa de su logo.
const LIVEWIRE =
  'M12.001 0C6.1735 0 1.4482 4.9569 1.4482 11.0723c0 2.0888.5518 4.0417 1.5098 5.709.2492.2796.544.4843.9649.4843 1.3388 0 1.2678-2.0644 2.6074-2.0644 1.3395 0 1.4111 2.0644 2.75 2.0644 1.3388 0 1.2659-2.0644 2.6054-2.0644.5845 0 .9278.3967 1.2403.8398-.2213-.2055-.4794-.3476-.8203-.3476-1.1956 0-1.3063 1.6771-2.2012 2.1406v4.5097c0 .9145.7418 1.6563 1.6562 1.6563.9145 0 1.6563-.7418 1.6563-1.6563v-5.8925c.308.4332.647.8144 1.2207.8144 1.3388 0 1.266-2.0644 2.6055-2.0644.465 0 .7734.2552 1.039.58-.1294-.0533-.2695-.0878-.4297-.0878-1.1582 0-1.296 1.574-2.1171 2.0937v2.4356c0 .823.6672 1.4902 1.4902 1.4902s1.4902-.6672 1.4902-1.4902V16.371c.3234.4657.6684.8945 1.2774.8945.7955 0 1.093-.7287 1.4843-1.3203.6878-1.4704 1.0743-3.1245 1.0743-4.873C22.5518 4.9569 17.8284 0 12.001 0zm-.5664 2.877c2.8797 0 5.2148 2.7836 5.2148 5.8066 0 3.023-1.5455 5.1504-5.2148 5.1504-3.6693 0-5.2149-2.1274-5.2149-5.1504S8.5548 2.877 11.4346 2.877zM10.0322 4.537a1.9554 2.1583 0 00-1.955 2.1582 1.9554 2.1583 0 001.955 2.1582 1.9554 2.1583 0 001.9551-2.1582 1.9554 2.1583 0 00-1.955-2.1582zm-.3261.664a.9777.9961 0 01.9785.9962.9777.9961 0 01-.9785.996.9777.9961 0 01-.9766-.996.9777.9961 0 01.9766-.9961zM6.7568 15.6935c-1.0746 0-1.2724 1.3542-1.9511 1.9648v1.7813c0 .823.6672 1.4902 1.4902 1.4902s1.4902-.6672 1.4902-1.4902v-3.1817c-.2643-.3237-.5767-.5644-1.0293-.5644Z';

// Ícono de skillicons.dev en su marco, al tamaño pedido. También lo usa la portada.
export async function icono(nombre, c, x, y, tam = ICONO) {
  const caja = `x="${r(x)}" y="${r(y)}" width="${tam}" height="${tam}" viewBox="0 0 256 256"`;
  if (nombre === 'livewire') {
    return `<svg ${caja}><rect width="256" height="256" rx="60" fill="${c.fondoIcono}"/><path transform="translate(44 44) scale(7)" fill="#fb70a9" d="${LIVEWIRE}"/></svg>`;
  }
  const archivo = new URL(`../../assets/iconos/${c.iconos}/${nombre}.svg`, import.meta.url);
  const fuente = await readFile(archivo, 'utf8');
  const interior = fuente.match(/<g transform="translate\(0, 0\)">\s*(<svg[\s\S]*?<\/svg>)\s*<\/g>/);
  if (!interior) throw new Error(`Stack: no se reconoce el ícono ${nombre}`);
  // Los ids de degradados y recortes llevan el nombre del ícono para no chocar entre sí.
  return interior[1]
    .replace(/^<svg[^>]*>/, (apertura) => {
      const atributos = apertura.slice(4, -1).replace(/\s(width|height|x|y|viewBox|xmlns)="[^"]*"/g, '');
      return `<svg ${caja}${atributos}>`;
    })
    .replace(/id="([^"]+)"/g, (_, id) => `id="${nombre}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${nombre}-${id})`)
    .replace(/\n/g, '');
}

// Posición de un ícono y de su nombre. El nombre va centrado bajo el ícono,
// salvo en los bordes del celular, donde se alinea al borde si no cabe.
function lugar(v, col, etiqueta) {
  if (!v.tituloArriba) {
    const centro = v.columnaTitulo + col * v.celda + v.celda / 2;
    return { x: centro - ICONO / 2, texto: centro, clase: 'n' };
  }
  const x = col * ((v.contenido - ICONO) / (v.porFila - 1));
  const mitad = ([...etiqueta].length * ANCHO_LETRA) / 2;
  if (col === 0 && mitad > ICONO / 2) return { x, texto: 0, clase: 'n inicio' };
  if (col === v.porFila - 1 && mitad > ICONO / 2) return { x, texto: v.contenido, clase: 'n fin' };
  return { x, texto: x + ICONO / 2, clase: 'n' };
}

export async function stack({ tema, variante }) {
  const c = TEMAS[tema];
  const v = VARIANTES[variante];
  const capas = [];
  let y = 0;

  for (const grupo of GRUPOS) {
    const filas = Math.ceil(grupo.items.length / v.porFila);

    if (v.tituloArriba) {
      capas.push(`<text x="0" y="${y + 17}" class="g" fill="${c.texto}">${esc(grupo.titulo)}</text>`);
      y += ALTO_TITULO;
    } else {
      capas.push(`<text x="0" y="${y + ICONO / 2 + 5}" class="g" fill="${c.texto}">${esc(grupo.titulo)}</text>`);
    }

    for (const [k, [nombre, etiqueta]] of grupo.items.entries()) {
      const top = y + Math.floor(k / v.porFila) * FILA;
      const sitio = lugar(v, k % v.porFila, etiqueta);
      capas.push(await icono(nombre, c, sitio.x, top));
      capas.push(`<text x="${r(sitio.texto)}" y="${top + ICONO + 19}" class="${sitio.clase}" fill="${c.tenue}">${esc(etiqueta)}</text>`);
    }
    y += filas * FILA + ENTRE_GRUPOS;
  }

  const contenido = v.contenido ?? v.columnaTitulo + v.porFila * v.celda;
  const ancho = contenido + v.pad * 2;
  const alto = y - ENTRE_GRUPOS + PIE + v.pad * 2;
  const nombres = GRUPOS.map((g) => `${g.titulo}: ${g.items.map(([, e]) => e).join(', ')}`).join('. ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}" role="img" aria-labelledby="titulo">
  <title id="titulo">${esc(nombres)}.</title>
  <!-- Íconos: skillicons.dev (MIT, © 2022 tandpfun) y Simple Icons (CC0). -->
  <style>
    text { font-family: ${SANS}; }
    .g { font-size: 14px; font-weight: 600; }
    .n { font-size: 12px; text-anchor: middle; }
    .inicio { text-anchor: start; }
    .fin { text-anchor: end; }
  </style>
  <rect x="0.5" y="0.5" width="${ancho - 1}" height="${alto - 1}" rx="12" fill="${c.tarjeta}" stroke="${c.borde}"/>
  <g transform="translate(${v.pad} ${v.pad + 2})">
  ${capas.join('\n  ')}
  </g>
</svg>
`;
}
