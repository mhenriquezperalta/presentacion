# CLAUDE.md

Guía para Claude Code en este repositorio. Las secciones de proyecto son las mismas de `AGENTS.md` (para otros agentes: Codex, Cursor, Copilot, etc.); al final hay notas propias de Claude Code.

> Este archivo y `AGENTS.md` tienen el mismo contenido de proyecto. Si cambias uno, actualiza el otro.

## Qué es

Sitio de **presentación y currículum** de Manuel Alejandro Henríquez Peralta (Ingeniero en Informática). Una sola página, en español (`/`) y en inglés (`/en/`). Todas las dependencias se gestionan con **pnpm**. Se publica en GitHub Pages y GitLab Pages.

**Interfaz publicada**: la propuesta «Ficha de candidato» (azul marino + azul, modo claro y oscuro automático), pensada para reclutadores: propuesta de valor y ficha rápida arriba, luego qué aporta, trayectoria, stack, formación y una llamada a contactar. Hecha con **Next.js 16** (App Router, React 19) y **Tailwind CSS 4**, exportada como sitio estático. Se desarrolló en `dev_nextjs_ficha` y Manuel la eligió en diciembre de 2026; desde entonces está en `develop` y `main`. Las propuestas descartadas quedan sin publicar en `dev_nextjs` («Editorial técnico», Next) y `dev_nuxtjs` (Nuxt).

## Estructura

```
app/
  (es)/layout.jsx, (es)/page.jsx        ← versión en español (/)
  (en)/layout.jsx, (en)/en/page.jsx     ← versión en inglés (/en/); dos layouts raíz para que cada una tenga su lang
  globals.css                ← Tailwind 4: colores claro/oscuro, componentes, loader, modal, impresión
  data/cv.js                 ← TODO el contenido del CV en español (textos, cargos, cursos, enlaces, menú, JSON-LD) y `ui` (textos de la interfaz)
  data/cv.en.js              ← su traducción al inglés, con la misma forma
  data/content.js            ← { es, en } y la ruta de cada versión (pageHref)
  components/                ← SiteShell (<html>, metadatos, fuentes, script del <head>, loader) y CvPage (la página completa) son de servidor;
                               de cliente: SiteHeader (menú + sección activa), LangSwitch (botón de idioma), ThemeToggle (botón de tema), BackToTop, CvModal (CvProvider + CvLink)
  icon.svg                   ← favicon "MH"
public/                      ← archivos estáticos servidos tal cual en la raíz
  assets/docs/Curriculum_Vitae_Manuel_Henriquez.pdf ← CV que muestra "Ver CV (PDF)"
  .nojekyll                  ← evita que GitHub Pages procese con Jekyll
next.config.mjs              ← output: 'export', basePath desde BASE_PATH, trailingSlash
postcss.config.mjs           ← @tailwindcss/postcss
out/                         ← sitio generado por pnpm build (ignorado por git); es lo que se publica
docs/                        ← material fuente, ignorado por git (ver "Privacidad")
```

## Comandos

Requisitos: Node.js ≥ 22.12 y pnpm 11.17.0 (fijado en `packageManager` de `package.json`).

```bash
pnpm install
pnpm dev          # servidor de desarrollo con recarga: http://localhost:3000/
pnpm build        # genera el sitio estático en out/ (sin basePath)

# Build como en los pipelines (el sitio vive en /presentacion/). En PowerShell:
#   $env:BASE_PATH='/presentacion'; pnpm build
# En Git Bash, MSYS_NO_PATHCONV=1 rompe el lanzador de pnpm: haz este build desde PowerShell.

# Ver el resultado (build sin basePath):
python -m http.server 8000 --directory out      # http://localhost:8000
```

No hay tests ni linter. Verifica los cambios con `pnpm build` y revisando la página en escritorio, en móvil (< 768px), en modo oscuro y en vista de impresión.

## Convenciones

