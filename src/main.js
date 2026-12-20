// The only JavaScript the page runs. The HTML itself is rendered from the
// components at build time (see scripts/prerender.js), so React never loads
// in the browser. scripts/prerender.js inlines this file into the page.
import { downloads } from './config.js';
import { detectOS } from './os.js';
import { startRouter } from './router.js';
import './fonts.css';
import './styles.css';

const os = detectOS();
const mine = downloads.find((d) => d.id === os) ?? downloads[0];

// Fits the page to the visitor: run on the first page, and on every page the
// router swaps in.
function setup() {
  // Hero: offer the visitor's own system first.
  const primary = document.querySelector('[data-primary-download]');
  if (primary) {
    primary.href = mine.links[0].href;
    primary.textContent = `Download for ${mine.os}`;
  }
  const others = document.querySelector('[data-other-os]');
  if (others) {
    const rest = downloads.filter((d) => d !== mine);
    others.replaceChildren(
      ...rest.flatMap((d, i) => {
        const a = document.createElement('a');
        a.href = `${import.meta.env.BASE_URL}download`;
        a.textContent = d.os;
        return i < rest.length - 1 ? [a, ' and '] : [a];
      }),
    );
  }

  // Download section: mark "Your system".
  const card = document.querySelector(`.platform[data-os="${mine.id}"]`);
  if (card) {
    card.classList.add('current');
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = 'Your system';
    card.append(badge);
  }

  // Copy buttons.
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = 'Copied';
        setTimeout(() => (button.textContent = 'Copy'), 1600);
      } catch {
        /* clipboard blocked: the command is still selectable */
      }
    });
  }
}

setup();
startRouter(setup);
