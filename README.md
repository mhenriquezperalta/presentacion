# Manuel Henríquez — Presentación y currículum

Sitio de una sola página con la presentación profesional y el currículum de Manuel Alejandro Henríquez Peralta, Ingeniero en Informática.

**Sitio publicado:**

- GitHub Pages: https://mhenriquezperalta.github.io/presentacion/ (URL canónica)
- GitLab Pages: https://mhenriquezperalta.gitlab.io/presentacion/

## Funcionalidades

- Perfil, experiencia, áreas de experiencia, competencias, formación y contacto.
- **Ver CV (PDF)**: muestra el currículum en un modal, con opciones para descargarlo o abrirlo en otra pestaña. El enlace `…/presentacion/#cv` abre el modal directamente.
- Modo claro y oscuro automático, según la configuración del sistema.
- Loader de carga, menú que marca la sección visible y botón flotante "Volver arriba".
- Versión imprimible: al imprimir la página (Ctrl+P) sale con formato de currículum.
- Diseño adaptable a móvil, metadatos para buscadores y vista previa en redes sociales.

## Tecnologías (rama `dev_nextjs`)

> Esta rama prueba la propuesta de interfaz «Ficha de candidato», orientada a reclutadores, construida con Next.js. El sitio publicado sigue siendo el de `main` (HTML + Tailwind CLI). La propuesta «Editorial técnico» está en `dev_nextjs` (Next) y `dev_nuxtjs` (Nuxt).

| | Versión | Uso |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.5.0 | App Router, exportado como sitio estático (`out/`) |
| [React](https://react.dev/) | 19.2.9 | Componentes de la página |
| [Tailwind CSS](https://tailwindcss.com/) | 4.3.3 | Estilos, vía `@tailwindcss/postcss` |
| [Fontsource](https://fontsource.org/) | 5.3.0 | Inter, Space Grotesk y JetBrains Mono, sin CDN |
| [pnpm](https://pnpm.io/) | 11.17.0 | Gestor de dependencias |
| Node.js | ≥ 22.12 | Requerido por pnpm y Next |

## Desarrollo local

```bash
pnpm install
pnpm dev       # http://localhost:3000/ con recarga automática
pnpm build     # genera el sitio estático en out/
python -m http.server 8000 --directory out   # ver el resultado en http://localhost:8000
```

Los pipelines compilan con `BASE_PATH=/presentacion`, porque el sitio vive en esa subcarpeta de GitHub Pages y GitLab Pages.

## Estructura

```
app/(es)/, app/(en)/           ← rutas: / en español y /en/ en inglés
app/data/cv.js, cv.en.js       ← todo el contenido del CV, en español y su traducción al inglés
app/components/                ← la página (CvPage), el <html> (SiteShell), menú, botones de idioma y tema, "Volver arriba" y modal del CV
app/globals.css                ← colores (claro y oscuro), componentes e impresión
public/assets/docs/…pdf        ← CV que muestra el modal
next.config.mjs                ← export estático y basePath
.github/workflows/pages.yml    ← despliegue en GitHub Pages (publica out/)
.gitlab-ci.yml                 ← despliegue en GitLab Pages
AGENTS.md, CLAUDE.md           ← guía del proyecto para agentes de código
```

## Actualizar el contenido

- **Textos del sitio:** edita `app/data/cv.js` (incluye el JSON-LD, las cifras de la portada y los textos de botones y títulos) y la misma parte en `app/data/cv.en.js`, que es la versión en inglés (`/en/`).
- **CV en PDF:** reemplaza `public/assets/docs/Curriculum_Vitae_Manuel_Henriquez.pdf` manteniendo el nombre. Antes de publicarlo, revisa que no incluya datos de contacto de terceros (referencias).
- **Estilos:** clases de Tailwind en los `.jsx`; colores y componentes repetidos en `app/globals.css`.

## Dependencias

Todas las dependencias se gestionan con pnpm, con versión exacta:

```bash
pnpm add --save-exact paquete@versión      # dependencia del sitio
pnpm add -D --save-exact paquete@versión   # dependencia de desarrollo
```

No se descargan librerías a mano ni se usan CDN. Para actualizar Tailwind: `pnpm add -D --save-exact tailwindcss@X.Y.Z @tailwindcss/postcss@X.Y.Z`. El sitio generado (`out/`) no se sube al repositorio: lo genera `pnpm build`, tanto en local como en los pipelines.

## Ramas y publicación

- **`develop`**: rama de trabajo. Sus cambios no se publican.
- **`main`**: cada push publica el sitio en GitHub Pages y GitLab Pages.

El remoto `origin` tiene dos URLs de push (GitHub y GitLab), así que un solo `git push` actualiza ambos repositorios:

```bash
git checkout main
git merge develop
git push
```

Ambos pipelines ejecutan `pnpm install --frozen-lockfile` y `pnpm build`, y publican `out/`. Si cambias dependencias, sube también `pnpm-lock.yaml`.

Configuración necesaria (ya aplicada en este proyecto):

- **GitHub:** Settings → Pages → Build and deployment → Source: **GitHub Actions**.
- **GitLab:** Settings → General → Visibility → Pages: **Everyone**.
