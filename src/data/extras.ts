import type { Localized } from './projects';

export interface SoftSkill {
  code: string;
  label: Localized;
}

export const softSkills: SoftSkill[] = [
  { code: 'CO', label: { es: 'Comunicación oral y escrita', en: 'Oral & written communication' } },
  { code: 'LI', label: { es: 'Liderazgo', en: 'Leadership' } },
  { code: 'GT', label: { es: 'Gestión y seguimiento de tareas', en: 'Task management & ownership' } },
  { code: 'EQ', label: { es: 'Trabajo en equipo', en: 'Teamwork' } },
  { code: 'RP', label: { es: 'Resolución de problemas', en: 'Problem solving' } },
  { code: 'OR', label: { es: 'Organización', en: 'Organization' } },
  { code: 'RE', label: { es: 'Responsabilidad', en: 'Responsibility' } },
  { code: 'PU', label: { es: 'Puntualidad', en: 'Punctuality' } },
  { code: 'AC', label: { es: 'Atención al cliente', en: 'Customer service' } },
  { code: 'EA', label: { es: 'Escucha activa', en: 'Active listening' } },
  { code: 'AR', label: { es: 'Aprendizaje rápido', en: 'Fast learning' } },
  { code: 'AD', label: { es: 'Adaptabilidad', en: 'Adaptability' } },
  { code: 'TI', label: { es: 'Gestión del tiempo', en: 'Time management' } },
  { code: 'IN', label: { es: 'Iniciativa', en: 'Initiative' } },
  { code: 'PA', label: { es: 'Pensamiento analítico', en: 'Analytical thinking' } },
  { code: 'ET', label: { es: 'Ética y profesionalismo', en: 'Ethics & professionalism' } },
  { code: 'EX', label: { es: 'Explicación y enseñanza técnica', en: 'Technical explanation & teaching' } },
  { code: 'CR', label: { es: 'Pensamiento crítico', en: 'Critical thinking' } },
];

export interface GithubProject {
  name: string;
  repo: string;
  role: 'author' | 'collaborator' | 'team';
  commits: number | null;
  stack: string[];
  desc: Localized;
  mirror?: boolean;
  caseSlug?: string;
}

