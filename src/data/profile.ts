import type { Localized } from './projects';

export interface SkillItem {
  name: string;
  evidence: 'code' | 'cv';
}

export interface SkillGroup {
  id: 'development' | 'databases' | 'infrastructure' | 'tools';
  title: Localized;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'development',
    title: { es: 'Desarrollo', en: 'Development' },
    items: [
      { name: 'Java 25', evidence: 'code' },
      { name: 'Spring Boot 4', evidence: 'code' },
      { name: 'Spring MVC', evidence: 'code' },
      { name: 'Spring Data JPA', evidence: 'code' },
      { name: 'Thymeleaf', evidence: 'code' },
      { name: 'JavaScript (vanilla)', evidence: 'code' },
      { name: 'HTML & CSS', evidence: 'code' },
      { name: 'REST / JSON', evidence: 'code' },
      { name: 'Python', evidence: 'cv' },
      { name: 'C++', evidence: 'cv' },
      { name: 'Angular · React', evidence: 'cv' },
      { name: 'FastAPI · JUnit', evidence: 'cv' },
    ],
  },
  {
    id: 'databases',
    title: { es: 'Bases de datos', en: 'Databases' },
    items: [
      { name: 'MySQL', evidence: 'code' },
      { name: 'Hibernate', evidence: 'code' },
      { name: 'JPA / Entidades y relaciones', evidence: 'code' },
      { name: 'Consultas derivadas y nativas', evidence: 'code' },
      { name: 'SQL · Diseño de bases de datos', evidence: 'cv' },
    ],
  },
  {
    id: 'infrastructure',
    title: { es: 'Infraestructura, nube y redes', en: 'Infrastructure, cloud & networking' },
    items: [
      { name: 'Amazon Web Services (AWS)', evidence: 'cv' },
      { name: 'Microsoft Azure', evidence: 'cv' },
      { name: 'Cisco CCNA: Introduction to Networks', evidence: 'cv' },
      { name: 'Cisco CCNA: Switching, Routing & Wireless', evidence: 'cv' },
      { name: 'Model Context Protocol (MCP)', evidence: 'cv' },
    ],
  },
  {
    id: 'tools',
    title: { es: 'Herramientas y proceso', en: 'Tools & workflow' },
    items: [
      { name: 'Git & GitHub', evidence: 'code' },
      { name: 'Maven', evidence: 'code' },
      { name: 'GitHub Actions', evidence: 'code' },
      { name: 'Scrum · Jira', evidence: 'cv' },
      { name: 'Claude / AI Agents (formación)', evidence: 'cv' },
    ],
  },
];

export const experience: { role: Localized; org: string; period: string; tasks: Localized[] }[] = [
  {
    role: { es: 'Ayudante Administrativo', en: 'Administrative Assistant' },
    org: 'Universidad Nacional de Costa Rica',
    period: '2022 – 2025',
    tasks: [
      { es: 'Atención al cliente y al público', en: 'Customer service and public attention' },
      { es: 'Gestión y organización de documentos', en: 'Document management and organization' },
      { es: 'Coordinación de horarios y apoyo administrativo', en: 'Schedule coordination and administrative support' },
      { es: 'Gestión de bases de datos e información', en: 'Database handling and information management' },
    ],
  },
];

export const education: { degree: Localized; org: string; period: string; status?: 'ongoing' }[] = [
  {
    degree: { es: 'Bachillerato en Ingeniería de Sistemas de Información', en: 'Bachelor in Systems Information Engineering' },
    org: 'Universidad Nacional de Costa Rica',
    period: '2026 – 2027',
    status: 'ongoing',
  },
  {
    degree: { es: 'Diplomado en Programación de Aplicaciones Informáticas', en: 'Diploma in Application Programming' },
    org: 'Universidad Nacional de Costa Rica',
    period: '2024 – 2026',
  },
  {
    degree: { es: 'Diplomado en Educación Comercial (énfasis Docente)', en: 'Diploma in Commercial Education (Teaching Emphasis)' },
    org: 'Universidad Nacional de Costa Rica',
    period: '2022 – 2024',
  },
  {
    degree: { es: 'Diploma de escuela secundaria', en: 'High School Diploma' },
    org: 'Liceo Académico de Cariari',
    period: '2021',
  },
];

export const certifications: { group: Localized; items: string[] }[] = [
  {
    group: { es: 'Anthropic · IA y Claude (2026)', en: 'Anthropic · AI & Claude (2026)' },
    items: [
      'Claude Code in Action',
      'Claude Code 101',
      'Claude on Google Cloud',
      'Claude with Amazon Bedrock',
      'AI Capabilities and Limitations',
      'Introduction to Agent Skills',
      'Introduction to Subagents',
      'Model Context Protocol: Advanced Topics',
    ],
  },
  {
    group: { es: 'Cisco Networking Academy · Redes (2026)', en: 'Cisco Networking Academy · Networking (2026)' },
    items: [
      'CCNA: Introduction to Networks',
      'CCNA: Switching, Routing, and Wireless Essentials',
    ],
  },
  {
    group: { es: 'AI Development (2025)', en: 'AI Development (2025)' },
    items: ['Artificial Intelligence Development Certificate · Big School, Spain'],
  },
];

export const languages: Localized[] = [
  { es: 'Español · Nativo', en: 'Spanish · Native' },
  { es: 'Inglés · Intermedio', en: 'English · Intermediate' },
];
