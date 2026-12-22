// Contenido por idioma: es (cv.js, página /) y en (cv.en.js, página /en/).
import * as es from './cv';
import * as en from './cv.en';

export const content = { es, en };

// Ruta de cada versión, con el basePath del despliegue (vacío en local).
const base = process.env.SITE_BASE_PATH || '';
export const pageHref = { es: `${base}/`, en: `${base}/en/` };
