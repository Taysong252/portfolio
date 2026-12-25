import type { Lang } from './site';

export interface Localized {
  es: string;
  en: string;
}

export interface CodeRef {
  label: Localized;
  path: string;
}

export interface Screenshot {
  file: string;
  alt: Localized;
  caption: Localized;
}

export interface CaseStudy {
  slug: string;
  kind: 'flagship' | 'module';
  order: number;
  title: Localized;
  subtitle: Localized;
  summary: Localized;
  origin: Localized;
  repo: string;
  tags: string[];
  facts: Localized[];
  problem: Localized;
  solution: Localized;
  architecture: { layer: Localized; detail: Localized }[];
  contribution: Localized;
  decisions: Localized[];
  codeRefs: CodeRef[];
  screenshots: Screenshot[];
}

const REPO = 'https://github.com/Taysong252/CompletedProjects';
const CODE = `${REPO}/blob/main/cr.ac.una.vivero1/src/main`;

export const caseStudies: CaseStudy[] = [
  {
    slug: 'greenharmony',
    kind: 'flagship',
    order: 1,
    title: { es: 'GreenHarmony · Sistema de Gestión de Vivero', en: 'GreenHarmony · Nursery Management System' },
    subtitle: {
      es: 'Aplicación web MVC con 13 módulos operativos y dos portales diferenciados por rol',
      en: 'MVC web application with 13 operational modules and two role-based portals',
    },
    summary: {
      es: 'Sistema centralizado para administrar inventario, visitas, compras, ventas, entregas, promociones y recursos de un vivero, con autenticación por sesión y dos experiencias: administración y cliente.',
      en: 'Centralized system to manage inventory, visits, purchases, sales, deliveries, promotions and nursery resources, with session authentication and two distinct portals: admin and customer.',
    },
    origin: {
      es: 'Proyecto académico · Universidad Nacional de Costa Rica (Diplomado en Programación de Aplicaciones Informáticas)',
      en: 'Academic project · Universidad Nacional de Costa Rica (Application Programming Diploma)',
    },
    repo: `${REPO}/tree/main/cr.ac.una.vivero1`,
    tags: ['Java 25', 'Spring Boot 4.0.3', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'Thymeleaf', 'MySQL', 'Maven', 'JavaScript', 'CSS'],
    facts: [
      { es: '56 archivos Java organizados en 4 capas', en: '56 Java files organized in 4 layers' },
      { es: '15 controladores MVC y 13 entidades JPA', en: '15 MVC controllers and 13 JPA entities' },
      { es: '32 plantillas Thymeleaf + 720 líneas de CSS', en: '32 Thymeleaf templates + 720 lines of CSS' },
      { es: '580 líneas de JavaScript vanilla', en: '580 lines of vanilla JavaScript' },
    ],
    problem: {
      es: 'La operación de un vivero involucra catálogo de plantas, cultivos, insumos, empaques, visitas, ventas, entregas y quejas. Llevar ese control en hojas sueltas o conversaciones dispersas dificulta consultar el estado de una solicitud, evitar traslapes de horarios y conocer el inventario disponible en un mismo lugar.',
      en: 'Running a nursery involves plant catalogs, crops, supplies, packaging, visits, sales, deliveries and customer feedback. Tracking these in scattered sheets or messages makes it hard to check request status, prevent scheduling overlaps and see current inventory in one place.',
    },
    solution: {
      es: 'Diseñé e implementé una aplicación web con dos portales: el administrador gestiona los 13 módulos con altas, ediciones, eliminaciones, búsquedas y filtros; el cliente puede registrarse, explorar el catálogo, consultar promociones, enviar quejas y solicitar visitas con estado Pendiente/Confirmada/Cancelada. La lógica de agenda valida disponibilidad por administrador y evita duplicar visitas del mismo cliente en un día.',
      en: 'I designed and built a web application with two portals: administrators manage all 13 modules with create, edit, delete, search and filter workflows; customers can register, browse the catalog, view promotions, submit feedback and request visits with Pending/Confirmed/Cancelled status. Scheduling logic checks administrator availability and prevents duplicate visits for the same client on one day.',
    },
    architecture: [
      {
        layer: { es: 'Presentación', en: 'Presentation' },
        detail: {
          es: 'Plantillas Thymeleaf con fragmentos reutilizables de barra lateral para admin y cliente; CSS propio y JavaScript vanilla para búsqueda en vivo, filtros, paginación y recálculo de totales.',
          en: 'Thymeleaf templates with reusable sidebar fragments for admin and customer portals; custom CSS and vanilla JS for live search, filters, pagination and total recalculation.',
        },
      },
      {
        layer: { es: 'Controladores', en: 'Controllers' },
        detail: {
          es: '15 controladores Spring MVC (@Controller): validan la sesión HttpSession, el rol del usuario y los campos obligatorios antes de invocar los servicios; exponen endpoints JSON para búsquedas asíncronas.',
          en: '15 Spring MVC controllers (@Controller): enforce HttpSession and role checks plus required-field validation before calling services; expose JSON endpoints for asynchronous filters.',
        },
      },
      {
        layer: { es: 'Servicios y dominio', en: 'Services & domain' },
        detail: {
          es: '14 servicios con interfaz genérica CRUD<T>, lógica de negocio (disponibilidad de visitas, validación de usuario, promociones) y 13 entidades JPA con relaciones @ManyToOne.',
          en: '14 services implementing a generic CRUD<T> interface, business rules (visit availability, user validation, promotions) and 13 JPA entities with @ManyToOne relationships.',
        },
      },
      {
        layer: { es: 'Persistencia', en: 'Persistence' },
        detail: {
          es: '13 repositorios Spring Data JPA con consultas derivadas, consultas @Query y native queries para listar usuarios activos por tipo; MySQL con Hibernate ddl-auto=update.',
          en: '13 Spring Data JPA repositories with derived queries, @Query methods and native queries for active users by type; MySQL with Hibernate ddl-auto=update.',
        },
      },
    ],
    contribution: {
      es: 'Implementación completa del sistema en el repositorio público: diseño de entidades y relaciones, controladores, validaciones de negocio, plantillas, hoja de estilos y scripts de interacción. El historial de commits del repositorio corresponde a mi cuenta.',
      en: 'Full implementation in the public repository: entity and relationship design, controllers, business validation, templates, stylesheet and interaction scripts. The repository commit history belongs to my account.',
    },
    decisions: [
      {
        es: 'Control de sesión y roles con HttpSession y una interfaz CRUD<T> genérica para reducir repetición entre los 13 módulos.',
        en: 'Session and role handling via HttpSession, plus a generic CRUD<T> interface to reduce repetition across the 13 modules.',
      },
      {
        es: 'Validación de traslapes de horario en VisitaService: compara intervalos LocalTime y descarta visitas Cancelada antes de bloquear un espacio.',
        en: 'Time-overlap validation in VisitaService: compares LocalTime intervals and ignores Cancelled visits before blocking a slot.',
      },
      {
        es: 'Búsqueda y filtrado con endpoints @ResponseBody + fetch, manteniendo paginación en cliente para no recargar la página.',
        en: 'Search and filtering through @ResponseBody endpoints + fetch, with client-side pagination to avoid full page reloads.',
      },
      {
        es: 'Mejora identificada para producción: externalizar credenciales de base de datos, almacenar contraseñas con hash y migrar la seguridad a Spring Security.',
        en: 'Identified production improvement: externalize database credentials, hash passwords and move authentication to Spring Security.',
      },
    ],
    codeRefs: [
      { label: { es: 'LoginController · sesión y roles', en: 'LoginController · session & roles' }, path: `${CODE}/java/cr/ac/una/vivero/controller/LoginController.java` },
      { label: { es: 'VisitaService · disponibilidad', en: 'VisitaService · availability' }, path: `${CODE}/java/cr/ac/una/vivero/services/VisitaService.java` },
      { label: { es: 'VisitaController · validaciones', en: 'VisitaController · validation' }, path: `${CODE}/java/cr/ac/una/vivero/controller/VisitaController.java` },
      { label: { es: 'UsuarioService · registro y login', en: 'UsuarioService · signup & login' }, path: `${CODE}/java/cr/ac/una/vivero/services/UsuarioService.java` },
      { label: { es: 'CRUD<T> · contrato genérico', en: 'CRUD<T> · generic contract' }, path: `${CODE}/java/cr/ac/una/vivero/services/CRUD.java` },
      { label: { es: 'funciones.js · filtros y ventas', en: 'funciones.js · filters & sales' }, path: `${CODE}/resources/static/js/funciones.js` },
    ],
    screenshots: [
      {
        file: 'greenharmony-dashboard.png',
        alt: {
          es: 'Panel de administración de GreenHarmony con las tarjetas de los 13 módulos',
          en: 'GreenHarmony admin dashboard showing the 13 module cards',
        },
        caption: {
          es: 'Panel de administrador · 13 módulos de gestión',
          en: 'Admin dashboard · 13 management modules',
        },
      },
      {
        file: 'greenharmony-visitas.png',
        alt: {
          es: 'Agenda de visitas de GreenHarmony con tabla, búsqueda, filtro por estado y paginación',
          en: 'GreenHarmony visit scheduler with table, search, status filter and pagination',
        },
        caption: {
          es: 'Agenda de visitas · búsqueda, estados y paginación',
          en: 'Visit scheduler · search, statuses and pagination',
        },
      },
      {
        file: 'greenharmony-login.png',
        alt: {
          es: 'Pantalla de inicio de sesión de GreenHarmony con el logotipo del proyecto',
          en: 'GreenHarmony login screen with the project logo',
        },
        caption: {
          es: 'Acceso y registro de usuarios',
          en: 'User sign-in and registration',
        },
      },
    ],
  },
  {
    slug: 'agenda-de-visitas',
    kind: 'module',
    order: 2,
    title: { es: 'Agenda de visitas con validación de disponibilidad', en: 'Visit scheduler with availability validation' },
    subtitle: {
      es: 'Reglas de negocio para evitar traslapes y consultas asíncronas por rol',
      en: 'Business rules to prevent overlaps and role-aware async queries',
    },
    summary: {
      es: 'Módulo de GreenHarmony que gestiona solicitudes de visita: el cliente solicita sin fijar horario y el administrador lo confirma validando disponibilidad.',
      en: 'GreenHarmony module handling visit requests: customers submit a request without setting a time slot and administrators confirm it against availability rules.',
    },
    origin: {
      es: 'Módulo de GreenHarmony · proyecto académico (UNA)',
      en: 'GreenHarmony module · academic project (UNA)',
    },
    repo: `${REPO}/tree/main/cr.ac.una.vivero1`,
    tags: ['Java 25', 'Spring MVC', 'JPA', 'LocalTime', 'Fetch API', 'Thymeleaf'],
    facts: [
      { es: 'Validación de traslapes con LocalTime', en: 'LocalTime overlap validation' },
      { es: '3 estados: Pendiente, Confirmada, Cancelada', en: '3 states: Pending, Confirmed, Cancelled' },
      { es: '3 endpoints JSON de consulta', en: '3 JSON query endpoints' },
    ],
    problem: {
      es: 'Agendar visitas sin validar horarios produce conflictos: dos clientes en el mismo espacio con un administrador, o solicitudes repetidas del mismo cliente para una misma fecha.',
      en: 'Scheduling visits without checking availability causes conflicts: two bookings overlapping for one administrator, or repeated requests by the same customer on the same date.',
    },
    solution: {
      es: 'El cliente envía fecha, motivo y cantidad de personas; el servidor fuerza estado Pendiente y sin horario. Al confirmar, validarDisponibilidad recorre las visitas del administrador para esa fecha, ignora las Cancelada y detecta traslapes de intervalos, además de impedir dos visitas activas del mismo cliente en un día.',
      en: 'Customers submit date, reason and party size; the server forces Pending status with no time slot. On confirmation, validarDisponibilidad reviews the administrator visits for that date, skips Cancelled records and detects interval overlaps, while also blocking a second active visit for the same customer on the same day.',
    },
    architecture: [
      {
        layer: { es: 'Vista', en: 'View' },
        detail: {
          es: 'formVisitas.html y list.html muestran errores por campo y una tabla que se actualiza con fetch sin recargar.',
          en: 'formVisitas.html and list.html display per-field errors and a table updated via fetch without reload.',
        },
      },
      {
        layer: { es: 'Control', en: 'Controller' },
        detail: {
          es: 'VisitaController comprueba sesión, separa permisos de cliente/administrador y devuelve ResponseEntity<List<Visita>> en /buscar, /filtrarEstado y /misVisitas.',
          en: 'VisitaController checks the session, separates client/admin permissions and returns ResponseEntity<List<Visita>> on /buscar, /filtrarEstado and /misVisitas.',
        },
      },
      {
        layer: { es: 'Regla de negocio', en: 'Business rule' },
        detail: {
          es: 'VisitaService.validarDisponibilidad usa consultas derivadas por administrador+fecha y cliente+fecha, con comparación de LocalTime.',
          en: 'VisitaService.validarDisponibilidad uses derived queries by admin+date and client+date with LocalTime interval comparison.',
        },
      },
      {
        layer: { es: 'Datos', en: 'Data' },
        detail: {
          es: 'Entidad Visita con relaciones @ManyToOne a Usuario (cliente y administrador) y repositorio con 7 métodos derivados.',
          en: 'Visita entity with @ManyToOne relations to Usuario (client and admin) and a repository with 8 derived methods.',
        },
      },
    ],
    contribution: {
      es: 'Diseño de las reglas de validación, control de permisos por rol y la interacción asíncrona de búsqueda y filtrado.',
      en: 'Design of validation rules, role-based access control and the asynchronous search and filtering interaction.',
    },
    decisions: [
      {
        es: 'Ignorar visitas Cancelada al calcular disponibilidad para no bloquear horarios liberados.',
        en: 'Ignore Cancelled visits when computing availability so freed slots remain bookable.',
      },
      {
        es: 'Forzar el rol de cliente en el servidor (clienteId = usuarioActivo.getId()) en lugar de confiar en el formulario.',
        en: 'Force the client identity on the server (clienteId = usuarioActivo.getId()) instead of trusting the form.',
      },
    ],
    codeRefs: [
      { label: { es: 'VisitaService.java', en: 'VisitaService.java' }, path: `${CODE}/java/cr/ac/una/vivero/services/VisitaService.java` },
      { label: { es: 'VisitaController.java', en: 'VisitaController.java' }, path: `${CODE}/java/cr/ac/una/vivero/controller/VisitaController.java` },
      { label: { es: 'VisitaRepository.java', en: 'VisitaRepository.java' }, path: `${CODE}/java/cr/ac/una/vivero/repository/VisitaRepository.java` },
      { label: { es: 'initVisitas() en funciones.js', en: 'initVisitas() in funciones.js' }, path: `${CODE}/resources/static/js/funciones.js` },
    ],
    screenshots: [
      {
        file: 'greenharmony-visitas.png',
        alt: {
          es: 'Vista de la agenda de visitas del proyecto',
          en: 'Visit scheduler screen from the project',
        },
        caption: {
          es: 'Agenda de visitas · interfaz del módulo',
          en: 'Visit scheduler · module interface',
        },
      },
    ],
  },
  {
    slug: 'ventas-y-promociones',
    kind: 'module',
    order: 3,
    title: { es: 'Ventas, promociones e IVA', en: 'Sales, promotions & VAT' },
    subtitle: {
      es: 'Cálculo de descuentos por código con validación de monto mínimo e impuesto de Costa Rica',
      en: 'Promo-code discounts with minimum-amount validation and Costa Rican VAT',
    },
    summary: {
      es: 'Flujo de registro de ventas que consulta códigos promocionales activos por API y recalcula subtotal, IVA (13%) y descuento en el cliente.',
      en: 'Sales workflow that validates active promo codes through an API endpoint and recalculates subtotal, VAT (13%) and discount client-side.',
    },
    origin: {
      es: 'Módulo de GreenHarmony · proyecto académico (UNA)',
      en: 'GreenHarmony module · academic project (UNA)',
    },
    repo: `${REPO}/tree/main/cr.ac.una.vivero1`,
    tags: ['Java 25', 'Spring MVC', 'Fetch API', 'JavaScript', 'Thymeleaf'],
    facts: [
      { es: 'Endpoint /promociones/verificar', en: '/promociones/verificar endpoint' },
      { es: 'IVA 13% y descuento sobre monto bruto', en: '13% VAT and discount on gross amount' },
      { es: 'Filtros por estado y método de pago', en: 'Filters by status and payment method' },
    ],
    problem: {
      es: 'Aplicar una promoción manualmente es propenso a errores: hay que comprobar que el código esté activo, que el subtotal alcance el mínimo exigido y calcular el impuesto y el descuento sobre la base correcta.',
      en: 'Applying promotions manually is error-prone: the code must be active, the subtotal must meet the minimum threshold, and tax and discount must be computed on the right base.',
    },
    solution: {
      es: 'El formulario consulta /promociones/verificar?codigo=&subtotal= y recibe porcentaje, monto mínimo y nombre. funciones.js recalcula subtotal, IVA de 13%, descuento sobre el bruto y total, y retira la promoción si el subtotal deja de cumplir el mínimo. El listado permite filtrar ventas por texto, estado y método de pago.',
      en: 'The form calls /promociones/verificar?codigo=&subtotal= and receives percentage, minimum amount and name. funciones.js recalculates subtotal, 13% VAT, discount on the gross amount and total, removing the promotion if the subtotal falls below the minimum. The sales list supports filtering by text, status and payment method.',
    },
    architecture: [
      {
        layer: { es: 'Cliente', en: 'Client' },
        detail: {
          es: 'verificarPromocion() y recalcularVenta() en funciones.js gestionan el estado de la promoción y los importes con formato ₡.',
          en: 'verificarPromocion() and recalcularVenta() in funciones.js manage promo state and currency-formatted amounts.',
        },
      },
      {
        layer: { es: 'API', en: 'API' },
        detail: {
          es: 'PromocionController expone /verificar como @ResponseBody con Map de respuesta; VentaController ofrece /buscar, /filtrarEstado y /filtrarMetodo.',
          en: 'PromocionController exposes /verificar as a @ResponseBody Map; VentaController provides /buscar, /filtrarEstado and /filtrarMetodo.',
        },
      },
      {
        layer: { es: 'Servicios y datos', en: 'Services & data' },
        detail: {
          es: 'PromocionService.getByCodigoActiva verifica código, vigencia y monto mínimo; VentaService agrega totales por estado.',
          en: 'PromocionService.validarCodigo checks code, validity and minimum amount; VentaService aggregates totals by status.',
        },
      },
    ],
    contribution: {
      es: 'Implementación de la validación de promociones, el cálculo interactivo de totales y los filtros del historial de ventas.',
      en: 'Implementation of promotion validation, interactive total calculation and sales history filters.',
    },
    decisions: [
      {
        es: 'Validar la promoción también en el servidor, no solo en el navegador, comprobando código activo y monto mínimo.',
        en: 'Validate the promotion on the server as well as in the browser, checking active code and minimum amount.',
      },
      {
        es: 'Desactivar automáticamente el descuento si el usuario modifica el subtotal por debajo del mínimo.',
        en: 'Automatically drop the discount if the user changes the subtotal below the minimum threshold.',
      },
    ],
    codeRefs: [
      { label: { es: 'PromocionController.java', en: 'PromocionController.java' }, path: `${CODE}/java/cr/ac/una/vivero/controller/PromocionController.java` },
      { label: { es: 'VentaController.java', en: 'VentaController.java' }, path: `${CODE}/java/cr/ac/una/vivero/controller/VentaController.java` },
      { label: { es: 'recalcularVenta() en funciones.js', en: 'recalcularVenta() in funciones.js' }, path: `${CODE}/resources/static/js/funciones.js` },
    ],
    screenshots: [
      {
        file: 'greenharmony-dashboard.png',
        alt: {
          es: 'Panel de administración desde el que se accede a ventas y promociones',
          en: 'Admin dashboard providing access to sales and promotions',
        },
        caption: {
          es: 'Acceso a los módulos de ventas y promociones',
          en: 'Access to sales and promotions modules',
        },
      },
    ],
  },
];

export function getCaseStudies(): CaseStudy[] {
  return [...caseStudies].sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}

export function t(value: Localized, lang: Lang): string {
  return value[lang];
}
