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
          You and your <span className="osan">AI</span>,{' '}
          <br className="desk" />
          coding as <span className="omi">one team</span>.
        </h1>
        <p className="lede">
          Ọpọlọ Méjì means “two brains”: yours and your AI’s. It writes, checks and explains the code
          while you stay in charge, in an editor that opens instantly and never gets in your way.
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
                  <a href={`${import.meta.env.BASE_URL}download`}>{d.os}</a>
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