- **Idiomas**: la página por defecto (`/`) está en español de Chile, con tildes y ñ reales (UTF-8); `/en/` es la traducción al inglés. El botón de idioma del menú (`LangSwitch`, «EN» / «ES») enlaza a la otra versión y conserva la sección (`#id`, iguales en ambos idiomas); sin JavaScript funciona como enlace normal. Cada versión tiene su `lang`, canonical, `hreflang` y JSON-LD. Los nombres de instituciones no se traducen. El PDF del CV solo existe en español y la versión en inglés lo avisa.
- **Dependencias solo con pnpm**: toda dependencia se agrega con `pnpm add --save-exact <paquete>@<versión>` (o `-D` si es de desarrollo), con versión exacta y no recién publicada (al menos ~2 semanas). Nunca descargues archivos de librerías a mano, no enlaces CDNs y no uses npm ni yarn. Las fuentes (Inter, Space Grotesk, JetBrains Mono) vienen de paquetes `@fontsource-variable/*`, no de Google Fonts. Los scripts de instalación se deciden en `pnpm-workspace.yaml` (`allowBuilds`).
- **Contenido en datos**: los textos del CV y de la interfaz viven en `app/data/cv.js` (español) y `app/data/cv.en.js` (inglés); los componentes no tienen texto fijo, lo reciben de `content[locale]` (los de cliente, por props desde `CvPage`). Para cambiar un cargo, curso, enlace o etiqueta edita esos archivos, no el JSX, y cambia siempre los dos idiomas.
- **Server y client components**: las páginas, los layouts, `SiteShell` y `CvPage` son server components (se renderizan al compilar). Lo que necesita estado o eventos del navegador va en `app/components/` con `'use client'`. El año del footer se calcula al compilar.
- **Tailwind CSS 4**: clases de utilidad en el JSX. Lo que se repite o Tailwind no resuelve va en `app/globals.css` (capa `components`: `.btn` (`-primary`, `-outline`, `-ink`, `-light`, `-sm`), `.nav-link`, `.tag`, `.label`, `.eyebrow`, `.card`, `.container-page`, loader, `.back-to-top`, `.cv-modal`). Tailwind detecta las clases solo; si las generas desde JS, escríbelas completas.
- **Colores y modo oscuro**: variables CSS en `:root` de `globals.css`, cada una como `light-dark(claro, oscuro)`, expuestas con `@theme inline`. El tema lo decide `color-scheme`: por defecto sigue al sistema; `ThemeToggle` pone `data-theme="light"|"dark"` en `<html>` y lo guarda en `localStorage` (`theme`), y el script del `<head>` lo aplica antes de pintar. Para cambiar un color edita los dos valores del `light-dark()` (`bg-bg`, `bg-surface`, `text-fg`, `text-fg-2`, `text-muted`, `text-subtle`, `border-line`, `bg-chip`, `text-brand`, `bg-brand-soft`, `text-on-brand-soft`, `bg-panel`, `bg-ink`, `text-ink-*`). Usa esas clases, no colores fijos. Breakpoint del menú: `md` (768px).
- **HTML**: semántico (`section`, `article`, `ol`, `dl`). Cada sección del menú tiene un `id` que coincide con una entrada de `nav` en `cv.js` (la última, contacto, se dibuja como botón «Contactar»); `SiteHeader` marca con `aria-current` la última sección cuyo inicio pasó el 45% de la pantalla; al llegar al final de la página marca la última (por eso funciona aunque "Contacto" sea corta).
- **Rutas a archivos de `public/`**: con basePath, Next no prefija los `<a href>` a archivos estáticos. Usa `process.env.SITE_BASE_PATH` (lo define `next.config.mjs`), como hace `pdfUrl` en `CvModal.jsx`.
- **Loader**: `#page-loader` cubre la página hasta el evento `load` (máximo 8 s). Lo oculta el script inline del `<head>` en `SiteShell.jsx`, que además pone la clase `js` en `<html>` (por eso `suppressHydrationWarning`). El script solo cambia clases, no elimina nodos, para no romper la hidratación. Sin JavaScript no se muestra.
- **Ver CV**: `CvLink` abre el PDF en el `<dialog>` de `CvProvider` (pantalla completa en móvil) con botones para descargar o abrir en pestaña; el iframe usa `#toolbar=0&navpanes=0&view=FitH`. `#cv` en la URL abre el modal al cargar. Sin `<dialog>`, sin visor de PDF (`navigator.pdfViewerEnabled === false`) o sin JavaScript, el enlace descarga el archivo. Para actualizar el CV, reemplaza el PDF manteniendo el nombre.
- **Impresión**: el bloque `@media print` al final de `globals.css` da formato de CV. Lo que no se imprime lleva `print:hidden` (menú, botones, ficha rápida, áreas, contacto); lo que solo se imprime usa `hidden print:block` (nombre, línea de contacto, perfil completo y todas las funciones de cada cargo, que en pantalla muestra solo `highlights` y el resto en un `<details>`).
- **Degradación**: el HTML exportado trae todo el contenido; sin JavaScript se ve igual (con el tema del sistema y sin botón de tema), el menú queda visible y "Ver CV" descarga el PDF.
- **Seguridad**: `SiteShell.jsx` pone una CSP en `<meta>` (solo en producción) que permite únicamente recursos del propio sitio; si agregas algo externo (fuente, imagen, iframe, script), ajústala o se bloqueará. El JSON-LD se inserta con `<` escapado. Las acciones de GitHub y la imagen de GitLab están fijadas por SHA/digest: para actualizarlas cambia el hash y el comentario con la versión.
- **Accesibilidad**: mantén `aria-controls`/`aria-expanded`/`aria-label` del botón del menú, el enlace "Saltar al contenido", `aria-hidden` en íconos decorativos, objetivos táctiles ≥ 44px y contraste suficiente en ambos temas.

