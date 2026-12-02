import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Link previews need absolute URLs. Set SITE_URL to the live address
 * (e.g. https://example.com); without it, the host's own production URL is
 * used on Vercel (VERCEL_PROJECT_PRODUCTION_URL) and Netlify (URL).
 */
function siteUrl(): string {
  const env = process.env
  const url =
    env.SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    env.URL ||
    'http://localhost:5173'
  return url.replace(/\/+$/, '')
}

/** Fills __SITE_URL__ in index.html. */
function siteUrlPlugin(): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl()),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
})
