// Proyectos del perfil, en el orden en que se muestran (de a dos por fila).
// Las versiones vienen del composer.json de cada uno.

export const PROYECTOS = [
  {
    id: 'siga',
    nombre: 'SIGA UNIA NBB',
    origen: 'UNIA, 2026',
    descripcion: 'Gestión académica de la universidad: matrícula, notas, horarios y sílabos para toda la comunidad.',
    stack: ['Laravel 7', 'Vue 2', 'MariaDB', 'Docker'],
    estado: { texto: 'En producción', tono: 'exito' },
    enlace: 'https://siga.unia.edu.pe',
    icono: 'universidad',
  },
  {
    id: 'jningenieria',
    nombre: 'JNIngeniería',
    origen: 'Empresa de ingeniería, 2026',
    descripcion: 'Facturación y gestión de proyectos de obra para una empresa de ingeniería.',
    stack: ['Laravel 13', 'React', 'Inertia', 'Tailwind 4'],
    estado: { texto: 'En desarrollo', tono: 'aviso' },
    enlace: 'https://jningenieriascrl.com',
    icono: 'factura',
  },
  {
    id: 'aula-virtual',
    nombre: 'Aula Virtual',
    origen: 'Posgrado UNU, 2024–2025',
    descripcion: 'Aulas virtuales por curso para estudiantes y docentes de la Escuela de Posgrado de la UNU.',
    stack: ['Laravel 11', 'Livewire 3', 'PHP 8.3'],
    enlace: 'https://github.com/YoshioOnuki/aula-virtual',
    icono: 'libro',
  },
  {
    id: 'siepg',
    nombre: 'SIEPG',
    origen: 'Posgrado UNU, 2023–2026',
    descripcion: 'Inscripción, evaluación, área contable y récord académico de la Escuela de Posgrado.',
    stack: ['Laravel 10', 'Livewire 2', 'PHP 8.1'],
    enlace: 'https://github.com/soujamt/siepg',
    icono: 'birrete',
  },
  {
    id: 'sioga',
    nombre: 'SIOGA',
    origen: 'Posgrado UNU, 2023–2024',
    descripcion: 'Trámite del grado académico de posgrado, desde el proyecto de tesis hasta la obtención del grado.',
    stack: ['Laravel 10', 'Livewire 3', 'PHP 8.1'],
    enlace: 'https://github.com/YoshioOnuki/sioga',
    icono: 'medalla',
  },
  {
    id: 'turismoapp',
    nombre: 'TurismoApp',
    origen: 'Caso académico, 2026',
    descripcion: 'Rutas turísticas a pie desde estaciones de tren, con clima, horarios y precios del viaje.',
    stack: ['Laravel 13', 'Livewire 4', 'Flux', 'Tailwind 4'],
    enlace: 'https://github.com/YoshioOnuki/turismoapp',
    icono: 'mapa',
  },
];

export const CONTACTO = [
  { id: 'linkedin', etiqueta: 'LinkedIn', valor: 'in/yoshio-onuki-navas', enlace: 'https://www.linkedin.com/in/yoshio-onuki-navas/' },
  { id: 'correo', etiqueta: 'Correo', valor: 'onukinavas@gmail.com', enlace: 'mailto:onukinavas@gmail.com' },
  { id: 'portafolio', etiqueta: 'Portafolio', valor: 'yoshioonuki.github.io', enlace: 'https://yoshioonuki.github.io/' },
];

// A dónde lleva el enlace, sin el protocolo: es lo que se lee en la tarjeta.
export const destino = (url) => url.replace(/^https?:\/\//, '').replace(/^mailto:/, '').replace(/\/$/, '');
