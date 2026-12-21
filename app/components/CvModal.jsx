'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { site } from '../data/cv';

// Ruta pública del PDF, con el basePath del despliegue (vacío en local).
export const pdfUrl = `${process.env.SITE_BASE_PATH || ''}/${site.pdf}`;

const CvContext = createContext({ enabled: false, open: () => {} });

// "Ver CV": muestra el PDF en un <dialog>. Sin <dialog>, sin visor de PDF integrado
// (navigator.pdfViewerEnabled === false, p. ej. Chrome en Android) o sin JavaScript,
// los enlaces CvLink descargan el archivo. #cv en la URL abre el modal al cargar.
export function CvProvider({ children }) {
  const dialogRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [src, setSrc] = useState(undefined);

  const open = useCallback(() => {
    setSrc(`${pdfUrl}#toolbar=0&navpanes=0&view=FitH`);
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const ok = !!dialog && typeof dialog.showModal === 'function' && navigator.pdfViewerEnabled !== false;
    setEnabled(ok);
    if (ok && window.location.hash === '#cv') open();
  }, [open]);

  const close = () => dialogRef.current?.close();

  return (
    <CvContext.Provider value={{ enabled, open }}>
      {children}
      <dialog
        ref={dialogRef}
        className="cv-modal"
        aria-labelledby="cv-modal-title"
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-3">
          <h2 id="cv-modal-title" className="me-auto text-lg font-bold">Currículum Vitae</h2>
          <a className="btn btn-primary btn-sm" href={pdfUrl} download>Descargar</a>
          <a className="btn btn-outline btn-sm" href={pdfUrl} target="_blank" rel="noopener">Abrir en pestaña</a>
          <button
            type="button"
            className="ms-1 grid size-10 place-items-center rounded-lg text-muted hover:bg-chip hover:text-fg"
            aria-label="Cerrar"
            autoFocus
            onClick={close}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <iframe className="w-full flex-1 border-0 bg-[#525659]" title="Currículum Vitae de Manuel Henríquez (PDF)" src={src} />
      </dialog>
    </CvContext.Provider>
  );
}

export function CvLink({ className, children }) {
  const { enabled, open } = useContext(CvContext);
  return (
    <a
      href={pdfUrl}
      className={className}
      download
      onClick={(e) => {
        if (!enabled) return;
        e.preventDefault();
        open();
      }}
    >
      {children}
    </a>
  );
}
