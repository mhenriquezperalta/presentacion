'use client';

// Botón de idioma: enlace a la otra versión de la página (/ en español, /en/ en inglés).
// Al hacer clic conserva la sección actual (#id; los id son iguales en ambos idiomas).
// Sin JavaScript sigue funcionando como enlace normal.
const GLOBE = 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3';

export default function LangSwitch({ href, hrefLang, label, aria, title }) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      lang={hrefLang}
      aria-label={`${label} · ${aria}`}
      title={title}
      className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-line px-3 font-mono text-sm font-semibold text-fg no-underline hover:bg-chip hover:text-fg"
      onClick={(e) => {
        const { hash } = window.location;
        if (hash && hash !== '#cv') e.currentTarget.href = href + hash;
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={GLOBE} />
      </svg>
      {label}
    </a>
  );
}
