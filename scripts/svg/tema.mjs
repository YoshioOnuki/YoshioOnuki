// Colores, fuentes y curvas compartidos por todas las imágenes del perfil.
// El acento es un azul de tono 262 en OKLCH (entre cobalto e índigo): en el
// tema claro, oscuro para el texto (6.2:1 sobre blanco); en el oscuro, claro
// (7.7:1 sobre las tarjetas). «vivo» es el mismo azul para formas y brillos.

export const TEMAS = {
  oscuro: {
    ventana: '#151a21',
    barra: '#1b2129',
    borde: '#30363d',
    texto: '#e6edf3',
    tenue: '#9198a1',
    puntos: '#3d444d',
    acento: '#81adff',
    info: '#285cc2',
    infoTexto: '#ffffff',
    franjaOpacidad: 0.55,
    tramaOpacidad: 0.34,
    iconos: 'dark',
    fondoIcono: '#242938',
    // Portada, tarjetas y contacto
    lienzo: '#010409',
    superficie: '#0d1117',
    elevado: '#151b23',
    vivo: '#5c94ff',
    pista: '#3d444d',
    pistaEncendida: '#274070',
    chipBorde: '#656c76',
    tinte: 0.16,
    tarjeta: '#151b23',
    chip: '#0d1117',
    exito: '#3fb950',
    aviso: '#d29922',
  },
  claro: {
    ventana: '#ffffff',
    barra: '#f6f8fa',
    borde: '#d0d7de',
    texto: '#1f2328',
    tenue: '#59636e',
    puntos: '#c5ccd3',
    acento: '#285cc2',
    info: '#285cc2',
    infoTexto: '#ffffff',
    franjaOpacidad: 0.6,
    tramaOpacidad: 0.3,
    iconos: 'light',
    fondoIcono: '#f4f2ed',
    // Portada, tarjetas y contacto
    lienzo: '#ffffff',
    superficie: '#ffffff',
    elevado: '#f6f8fa',
    vivo: '#306ce2',
    pista: '#afb8c1',
    pistaEncendida: '#a8c1f3',
    chipBorde: '#8c959f',
    tinte: 0.1,
    tarjeta: '#ffffff',
    chip: '#f6f8fa',
    exito: '#116329',
    aviso: '#7d4e00',
  },
};

export const MONO = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
export const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif';

// Salida rápida y sin rebote, para entradas que se ven una sola vez.
export const SALIDA = 'cubic-bezier(0.23, 1, 0.32, 1)';

// Las pilas de fuentes llevan comillas: van en el <style> del SVG, nunca en un style en línea.
export const FUENTES = `.sans { font-family: ${SANS}; } .mono { font-family: ${MONO}; }`;
