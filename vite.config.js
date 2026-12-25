import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Site address: VITE_SITE_URL, else Vercel's production domain
const site = process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:5173')
export default defineConfig({ plugins: [react(), {
  name: 'seo',
  transformIndexHtml: html => html.replaceAll('__SITE__', site),
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>` })
  }
}] })
