// Next.js genera un sitio estático (out/) que se publica en GitHub Pages y GitLab Pages.
// BASE_PATH: subcarpeta del despliegue. Los pipelines usan /presentacion; en local queda vacío
// (http://localhost:3000/ con `pnpm dev`, o out/ servido en la raíz).
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { SITE_BASE_PATH: basePath },
};

export default nextConfig;
