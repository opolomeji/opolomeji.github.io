import { downloads, release } from '../config.js';
import EditorPreview from './EditorPreview.jsx';

// Rendered to HTML at build time for the first platform (macOS); src/main.js
// switches the button and the "Also on" list to the visitor's system.
export default function Hero() {
  const primary = downloads[0];
  const others = downloads.filter((d) => d.id !== primary.id);

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow">Two brains, one codebase</p>
        <h1>
          The code editor built{' '}
          <br className="desk" />
          for <span className="osan">pairing</span> with <span className="omi">your assistant</span>.
        </h1>
        <p className="lede">
          Ọpọlọ Méjì puts two minds on one problem. One half writes the code, the other checks it, and
          both see the same files, the same history and the same goal. Fast, quiet, and out of your way.
        </p>

        <div className="cta">
          <a className="btn btn-primary" href={primary.links[0].href} data-primary-download>
            Download for {primary.os}
          </a>
          <span className="cta-meta">
            Version {release.version} · {release.date}
            <br />
            Also on{' '}
            <span data-other-os>
              {others.map((d, i) => (
                <span key={d.id}>
                  <a href="#download">{d.os}</a>
                  {i < others.length - 1 ? ' and ' : ''}
                </span>
              ))}
            </span>
          </span>
        </div>

        <EditorPreview />
      </div>
    </section>
  );
}
