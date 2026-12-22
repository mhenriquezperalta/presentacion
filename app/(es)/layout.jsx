import SiteShell, { metadataFor, viewport as shellViewport } from '../components/SiteShell';

export const metadata = metadataFor('es');
export const viewport = shellViewport;

export default function Layout({ children }) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
