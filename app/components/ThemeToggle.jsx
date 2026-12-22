'use client';

import { useEffect, useState } from 'react';

// Botón de tema: alterna claro/oscuro con data-theme en <html> y guarda la elección en
// localStorage ('theme'). Sin elección guardada, la página sigue el tema del sistema y el
// botón lo refleja. El script del <head> (layout.jsx) aplica lo guardado antes de pintar.
// Sin JavaScript no se muestra (clase js).
const SUN = 'M12 3v2M12 19v2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4 7 17M17 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0';
const MOON = 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const read = () => document.documentElement.dataset.theme || (media.matches ? 'dark' : 'light');
    setTheme(read());
    const onChange = () => setTheme(read());
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* modo privado: solo esta visita */ }
    setTheme(next);
  };

  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      className="hidden size-11 place-items-center rounded-lg border border-line text-fg hover:bg-chip [.js_&]:grid"
      aria-label={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={dark ? 'Tema claro' : 'Tema oscuro'}
    >
      {theme && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={dark ? SUN : MOON} />
        </svg>
      )}
    </button>
  );
}
