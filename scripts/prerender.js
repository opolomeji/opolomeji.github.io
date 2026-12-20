// Runs after both Vite builds (see "build" in package.json). For every page in
// dist (index.html, language-transcribe/index.html, ...):
//   1. renders its components into the <!--app:NAME--> placeholder, so the page
//      needs no JavaScript to show its content;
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

const assetFile = (href) => join(dist, href.slice(base.length));
const inlined = new Set();
const read = (href) => {
  inlined.add(href);
  return readFileSync(assetFile(href), 'utf8');
};

// Every index.html under dist, skipping the assets folder.
function pages(dir, rel = '') {
  return readdirSync(join(dir, rel), { withFileTypes: true }).flatMap((e) => {
    const path = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) return path === 'assets' ? [] : pages(dir, path);
    return e.name === 'index.html' ? [path] : [];
  });
}

const font = readdirSync(join(dist, 'assets')).find((f) => /^inter-latin-(?!ext-)[\w-]+\.woff2$/.test(f));

for (const page of pages(dist)) {
  let html = readFileSync(join(dist, page), 'utf8');

  // 1. Page content.
  const slot = html.match(/<!--app:([\w-]+)-->/);
  if (!slot) {
    // A plain file from public/ (like the typescript/ redirect): leave it alone.
    if (!html.includes('type="module"')) continue;
    throw new Error(`${page} has no <!--app:NAME--> placeholder`);
  }
  html = html.replace(slot[0], render(slot[1]));

  // 2a. Inline the stylesheet.
  html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g, (_, href) => `<style>${read(href)}</style>`);

  // 2b. Inline the client script at the end of <body>, where it runs before the
  // first paint and can switch the download button without a visible jump.
  let script = '';
  html = html.replace(/<script type="module"[^>]*src="([^"]+\.js)"[^>]*><\/script>\s*/g, (_, href) => {
    script += read(href);
    return '';
  });
  if (/\bimport\b[\s{*]|\bexport\b[\s{]/.test(script)) {
    throw new Error(`${page}: client script has imports or exports and cannot be inlined`);
  }
  if (script) html = html.replace('</body>', `<script>(()=>{${script.trim()}})();</script>\n  </body>`);

  // 3. Preload the Latin Inter file: every visitor needs it.
  if (font) {
    html = html.replace(
      '</title>',
      `</title>\n    <link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />`,
    );
  }

  writeFileSync(join(dist, page), html);
  console.log(`prerendered dist/${page} (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB)`);
}

for (const href of inlined) rmSync(assetFile(href));
rmSync(ssrDir, { recursive: true, force: true });
