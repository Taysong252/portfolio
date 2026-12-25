# Portafolio profesional · Tyson García Corrales

Sitio estático bilingüe (español / inglés) construido con **Astro 7 + TypeScript + Tailwind CSS 4**. Sin base de datos, sin servicios de pago y sin dependencia de una computadora local: se publica automáticamente en **GitHub Pages** desde `main` mediante GitHub Actions.

**URL pública:** https://taysong252.github.io/portfolio/

---

## Ejecutar en local

Requisitos: Node.js 22+ y npm 10+.

```bash
npm ci
npm run dev       # http://localhost:4321/portfolio/
npm run build     # astro check + build estático en ./dist
npm run preview   # previsualiza ./dist
```

> El `base` está configurado como `/portfolio` en `astro.config.mjs` para que los enlaces y recursos funcionen tanto en local como en GitHub Pages. Si cambiás el nombre del repositorio o publicás en un dominio raíz, actualizá `base` y `site`.

## Estructura

```
├── .github/workflows/deploy.yml   # Build + deploy automático a GitHub Pages
├── public/
│   ├── images/                    # Capturas reales de GreenHarmony
│   ├── og-image.png               # Imagen 1200x630 para compartir el enlace
│   ├── favicon.svg, robots.txt, sitemap.xml, .nojekyll
├── scripts/sync_assets.py         # Regenera capturas desde CompletedProjects
└── src/
    ├── components/                # Hero, topología, casos de estudio, skills, contacto...
    ├── data/
    │   ├── site.ts                # Identidad, contacto y textos de interfaz ES/EN
    │   ├── projects.ts            # Casos de estudio y módulos (contenido bilingüe)
    │   ├── profile.ts             # Experiencia, formación, certificaciones y habilidades
    │   └── extras.ts              # Proyectos en GitHub, habilidades blandas y aplicaciones
    ├── layouts/BaseLayout.astro   # SEO, Open Graph, JSON-LD, alternates hreflang
    ├── pages/
    │   ├── index.astro            # Español (/)
    │   ├── en/index.astro         # Inglés (/en/)
    │   ├── proyectos/[slug].astro # Casos de estudio ES
    │   └── en/proyectos/[slug].astro # Casos de estudio EN
    └── styles/global.css          # @theme de Tailwind 4 y estilos globales
```

## Cómo añadir un proyecto nuevo

1. Editá `src/data/projects.ts` y añadí un objeto a `caseStudies` con:
   - `slug` (sin acentos, minúsculas), `order`, `kind`: `'flagship'` o `'module'`.
   - `title`, `subtitle`, `summary`, `origin`, `problem`, `solution`, `contribution`: `{ es, en }`.
   - `tags`: tecnologías **verificadas en código**.
   - `facts`, `architecture`, `decisions`, `codeRefs` (enlaces a archivos reales) y `screenshots`.
   - `repo`: URL pública real. Dejá `demo` documentado como pendiente si no existe.
2. Si añadís capturas, guardalas en `public/images/` y referencialas en `screenshots[].file`.
3. Si el proyecto es independiente (no un módulo de GreenHarmony), actualizá `src/components/DeepDives.astro` y `src/components/FeaturedProject.astro` para decidir si pasa a ser destacado.
4. Añadí las nuevas rutas a `public/sitemap.xml`.
5. Ejecutá `npm run build` y verificá que `astro check` y el build pasen sin errores.
6. Hacé `git add`, `git commit` y `git push origin main`: GitHub Actions publica los cambios en ~1 minuto.

Las páginas de detalle `/proyectos/<slug>/` y `/en/proyectos/<slug>/` se generan automáticamente desde `getStaticPaths()`; no hace falta crear archivos `.astro` nuevos para cada proyecto.

## Regenerar las capturas de GreenHarmony

```bash
# Clonar CompletedProjects junto a esta carpeta
git clone https://github.com/Taysong252/CompletedProjects.git ../CompletedProjects
python scripts/sync_assets.py
```

El script renderiza las plantillas reales con el CSS/JS del repositorio mediante Chrome headless. Los registros de la tabla de visitas son **datos ilustrativos**, no datos reales de clientes.

## Hosting: por qué GitHub Pages

Condiciones verificadas en diciembre de 2026:

| Opción | Coste | Límites del plan gratuito | Tarjeta | Auto-deploy desde GitHub |
|---|---|---|---|---|
| **GitHub Pages (elegido)** | $0 | Sitios hasta 1 GB, ancho de banda blando 100 GB/mes, timeout de deploy 10 min; repositorio público | No | Sí (GitHub Actions) |
| Cloudflare Pages | $0 | 500 builds/mes, 1 build simultáneo, 20.000 archivos, 25 MiB por archivo, peticiones estáticas ilimitadas | No requerida para registrarse | Sí |
| Vercel Hobby | $0 | 100 GB transferencia, 1 M peticiones CDN, 4 h CPU/mes; **solo uso personal/no comercial** | No | Sí |
| Netlify Free | $0 | Créditos mensuales limitados (~15 GB ancho de banda / 20 deploys) | No | Sí |

Se eligió **GitHub Pages** porque ya existe autorización sobre la cuenta `Taysong252`, permite despliegues automáticos desde `main` sin registrar un servicio externo ni introducir datos de pago, y cubre con holgura un portafolio estático. Si en el futuro se quiere un dominio propio sin el límite blando de ancho de banda, **Cloudflare Pages** es la alternativa gratuita más sólida (sin Functions, para seguir en $0).

## Datos pendientes y principios de contenido

- Todo el contenido proviene de repositorios públicos y de los CV publicados en `Taysong252/Taysong252`.
- No se inventan experiencia laboral en desarrollo, certificaciones, métricas, clientes ni tecnologías sin respaldo.
- Pendiente: demo pública de GreenHarmony (requiere MySQL configurado), experiencia profesional en desarrollo de software y teléfono (omitido deliberadamente; se usan correo y LinkedIn).
- Los porcentajes de habilidades y las estadísticas de GitHub se evitan a propósito.

## Licencia y autoría

Código del sitio: Tyson García Corrales. El proyecto GreenHarmony mostrado en los casos de estudio pertenece a `Taysong252/CompletedProjects`.
