// Proyectos del perfil, en el orden en que se muestran (de a dos por fila).
// Las versiones vienen del composer.json de cada uno.

export const PROYECTOS = [
  {
    id: 'siga',
    nombre: 'SIGA UNIA NBB',
    origen: 'UNIA, 2026',
    descripcion: 'Gestión académica de la universidad: matrícula, notas, horarios, sílabos y evaluación docente. Despliegue automático con Docker y Dokploy.',
    stack: ['Laravel 7', 'Vue 2', 'MariaDB', 'Redis', 'Docker'],
    estado: { texto: 'En producción', tono: 'exito' },
    enlace: 'https://siga.unia.edu.pe',
    icono: 'universidad',
  },
  {
    id: 'sara',
    nombre: 'SARA',
    origen: 'UNIA, 2025–2026, en equipo',
    descripcion: 'ERP universitario: admisión, CEPRE, gestión académica, caja, comedor y recursos humanos, cada uno con su base de datos. Despliegue automático.',
    stack: ['Laravel 12', 'Livewire 3', 'PHP 8.2', 'MariaDB'],
    estado: { texto: 'En producción', tono: 'exito' },
    enlace: 'https://sara.unia.edu.pe',
    icono: 'datos',
  },
  {
    id: 'jningenieria',
    nombre: 'JNIngeniería',
    origen: 'Empresa de ingeniería, 2026, en equipo',
    descripcion: 'Facturación electrónica con SUNAT, proyectos de obra, logística y almacén para una empresa de ingeniería, con portal para sus clientes.',
    stack: ['Laravel 13', 'React', 'Inertia', 'Tailwind 4'],
    estado: { texto: 'En desarrollo', tono: 'aviso' },
    enlace: 'https://jningenieriascrl.com',
    icono: 'factura',
  },
  {
    id: 'aula-virtual',
    nombre: 'Aula Virtual',
    origen: 'Posgrado UNU, 2024–2025',
    descripcion: 'Aulas virtuales por curso para la Escuela de Posgrado de la UNU: sílabo, recursos, foros, asistencia, trabajos y enlaces de clase.',
    stack: ['Laravel 11', 'Livewire 3', 'PHP 8.3'],
    enlace: 'https://github.com/YoshioOnuki/aula-virtual',
    icono: 'libro',
  },
  {
    id: 'siepg',
    nombre: 'SIEPG',
    origen: 'Posgrado UNU, 2023–2024, en equipo',
    descripcion: 'Admisión, matrícula, pagos y notas de la Escuela de Posgrado de la UNU, con módulos para estudiantes, docentes, coordinadores y contabilidad.',
    stack: ['Laravel 10', 'Livewire 2', 'PHP 8.1'],
    enlace: 'https://github.com/soujamt/siepg',
    icono: 'birrete',
  },
  {
    id: 'sioga',
    nombre: 'SIOGA',
    origen: 'Posgrado UNU, 2023–2024, en equipo',
    descripcion: 'Trámite del grado académico de posgrado: proyecto de tesis, revisiones, jurados y actas, hasta la obtención del grado.',
    stack: ['Laravel 10', 'Livewire 3', 'PHP 8.1'],
    enlace: 'https://github.com/YoshioOnuki/sioga',
    icono: 'medalla',
  },
  {
    id: 'turismoapp',
    nombre: 'TurismoApp',
    origen: 'Caso académico, 2026, en equipo',
    descripcion: 'Asesoría turística a pie desde estaciones de tren: zonas y rutas en un mapa, clima, horarios y precios del tren, e informe en PDF.',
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
