import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// Deployment settings, all optional (see README "Deploying to GitHub Pages"):
//   BASE_PATH      Path the site is served from. '/' for <name>.github.io,
//                  '/<repo>/' for a project page like <user>.github.io/<repo>/.
//   SITE_URL       Public URL of this build, e.g. https://opolomeji.github.io.
//                  Used to make the Open Graph image URL absolute.
//   CANONICAL_URL  Preferred URL when the same site is published on more than
//                  one domain. Defaults to SITE_URL.
const base = process.env.BASE_PATH || '/'
const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '')
const canonicalUrl = (process.env.CANONICAL_URL || siteUrl).replace(/\/+$/, '')

function siteMeta() {
  return {
    name: 'site-meta',
    transformIndexHtml(html, ctx) {
      const prefix = siteUrl ? `${siteUrl}/` : base
      html = html.replaceAll('%OG_IMAGE%', `${prefix}brand/og-image-1200x630.png`)
      // The page's own path: '' for the home page, 'language-transcribe' for language-transcribe.html.
      const page = ctx.path.replace(/^\//, '').replace(/(index)?\.html$/, '')
      const url = `${canonicalUrl}/${page}`
      const canonical = canonicalUrl
        ? `<link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`
        : ''
      return html.replace('<!--%CANONICAL%-->', canonical)
    },
  }
}

// In `npm run dev`, render the components into the page the way
// scripts/prerender.js does for the production build.
function devRender() {
  let server
  return {
    name: 'dev-render',
    apply: 'serve',
    configureServer(s) {
      server = s
    },
    async transformIndexHtml(html) {
      const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
      return html.replace(/<!--app:([\w-]+)-->/, (_, page) => render(page))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), siteMeta(), devRender()],
  build: {
    // One HTML file per page. Add new pages here, in src/entry-server.jsx and in
    // src/routes.js. The home page's sections (/features, ...) are copies of
    // index.html written by scripts/prerender.js.
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('index.html', import.meta.url)),
        'language-transcribe': fileURLToPath(new URL('language-transcribe.html', import.meta.url)),
        'not-found': fileURLToPath(new URL('404.html', import.meta.url)),
      },
    },
    // The client script is inlined into the page, so it must not import a polyfill.
    modulePreload: { polyfill: false },
    // Inline the small SVG logos as data URIs: no extra requests, and the
    // server-side build gives the same result without emitting files. Never
    // inline fonts: each one is only fetched when the page needs it.
    assetsInlineLimit: (file, content) => file.endsWith('.svg') && content.length < 8192,
  },
})
