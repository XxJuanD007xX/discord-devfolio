export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  stars: number;
  live: string;
  github: string;
  image: string;
  features: string[];
  role: string;
  duration: string;
  team: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  year: string;
  type: 'degree' | 'certification';
}

export interface Track {
  title: string;
  artist: string;
  album: string;
  duration: number;
}

export const PROFILE_INFO = {
  displayName: 'Juan Diego',
  fullName: 'Juan Diego Sierra Moreno',
  badge: 'Admin :)',
  level: 42,
  totalXP: 7850,
  maxXP: 10000,
  statusText: 'Construyendo el futuro, una línea a la vez',
  bio: 'Desarrollador Full Stack con 4 años de experiencia. Evolucioné desde PHP y SQL hacia el ecosistema moderno con React, Next.js y Tailwind CSS, optimizando mi flujo de trabajo mediante Inteligencia Artificial y herramientas de vanguardia.',
  githubSince: 'March 2019',
  nitroSince: 'November 2022',
  /** Coloca tu archivo PDF en public/cv-juan-diego.pdf para activar la descarga directa */
  cvPath: '/cv-juan-diego.pdf',
  githubUrl: 'https://github.com',
};

export const PROFILE_SKILLS = [
  { name: 'Full Stack Dev', accent: 'cyan' as const },
  { name: 'React & Next.js', accent: 'blue' as const },
  { name: 'Tailwind CSS', accent: 'cyan' as const },
  { name: 'Node.js & PHP', accent: 'green' as const },
  { name: 'AI Workflows', accent: 'pink' as const },
  { name: 'TanStack & Vite', accent: 'yellow' as const },
  { name: 'Git & Clean Code', accent: 'purple' as const },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'Plataforma de comercio electrónico completa con carrito, pagos con Stripe y panel de administración.',
    longDescription:
      'Una solución completa de e-commerce construida desde cero, diseñada para escalar y manejar miles de productos y transacciones simultáneas. Incluye un panel de administración intuitivo para gestionar inventario, pedidos y clientes.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    stars: 48,
    live: 'https://proyecto.com',
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=300&fit=crop&auto=format&q=80',
    features: [
      'Carrito de compras persistente',
      'Pagos seguros con Stripe',
      'Panel de administración completo',
      'Sistema de inventario en tiempo real',
      'Notificaciones por email',
      'Análisis de ventas y reportes',
    ],
    role: 'Full Stack Developer',
    duration: '4 meses',
    team: 'Equipo de 3',
  },
  {
    id: 'task-management-app',
    title: 'Task Management App',
    description:
      'Aplicación de gestión de tareas con colaboración en tiempo real y notificaciones push.',
    longDescription:
      'Aplicación tipo Trello/Notion para equipos que necesitan colaborar en proyectos. Implementa sincronización en tiempo real usando WebSockets para que todos los miembros del equipo vean los cambios instantáneamente.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Socket.io'],
    stars: 32,
    live: 'https://proyecto.com',
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=300&fit=crop&auto=format&q=80',
    features: [
      'Tableros Kanban arrastrables',
      'Colaboración en tiempo real',
      'Notificaciones push',
      'Asignación de tareas a miembros',
      'Fechas límite y recordatorios',
      'Integración con Slack',
    ],
    role: 'Lead Developer',
    duration: '3 meses',
    team: 'Equipo de 2',
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description:
      'Dashboard de análisis con visualizaciones interactivas y reportes automatizados.',
    longDescription:
      'Panel de control para visualizar métricas de negocio en tiempo real. Utiliza D3.js para gráficos interactivos personalizados y Python para procesamiento de datos en el backend. Desplegado en AWS con arquitectura serverless.',
    tech: ['React', 'D3.js', 'Python', 'AWS'],
    stars: 25,
    live: 'https://proyecto.com',
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop&auto=format&q=80',
    features: [
      'Gráficos interactivos con D3.js',
      'Reportes PDF automatizados',
      'Filtros y rangos de fechas',
      'Exportación de datos CSV/Excel',
      'Alertas personalizables',
      'API REST documentada',
    ],
    role: 'Frontend Lead',
    duration: '5 meses',
    team: 'Equipo de 4',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Startup',
    period: '2022 - Presente',
    description:
      'Liderando el desarrollo de aplicaciones web escalables con React y Node.js. Implementación de arquitecturas serverless en AWS.',
  },
  {
    title: 'Full Stack Developer',
    company: 'Agencia Digital',
    period: '2020 - 2022',
    description:
      'Desarrollo de aplicaciones web para clientes internacionales. Trabajo con metodologías ágiles y equipos multidisciplinarios.',
  },
  {
    title: 'Frontend Developer',
    company: 'Software Company',
    period: '2019 - 2020',
    description:
      'Creación de interfaces de usuario modernas y responsivas. Implementación de sistemas de diseño y mejora de rendimiento.',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    title: 'Ingeniería en Sistemas Computacionales',
    institution: 'Universidad Tecnológica',
    year: '2015 - 2019',
    type: 'degree',
  },
  {
    title: 'AWS Solutions Architect',
    institution: 'Amazon Web Services',
    year: '2023',
    type: 'certification',
  },
  {
    title: 'Full Stack Web Development',
    institution: 'freeCodeCamp',
    year: '2019',
    type: 'certification',
  },
];

export const PLAYLIST_DATA: Track[] = [
  {
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 200,
  },
  {
    title: 'Yellow',
    artist: 'Coldplay',
    album: 'Parachutes',
    duration: 269,
  },
  {
    title: 'Locked Out of Heaven',
    artist: 'Bruno Mars',
    album: 'Unorthodox Jukebox',
    duration: 233,
  },
];
