'use client';

// Script inline del <head>. El HTML exportado lo trae como JavaScript y el navegador lo ejecuta al
// leerlo (antes de pintar). Si React vuelve a dibujar el <head> en el cliente (recarga en caliente
// de `next dev`, error de hidratación), un <script> creado por React no se ejecuta y React avisa
// «Encountered a script tag...»; en el cliente se marca como text/plain para evitarlo.
// suppressHydrationWarning: el type difiere a propósito entre servidor y cliente.
export default function HeadScript({ code }) {
  const type = typeof window === 'undefined' ? undefined : 'text/plain';
  return <script type={type} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: code }} />;
}
