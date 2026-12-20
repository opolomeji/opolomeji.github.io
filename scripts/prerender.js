// Runs after both Vite builds (see "build" in package.json). For every page in
// dist (index.html, language-transcribe.html, 404.html, ...):
//   1. renders its components into the <!--app:NAME--> placeholder, so the page
//      needs no JavaScript to show its content;
//   2. inlines the CSS and the small client script, so the first paint needs
//      no further requests;
//   3. preloads the main font file.
// Then it writes a copy of the home page for each of its sections
// (features.html, ...: see src/routes.js), and has 404.html send old URLs on.
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, '.ssr');
const base = process.env.BASE_PATH || '/';

const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const { sections, moved } = await import(pathToFileURL(join(root, 'src/routes.js')).href);

const assetFile = (href) => join(dist, href.slice(base.length));
const inlined = new Set();
const read = (href) => {
  inlined.add(href);
  return readFileSync(assetFile(href), 'utf8');
};

// Every HTML file under dist, skipping the assets folder.
function pages(dir, rel = '') {
  return readdirSync(join(dir, rel), { withFileTypes: true }).flatMap((e) => {
    const path = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) return path === 'assets' ? [] : pages(dir, path);
    return e.name.endsWith('.html') ? [path] : [];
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

  if (slot[1] === 'home') html = homeSections(html);
  if (slot[1] === 'not-found') html = forwardMoved(html);

  writeFileSync(join(dist, page), html);
  console.log(`prerendered dist/${page} (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB)`);
}

// The home page under each section's URL: the same page with its own title,
// description and canonical URL. The router scrolls to the section on load.
// Returns the home page itself (sections[0], path '').
function homeSections(home) {
  const attr = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  let own = home;
  for (const s of sections) {
    let html = home
      .replace(/<title>[^<]*<\/title>/, `<title>${attr(s.title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(")/, `$1${attr(s.description)}$2`)
      .replace(/(<link rel="canonical" href="[^"]*\/)(")/, `$1${s.path}$2`)
      .replace(/(<meta property="og:url" content="[^"]*\/)(")/, `$1${s.path}$2`);
    if (!s.path) {
      own = html;
      continue;
    }
    writeFileSync(join(dist, `${s.path}.html`), html);
    console.log(`wrote dist/${s.path}.html (the home page at its ${s.id} section)`);
  }
  return own;
}

// GitHub Pages serves 404.html for any missing path: send old URLs to where
// they moved before the page shows.
function forwardMoved(html) {
  const script = `<script>(()=>{const m=${JSON.stringify(moved)},b=${JSON.stringify(base)},p=location.pathname;if(p.startsWith(b)&&m[p.slice(b.length)]!==undefined)location.replace(b+m[p.slice(b.length)]+location.search+location.hash)})();</script>`;
  return html.replace('</title>', `</title>\n    ${script}`);
}

for (const href of inlined) rmSync(assetFile(href));
rmSync(ssrDir, { recursive: true, force: true });
