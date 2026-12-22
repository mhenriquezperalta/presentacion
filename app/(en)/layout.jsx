import SiteShell, { metadataFor, viewport as shellViewport } from '../components/SiteShell';

export const metadata = metadataFor('en');
export const viewport = shellViewport;

export default function Layout({ children }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
