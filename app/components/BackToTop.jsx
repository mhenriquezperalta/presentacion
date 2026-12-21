'use client';

import { useEffect, useState } from 'react';

// Botón flotante "Volver arriba": aparece después de bajar 400px.
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <a href="#inicio" className={`back-to-top print:hidden${show ? ' show' : ''}`} aria-label="Volver arriba" title="Volver arriba">
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </a>
  );
}
