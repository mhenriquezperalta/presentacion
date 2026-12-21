'use client';

import { useEffect, useState } from 'react';
import { nav, person } from '../data/cv';

// Cabecera: menú móvil (aria-expanded) y sección visible marcada con aria-current.
// Sin JavaScript el menú queda siempre visible (la regla .js #menu solo aplica con JS).
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nav.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur print:hidden">
      <nav className="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3" aria-label="Secciones">
        <a href="#inicio" className="flex items-center gap-3 text-fg no-underline hover:text-fg">
          <span className="brand-mark" aria-hidden="true">MH</span>
          <span className="font-display text-lg font-bold">{person.shortName}</span>
        </a>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-line text-fg md:hidden"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
        <div id="menu" className={`w-full md:w-auto${open ? ' is-open' : ''}`}>
          <ul className="flex flex-col gap-1 pt-3 md:flex-row md:items-center md:pt-0">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  className="nav-link"
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
