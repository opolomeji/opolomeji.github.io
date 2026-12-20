// Moves between the site's URLs without reloading the page.
//
// Every URL is also a real HTML file (see scripts/prerender.js), so a link opened
// in a new tab, a reload or a search engine gets the full page. Here, a click on
// one of the site's own links is handled in place instead:
//   - a section of the page already shown (/features on the home page) scrolls to
//     it and changes the address;
//   - another page (/language-transcribe) is fetched and swapped in.
// While the home page scrolls, the address follows the section in view.
import { sections, pages } from './routes.js';

const base = import.meta.env.BASE_URL;
const smooth = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

// The route a URL names, or null when it isn't one of ours.
function routeOf(url) {
  if (url.origin !== location.origin || !url.pathname.startsWith(base)) return null;
  let path = url.pathname.slice(base.length).replace(/\/$/, '').replace(/\.html$/, '');
  if (path === 'index') path = '';
  const section = sections.find((s) => s.path === path);
  if (section) return { page: 'home', path, section };
  if (pages[path]) return { page: pages[path], path };
  return null;
}

const root = () => document.getElementById('root');

// --- The head: title, description and the canonical URL follow the route. ---

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el && value != null) el.setAttribute(attr, value);
}

// The canonical URL with the page's path taken off, so another path can be put
// on. Read once, while the address still matches the canonical URL.
const canon = (() => {
  const link = document.head.querySelector('link[rel="canonical"]');
  if (!link) return null;
  const here = location.pathname.slice(base.length).replace(/\.html$/, '');
  return link.href.endsWith(here) ? link.href.slice(0, link.href.length - here.length) : null;
})();

function setHead({ title, description, path }) {
  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  if (canon != null) {
    setMeta('link[rel="canonical"]', 'href', canon + path);
    setMeta('meta[property="og:url"]', 'content', canon + path);
  }
}

// --- The nav: the link of the section or page in view is marked. ---

function markNav(path) {
  for (const a of document.querySelectorAll('.site-header nav a:not(.btn)')) {
    const r = routeOf(new URL(a.href));
    if (r && r.path === path && path !== '') a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

// --- Scrolling. ---

// While the page scrolls to a section on its own, the address shouldn't follow
// the sections it passes.
let following = true;
let resume;
function pauseFollowing() {
  following = false;
  clearTimeout(resume);
  const on = () => {
    clearTimeout(resume);
    resume = setTimeout(() => (following = true), 120);
  };
  addEventListener('scrollend', on, { once: true });
  resume = setTimeout(() => (following = true), 1500);
}

function scrollToRoute(route, hash, animate) {
  const id = hash ? decodeURIComponent(hash.slice(1)) : route.section?.id;
  const el = id && id !== 'top' ? document.getElementById(id) : null;
  const behavior = animate && smooth() ? 'smooth' : 'instant';
  // Already there: nothing will scroll, so nothing to pause for.
  if (el ? Math.abs(el.getBoundingClientRect().top) < 1 : scrollY === 0) return;
  pauseFollowing();
  if (el) el.scrollIntoView({ behavior });
  else scrollTo({ top: 0, behavior });
}

// The home section in view: the last whose top is above a third of the window,
// or the last one at the very bottom of the page.
function sectionInView() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  let found = sections[0];
  for (const s of sections) {
    const el = document.getElementById(s.id);
    if (!el) continue;
    if (atEnd || el.getBoundingClientRect().top <= innerHeight / 3) found = s;
  }
  return found;
}

let queued = false;
addEventListener(
  'scroll',
  () => {
    if (queued || !following || root()?.dataset.page !== 'home') return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (!following) return;
      const s = sectionInView();
      const path = base + s.path;
      if (location.pathname === path && !location.hash) return;
      history.replaceState(null, '', path);
      setHead(s);
      markNav(s.path);
    });
  },
  { passive: true },
);

// --- Swapping pages. ---

const fetched = new Map();
function fetchPage(path) {
  if (!fetched.has(path)) {
    fetched.set(
      path,
      fetch(base + path).then((r) => {
        if (!r.ok) throw new Error(`${r.status}`);
        return r.text();
      }),
    );
    fetched.get(path).catch(() => fetched.delete(path));
  }
  return fetched.get(path);
}

let setupPage = () => {};
let navigation = 0;

async function go(url, { push = true } = {}) {
  const route = routeOf(url);
  if (!route) return location.assign(url.href);
  const here = ++navigation;
  const samePage = route.page === root()?.dataset.page;

  let doc;
  if (!samePage) {
    let html;
    try {
      html = await fetchPage(route.path);
    } catch {
      return location.assign(url.href);
    }
    // A later click won.
    if (here !== navigation) return;
    doc = new DOMParser().parseFromString(html, 'text/html');
    const next = doc.getElementById('root');
    if (!next) return location.assign(url.href);
    root().replaceWith(document.adoptNode(next));
    setupPage();
  }

  if (push && url.pathname + url.hash !== location.pathname + location.hash) {
    history.pushState(null, '', url.pathname + url.hash);
  }
  if (route.section) {
    setHead({ ...route.section, path: route.path });
  } else if (doc) {
    setHead({
      title: doc.title,
      description: doc.querySelector('meta[name="description"]')?.content,
      path: route.path,
    });
  }
  markNav(route.path);
  scrollToRoute(route, url.hash, samePage);
}

export function startRouter(setup) {
  setupPage = setup;
  history.scrollRestoration = 'manual';

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    // A link within the page (#start): the browser scrolls to it.
    if (url.pathname === location.pathname && url.hash) return;
    if (!routeOf(url)) return;
    e.preventDefault();
    go(url);
  });

  // Fetch another page as soon as the pointer is on its link.
  const warm = (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const route = routeOf(new URL(a.href, location.href));
    if (route && route.page !== root()?.dataset.page) fetchPage(route.path).catch(() => {});
  };
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('touchstart', warm, { passive: true });

  addEventListener('popstate', () => go(new URL(location.href), { push: false }));

  // Opened at a section's URL: show that section.
  let route = routeOf(new URL(location.href));
  // An old link to a home section (/#download): give it the section's own URL.
  const old = route?.page === 'home' && sections.find((s) => s.path && `#${s.id}` === location.hash);
  if (old) {
    history.replaceState(null, '', base + old.path);
    route = routeOf(new URL(location.href));
    setHead(old);
  }
  if (route) {
    markNav(route.path);
    if (route.section && (route.path || location.hash)) {
      scrollToRoute(route, location.hash, false);
      // Fonts arriving can move the section a little: put it back unless the
      // visitor has scrolled since.
      const y = scrollY;
      document.fonts?.ready.then(() => {
        if (scrollY === y) scrollToRoute(route, location.hash, false);
      });
    }
  }
}
