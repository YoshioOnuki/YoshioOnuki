// Une la versión clara y la oscura de una imagen en un solo SVG que elige
// sola según el tema. Un SVG mostrado como imagen sigue el color-scheme de la
// página (el tema de GitHub), así que funciona también donde GitHub no
// cambia de imagen por tema, como la app móvil o una imagen dentro de un
// enlace.
//
// Condición para los generadores: los colores van en atributos (fill,
// stroke, opacity) y el <style> no lleva colores; así el de la versión clara
// sirve para las dos.

const APERTURA = /^<svg[^>]*>/;

const cuerpo = (svg) => svg.replace(APERTURA, '').replace(/<\/svg>\s*$/, '');
const estilo = (svg) => svg.match(/<style>[\s\S]*?<\/style>/)?.[0] ?? '';
const sinEstilo = (s) => s.replace(/<style>[\s\S]*?<\/style>/, '');
const sinTitulo = (s) => s.replace(/<title[\s\S]*?<\/title>/, '').replace(/<desc[\s\S]*?<\/desc>/, '');
const prefijar = (s) =>
  s
    .replace(/\sid="([^"]+)"/g, ' id="o-$1"')
    .replace(/url\(#([^)]+)\)/g, 'url(#o-$1)')
    .replace(/href="#([^"]+)"/g, 'href="#o-$1"');

export function adaptable(claro, oscuro) {
  const apertura = claro.match(APERTURA)[0];
  if (apertura !== oscuro.match(APERTURA)[0]) throw new Error('Las dos versiones deben medir lo mismo');
  const titulo = claro.match(/<title[\s\S]*?<\/title>/)?.[0] ?? '';
  const descripcion = claro.match(/<desc[\s\S]*?<\/desc>/)?.[0] ?? '';
  const temas =
    '<style>.tema-oscuro { display: none; } @media (prefers-color-scheme: dark) { .tema-claro { display: none; } .tema-oscuro { display: inline; } }</style>';
  return `${apertura}
  ${titulo}
  ${descripcion}
  ${temas}
  ${estilo(claro)}
  <g class="tema-claro">${sinTitulo(sinEstilo(cuerpo(claro)))}</g>
  <g class="tema-oscuro">${prefijar(sinTitulo(sinEstilo(cuerpo(oscuro))))}</g>
</svg>
`;
}
