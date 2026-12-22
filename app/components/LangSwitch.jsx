'use client';

// Botón de idioma: enlace a la otra versión de la página (/ en español, /en/ en inglés).
// Al hacer clic conserva la sección actual (#id; los id son iguales en ambos idiomas).
// Sin JavaScript sigue funcionando como enlace normal.
// Ícono de traducción: un carácter (izquierda) y una «A» (derecha).
const TRANSLATE = 'M2 5h12M7 2h1M5 8l6 6M4 14l6-6 2-3M22 22l-5-10-5 10M14 18h6';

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
        <path d={TRANSLATE} />
      </svg>
      {label}
    </a>
  );
}