export const githubProjects: GithubProject[] = [
  {
    name: 'GreenHarmony · CompletedProjects',
    repo: 'https://github.com/Taysong252/CompletedProjects',
    role: 'author',
    commits: 6,
    stack: ['Java 25', 'Spring Boot 4', 'Thymeleaf', 'MySQL'],
    desc: {
      es: 'Sistema web de gestión de vivero con 13 módulos, dos portales por rol y lógica de agenda y ventas. Caso de estudio principal del portafolio.',
      en: 'Nursery management web system with 13 modules, two role-based portals and scheduling and sales logic. Main case study of this portfolio.',
    },
    caseSlug: 'greenharmony',
  },
  {
    name: 'La Pérgola · Desarrollo',
    repo: 'https://github.com/26-UNA-Ing-CafeLaPergola/restaurante-desarrollo',
    role: 'collaborator',
    commits: 8,
    stack: ['PHP', 'Laravel 10', 'Blade', 'Jenkins CI/CD'],
    desc: {
      es: 'Aplicación web de administración de usuarios y accesos para un café-restaurante, con flujo completo de integración y entrega continua.',
      en: 'Web application for user and access administration in a cafe-restaurant, including a full CI/CD pipeline.',
    },
  },
  {
    name: 'La Pérgola · Documentación',
    repo: 'https://github.com/26-UNA-Ing-CafeLaPergola/restaurante-documentacion',
    role: 'collaborator',
    commits: 18,
    stack: ['UML', 'Casos de uso', 'Diagramas', 'Documentación'],
    desc: {
      es: 'Documentación de análisis y diseño del sistema: casos de uso, diagramas y bitácoras del proyecto colaborativo universitario.',
      en: 'Analysis and design documentation: use cases, diagrams and project logs for the collaborative university system.',
    },
  },
  {
    name: 'La Pérgola · Pruebas',
    repo: 'https://github.com/26-UNA-Ing-CafeLaPergola/restaurante-pruebas',
    role: 'team',
    commits: null,
    stack: ['PHPUnit 10', 'Selenium', 'PowerShell'],
    desc: {
      es: 'Suite funcional de pruebas GUI de usuarios y autenticación del equipo de La Pérgola, ejecutada con PHPUnit y Selenium WebDriver.',
      en: 'Functional GUI test suite for users and authentication from the La Pergola team, built with PHPUnit and Selenium WebDriver.',
    },
  },
  {
    name: 'Netflix · Proyecto de Bases de Datos',
    repo: 'https://github.com/KeyGC/Proyecto-BasesDatos-Original',
    role: 'collaborator',
    commits: 4,
    stack: ['Java', 'Spring Boot', 'MySQL', 'Maven'],
    desc: {
      es: 'Proyecto programado de bases de datos de la UNA: administración de actores, categorías, contenidos y dispositivos.',
      en: 'UNA database programming project: administration of actors, categories, content and devices.',
    },
  },
  {
    name: 'Portal de Turismo Rural CR',
    repo: 'https://github.com/Taysong252/Portal-Turismo-Rural-CR',
    role: 'collaborator',
    commits: 2,
    stack: ['Laravel 12', 'PHP', 'MySQL 8', 'Docker'],
    desc: {
      es: 'Portal público de destinos turísticos rurales de Costa Rica con panel administrativo. Copia pública del repositorio privado Abigail140605/ProyectoFinalWeb (EIF428O, UNA).',
      en: 'Public portal of rural tourism destinations in Costa Rica with an admin panel. Public mirror of the private repo Abigail140605/ProyectoFinalWeb (EIF428O, UNA).',
    },
    mirror: true,
  },
  {
    name: 'Proyecto MVC Java · EIF204',
    repo: 'https://github.com/Taysong252/Proyecto-MVC-Java-EIF204',
    role: 'author',
    commits: null,
    stack: ['Java', 'MVC', 'Eclipse'],
    desc: {
      es: 'Proyecto académico MVC en Java con controlador, modelo y vistas para gestión de escuela, cursos, estudiantes y profesores.',
      en: 'Academic Java MVC project with controller, model and views for managing schools, courses, students and teachers.',
    },
    mirror: true,
  },
  {
    name: 'Proyecto MVC TKJ2 · EIF204',
    repo: 'https://github.com/Taysong252/Proyecto-MVC-TKJ2-EIF204',
    role: 'author',
    commits: null,
    stack: ['Java', 'MVC', 'Eclipse'],
    desc: {
      es: 'Variante del proyecto MVC de EIF204 desarrollada en el grupo TKJ2, con la misma arquitectura de capas.',
      en: 'Variant of the EIF204 MVC project developed by group TKJ2 using the same layered architecture.',
    },
    mirror: true,
  },
];

export interface ApplicationGroup {
  id: string;
  title: Localized;
  icons: string;
  items: string[];
}

export const applicationGroups: ApplicationGroup[] = [
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Languages' },
    icons: 'python,cpp,java,js',
    items: ['Python', 'C++', 'Java 25', 'JavaScript', 'PHP', 'SQL'],
  },
  {
    id: 'web',
    title: { es: 'Aplicaciones web', en: 'Web applications' },
    icons: 'html,css,angular,react',
    items: ['HTML5', 'CSS3', 'Thymeleaf', 'Blade', 'Angular', 'React'],
  },
  {
    id: 'backend',
    title: { es: 'Backend, APIs y bases de datos', en: 'Backend, APIs & databases' },
    icons: 'mysql,postgresql,fastapi,nodejs',
    items: ['Spring Boot 4', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'FastAPI', 'Node.js', 'REST / JSON', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    title: { es: 'Herramientas y flujo de trabajo', en: 'Tools & workflow' },
    icons: 'git,github,vscode,docker',
    items: ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Eclipse', 'Docker', 'Maven', 'JUnit', 'PHPUnit', 'Selenium', 'Jenkins', 'Jira / Scrum'],
  },
  {
    id: 'cloud',
    title: { es: 'Nube, redes e inteligencia artificial', en: 'Cloud, networking & AI' },
    icons: 'aws,azure',
    items: ['AWS', 'Microsoft Azure', 'Cisco CCNA', 'Claude / Anthropic', 'AI Agents', 'Model Context Protocol'],
  },
];
