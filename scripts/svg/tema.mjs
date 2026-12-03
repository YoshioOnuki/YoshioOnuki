// Colores, fuentes y curvas compartidos por todas las imágenes del perfil.
// El rojo es el de Laravel; en el tema claro se oscurece para que el texto
// pequeño llegue a 4.5:1 sobre blanco.

export const TEMAS = {
  oscuro: {
    ventana: '#151a21',
    barra: '#1b2129',
    borde: '#30363d',
    texto: '#e6edf3',
    tenue: '#9198a1',
    puntos: '#3d444d',
    acento: '#ff2d20',
    info: '#1f6feb',
    infoTexto: '#ffffff',
    kene: '#ff2d20',
    keneOpacidad: 0.3,
    iconos: 'dark',
    fondoIcono: '#242938',
  },
  claro: {
    ventana: '#ffffff',
    barra: '#f6f8fa',
    borde: '#d0d7de',
    texto: '#1f2328',
    tenue: '#59636e',
    puntos: '#c5ccd3',
    acento: '#d4251a',
    info: '#0969da',
    infoTexto: '#ffffff',
    kene: '#ff2d20',
    keneOpacidad: 0.22,
    iconos: 'light',
    fondoIcono: '#f4f2ed',
  },
};

export const MONO = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
export const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif';

// Salida rápida y sin rebote, para entradas que se ven una sola vez.
export const SALIDA = 'cubic-bezier(0.23, 1, 0.32, 1)';
