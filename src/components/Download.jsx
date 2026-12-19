import { useState } from 'react';
import { cliInstall, downloads, release } from '../config.js';
import { detectOS } from '../os.js';

const icons = {
  mac: (
    <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.6zM14.1 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.7-1.3z" />
  ),
  windows: <path d="M3 5.5 10 4.5v7H3zM11 4.4 21 3v8.5H11zM3 12.5h7v7l-7-1zM11 12.5h10V21l-10-1.4z" />,
  linux: (
    <path d="M12 2c-2.2 0-3.6 1.9-3.6 4.4 0 1.5.4 2.5-.6 4-1.3 1.8-3 4.2-3 6.7 0 .8.3 1.4.8 1.8-.6.6-.4 1.6.6 1.9 1.4.4 2.4 1.2 3.4 1.2.8 0 1.2-.5 1.4-1h2c.2.5.6 1 1.4 1 1 0 2-.8 3.4-1.2 1-.3 1.2-1.3.6-1.9.5-.4.8-1 .8-1.8 0-2.5-1.7-4.9-3-6.7-1-1.5-.6-2.5-.6-4C15.6 3.9 14.2 2 12 2zm-1.3 3.4c.4 0 .7.5.7 1.1s-.3 1.1-.7 1.1-.7-.5-.7-1.1.3-1.1.7-1.1zm2.6 0c.4 0 .7.5.7 1.1s-.3 1.1-.7 1.1-.7-.5-.7-1.1.3-1.1.7-1.1zM12 8.4c.8 0 1.8.5 1.8.9 0 .3-1 1-1.8 1s-1.8-.7-1.8-1c0-.4 1-.9 1.8-.9z" />
  ),
};

export default function Download() {
  const [os] = useState(detectOS);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cliInstall);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the command is still selectable */
    }
  };

  return (
    <section className="download" id="download">
      <div className="wrap">
        <p className="eyebrow">Download</p>
        <h2>Get Ọpọlọ Méjì {release.version}</h2>
        <p className="section-lede">
          Free to download and try. Released {release.date} · <a href={release.changelogUrl}>What’s new</a>
        </p>

        <div className="platforms">
          {downloads.map((d) => (
            <div key={d.id} className={`platform${d.id === os ? ' current' : ''}`}>
              <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
                {icons[d.id]}
              </svg>
              <h3>{d.os}</h3>
              <p className="platform-note">{d.note}</p>
              <div className="platform-links">
                {d.links.map((l, i) => (
                  <a key={l.href} href={l.href} className={i === 0 ? 'btn btn-primary' : 'btn btn-ghost'}>
                    {l.label}
                  </a>
                ))}
              </div>
              {d.id === os && <span className="badge">Your system</span>}
            </div>
          ))}
        </div>

        <div className="cli">
          <div>
            <h3>Prefer the terminal?</h3>
            <p>Install the <code>opolo</code> command-line tool on macOS or Linux.</p>
          </div>
          <div className="cli-box">
            <code>
              <span className="prompt">$</span> {cliInstall}
            </code>
            <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
