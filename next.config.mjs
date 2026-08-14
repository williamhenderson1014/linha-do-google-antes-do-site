// Build normal: Next.js padrão, é o que a Vercel importa sem nenhum ajuste.
// Build com PAGES=1: export estático com basePath, para servir no GitHub Pages.
const pages = process.env.PAGES === '1'
const repo = '/linha-do-google-antes-do-site'

/** @type {import('next').NextConfig} */
const nextConfig = pages
  ? {
      output: 'export',
      trailingSlash: true,
      basePath: repo,
      assetPrefix: repo,
      images: { unoptimized: true },
    }
  : {}

export default nextConfig