## Contenido del CV

La fuente de verdad del contenido es `docs/Curriculum_Vitae_Manuel_Henriquez_v2.docx`. Si el CV cambia, refleja el cambio en `app/data/cv.js` (incluido `personJsonLd`) y su traducción en `app/data/cv.en.js`, y revisa `highlights` de cada cargo, `valueProps`, `person.pitch`/`role`/`workplace`/`focus` y las cifras de `stats` (años de experiencia: desde feb 2020; sector salud: sep 2021 – oct 2026, Hospital de Carabineros). La página es más reciente que el `.docx`: incluye el cargo actual (Analista Informático, Dirección de Bienestar de Carabineros de Chile, desde el 13 de octubre de 2026) el término del cargo en el hospital (9 de octubre de 2026) y el cargo de Técnico de Soporte en Electrónica (Vector Servicios y Asesorías SpA, feb – may 2016, part-time). El PDF de `public/assets/docs/` también está al día (sin teléfono e incluye ese cargo): si cambia un cargo, actualiza también el PDF.

No inventes proyectos, enlaces, cifras, logros ni tecnologías que no estén en el CV. Si falta un dato, déjalo como comentario en lugar de poner un placeholder visible.

## Privacidad

- El CV en `docs/` contiene **nombres, teléfonos y correos de terceros** (referencias laborales). Nunca los copies a `public/`, a `app/` ni a ningún archivo publicado. En el sitio solo se indica "Referencias laborales disponibles a solicitud".
- No copies ningún `.docx` a `public/`. Solo se publica el PDF (`public/assets/docs/`), y antes de reemplazarlo revisa que no incluya datos de referencias.
- El correo del propio Manuel sí se publica, por decisión explícita. Su teléfono **no** se publica (ni en la página, ni en la versión impresa, ni en el JSON-LD).

## Despliegue

URL pública (GitHub Pages): https://mhenriquezperalta.github.io/presentacion/ — está en `site.url` de `cv.js` (canonical, og:url y JSON-LD). Espejo en GitLab Pages: https://mhenriquezperalta.gitlab.io/presentacion/. El remoto `origin` tiene dos URLs de push (GitHub y GitLab).

Los pipelines (`.github/workflows/pages.yml`, `.gitlab-ci.yml`) ejecutan `pnpm install --frozen-lockfile` y `pnpm build` con `BASE_PATH=/presentacion`, y publican `out/` (GitLab lo renombra a `public/`). Solo se ejecutan en `main` (la rama por defecto); `develop` y las ramas de prueba no se publican. Si cambias dependencias, sube también `pnpm-lock.yaml`.

Flujo: se trabaja en `develop` y se fusiona a `main` para publicar; el push a `main` se hace solo cuando Manuel lo pide.

## Notas para Claude Code

- Responde y escribe contenido en español.
- Para revisar cambios visuales: `pnpm build`, sirve `out/` desde fuera de la carpeta (`python -m http.server 8010 --directory <copia de out>`: un servidor con cwd dentro de `out/` bloquea el siguiente build en Windows) y usa Chrome headless (`C:/Program Files/Google/Chrome/Application/chrome.exe --headless=new --user-data-dir=<scratchpad>/chrome-profile --screenshot=... --window-size=1280,6000`). Sin `--user-data-dir` propio Chrome puede no generar el archivo.
- Chrome headless toma el tema de Windows (oscuro). Para capturar el tema claro, agrega a una copia de `out/` una página que haga `localStorage.setItem('theme','light')` y redirija a `index.html` (mismo origen; el perfil de Chrome lo recuerda); para ver la impresión, reemplaza `@media print` por `@media all` en una copia y captura a 794px de ancho.
- Guarda capturas, copias y PDFs de prueba en el scratchpad, nunca dentro del proyecto.
- Para probar el modal del CV usa `--force-prefers-reduced-motion` y `#cv` en la URL; Chrome headless no dibuja el contenido del PDF.
