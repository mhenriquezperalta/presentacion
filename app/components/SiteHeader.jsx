'use client';

import { useEffect, useState } from 'react';
import { nav, person } from '../data/cv';
import ThemeToggle from './ThemeToggle';

// Cabecera: menú móvil (aria-expanded) y sección visible marcada con aria-current.
// Sin JavaScript el menú queda siempre visible (la regla .js #menu solo aplica con JS).
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    // Activa la última sección cuyo inicio pasó el 45% de la pantalla. Al llegar al
    // final de la página se marca la última, aunque sea corta y no alcance esa línea.
    const sections = nav.map(({ id }) => document.getElementById(id)).filter(Boolean);
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
      let current = null;
      if (atBottom) {
        current = sections[sections.length - 1]?.id ?? null;
      } else {
        const line = window.innerHeight * 0.45;
        sections.forEach((s) => {
          if (s.getBoundingClientRect().top <= line) current = s.id;
        });
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur print:hidden">
      <nav className="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3" aria-label="Secciones">
        <a href="#inicio" className="flex items-center gap-3 text-fg no-underline hover:text-fg">
          <span className="brand-mark" aria-hidden="true">MH</span>
          <span className="font-display text-lg font-bold">{person.shortName}</span>
        </a>
        {/* Tema + botón del menú: junto a la marca en móvil, al final de la barra en escritorio. */}
        <div className="flex items-center gap-2 md:order-last">
          <ThemeToggle />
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
        </div>
        <div id="menu" className={`w-full md:ms-auto md:w-auto${open ? ' is-open' : ''}`}>
          <ul className="flex flex-col gap-1 pt-3 md:flex-row md:items-center md:pt-0">
            {nav.map(({ id, label }, i) => (
              <li key={id} className={i === nav.length - 1 ? 'pt-2 md:pt-0 md:ps-2' : undefined}>
                <a
                  className={i === nav.length - 1 ? 'btn btn-primary btn-sm' : 'nav-link'}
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
