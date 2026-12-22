import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '../globals.css';
import { content } from '../data/content';

// <html> de cada idioma. Hay dos layouts raíz, app/(es)/layout.jsx (/) y app/(en)/layout.jsx
// (/en/), para que cada página tenga su propio lang; ambos usan este componente.

export function metadataFor(locale) {
  const { person, site, ui } = content[locale];
  const es = content.es.site.url;
  const en = content.en.site.url;
  return {
    metadataBase: new URL(content.es.site.url),
    title: site.title,
    description: site.description,
    authors: [{ name: person.name }],
    alternates: { canonical: site.url, languages: { es, en, 'x-default': es } },
    openGraph: {
      title: site.title,
      description: site.ogDescription,
      type: 'profile',
      locale: ui.ogLocale,
      url: site.url,
    },
  };
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f7fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1220' },
  ],
};

// Marca que hay JavaScript (menú móvil, loader, "Volver arriba" y botón de tema dependen de la
// clase js), aplica el tema guardado por ThemeToggle antes de pintar (sin parpadeo) y oculta el
// loader al terminar la carga, con un máximo de 8 s. Va en el <head> y no en un componente para
// que el loader no quede pegado si la hidratación falla.
const headScript = `(function(){var d=document.documentElement;d.classList.add('js');
try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.dataset.theme=t;}catch(e){}
var hide=function(){var l=document.getElementById('page-loader');if(l)l.classList.add('is-hidden');};
window.addEventListener('load',hide);setTimeout(hide,8000);})();`;

export default function SiteShell({ locale, children }) {
  const { ui } = content[locale];
  return (
    <html lang={ui.lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="font-sans text-base">
        <div id="page-loader" className="page-loader print:hidden" role="status" suppressHydrationWarning>
          <div className="relative grid place-items-center">
            <span className="brand-mark" aria-hidden="true">MH</span>
            <span className="spinner" aria-hidden="true" />
            <span className="sr-only">{ui.loading}</span>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
