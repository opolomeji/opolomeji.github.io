// Runs after both Vite builds (see "build" in package.json):
//   1. renders the components into dist/index.html, so the page needs no
//      JavaScript to show its content;
//   2. inlines the CSS and the small client script, so the first paint needs
//      no further requests;
//   3. preloads the main font file.
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, '.ssr');
const base = process.env.BASE_PATH || '/';

const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
let html = readFileSync(join(dist, 'index.html'), 'utf8');

const assetFile = (href) => join(dist, href.slice(base.length));
const remove = (href) => rmSync(assetFile(href));

// 1. Page content.
if (!html.includes('<!--app-->')) throw new Error('index.html has no <!--app--> placeholder');
html = html.replace('<!--app-->', render());

// 2a. Inline the stylesheet.
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g, (_, href) => {
  const css = readFileSync(assetFile(href), 'utf8');
  remove(href);
  return `<style>${css}</style>`;
});

// 2b. Inline the client script at the end of <body>, where it runs before the
// first paint and can switch the download button without a visible jump.
let script = '';
html = html.replace(/<script type="module"[^>]*src="([^"]+\.js)"[^>]*><\/script>\s*/g, (_, href) => {
  script += readFileSync(assetFile(href), 'utf8');
  remove(href);
  return '';
});
if (/\bimport\b[\s{*]|\bexport\b[\s{]/.test(script)) {
  throw new Error('client script has imports or exports and cannot be inlined');
}
if (script) html = html.replace('</body>', `<script>(()=>{${script.trim()}})();</script>\n  </body>`);

// 3. Preload the Latin Inter file: every visitor needs it.
const font = readdirSync(join(dist, 'assets')).find((f) => /^inter-latin-(?!ext-)[\w-]+\.woff2$/.test(f));
if (font) {
  html = html.replace(
    '</title>',
    `</title>\n    <link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />`,
  );
}

writeFileSync(join(dist, 'index.html'), html);
rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered dist/index.html (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB)`);
