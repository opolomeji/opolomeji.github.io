import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Code from '../components/Code.jsx';
import { languages, programs, wordGroups } from '../data/transcribe-words.js';
import { examples } from '../data/transcribe-examples.js';
import { downloads, release } from '../config.js';

const contents = [
  ['start', 'Get started'],
  ['supported', 'Languages'],
  ['examples', 'Examples'],
  ['header', 'Naming the language'],
  ['rules', 'What changes'],
  ['running', 'How it runs'],
  ['words', 'Word list'],
  ['limits', 'Good to know'],
];

function K({ children }) {
  return <code className="kw">{children}</code>;
}

// CSS-only tabs: a row of radio buttons (hidden) and their labels. The panels
// that follow them are shown by the rules in styles.css (".tabs-*").
function Radios({ group, items, checked }) {
  return items.map((it) => (
    <input
      key={it.code}
      type="radio"
      name={group}
      id={`${group}-${it.code}`}
      className={`tab-input ${group}-${it.code}`}
      defaultChecked={it.code === checked}
    />
  ));
}
function Labels({ group, items, label }) {
  return (
    <div className="tab-labels" role="group" aria-label={label}>
      {items.map((it) => (
        <label key={it.code} htmlFor={`${group}-${it.code}`} className={`tab-label ${group}-${it.code}`}>
          {it.name}
        </label>
      ))}
    </div>
  );
}

const nameOf = (code) => languages.find((l) => l.code === code);

export default function LanguageTranscribePage() {
  const total = wordGroups.reduce((n, g) => n + g.words.length, 0);
  return (
    <>
      <Header current="language-transcribe" />
      <main className="doc">
        <section className="doc-hero" id="top">
          <div className="wrap">
            <p className="eyebrow">Language Transcribe</p>
            <h1>Code in your own language.</h1>
            <p className="lede">
              Write Python, JavaScript, TypeScript or Rust with words from Yorùbá, Hausa, Igbo, Chinese or
              Russian. Press run, and Ọpọlọ Méjì turns your words into code the computer understands. If
              something goes wrong, the error points at the line you wrote.
            </p>
            <nav className="doc-toc" aria-label="On this page">
              {contents.map(([id, label]) => (
                <a key={id} href={`#${id}`}>{label}</a>
              ))}
            </nav>
          </div>
        </section>

        <div className="wrap doc-body">
          <section id="start">
            <h2>Get started</h2>
            <ol className="steps">
              <li>
                <b>Open a code file</b> in Python, JavaScript, TypeScript or Rust.
              </li>
              <li>
                <b>Say which language you’re writing in</b>, with a comment in one of the first three
                lines. In Python:
                <Code code="# language: yo" prog="py" />
                In JavaScript, TypeScript and Rust:
                <Code code="// language: yo" />
              </li>
              <li>
                <b>Write your code with words from that language.</b> Your own names, text and comments
                stay just as you type them.
              </li>
              <li>
                <b>Run it from the Run pane.</b> Type your usual command, like <code>python3 main.py</code>,{' '}
                <code>node main.js</code> or <code>cargo run</code>, and press Enter.
              </li>
            </ol>
          </section>

          <section id="supported">
            <h2>Languages</h2>
            <div className="two-col">
              <div className="table-wrap">
                <table className="doc-table">
                  <caption>Write in</caption>
                  <thead>
                    <tr><th>Language</th><th>Code</th></tr>
                  </thead>
                  <tbody>
                    {languages.map((l) => (
                      <tr key={l.code}>
                        <td lang={l.code}>{l.name}{l.name !== l.english && <span className="muted"> · {l.english}</span>}</td>
                        <td><code>{l.code}</code></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="table-wrap">
                <table className="doc-table">
                  <caption>Programming languages</caption>
                  <thead>
                    <tr><th>Language</th><th>Files</th><th>Comment</th></tr>
                  </thead>
                  <tbody>
                    {programs.map((p) => (
                      <tr key={p.code}>
                        <td>{p.name}</td>
                        <td>{p.extensions.map((e, i) => <span key={e}>{i > 0 && ' '}<code>{e}</code></span>)}</td>
                        <td><code>{p.comment} language: yo</code></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section id="examples">
            <h2>Examples</h2>
            <p>
              One small program that adds up a shopping cart, in every combination. Pick a language: on
              the left is what you write, on the right is what actually runs. Every example was made by the
              editor itself and tested.
            </p>
            <div className="tabs-examples">
              <Radios group="ex-lang" items={languages} checked="yo" />
              <Radios group="ex-prog" items={programs} checked="py" />
              <Labels group="ex-lang" items={languages} label="Language" />
              <Labels group="ex-prog" items={programs} label="Programming language" />
              <div className="panels">
                {languages.map((l) =>
                  programs.map((p) => {
                    const ex = examples[l.code][p.code];
                    return (
                      <div key={`${l.code}-${p.code}`} className={`panel ex-lang-${l.code} ex-prog-${p.code}`}>
                        <div className="compare">
                          <Code code={ex.source} lang={l.code} prog={p.code} title={`You write (${l.english}, ${p.name})`} />
                          <Code code={ex.output} prog={p.code} title={`What runs (${p.name})`} />
                        </div>
                        <p className="run-output">
                          <span className="prompt">Output</span> {ex.printed}
                        </p>
                      </div>
                    );
                  }),
                )}
              </div>
            </div>
            <p className="note-text">
              In Yorùbá, the names (<code>ọjà</code>, <code>owó</code>, <code>àpò</code>) are Yorùbá too.
              In the others they’re English. Both work: only the keywords change.
            </p>
          </section>

          <section id="header">
            <h2>Naming the language</h2>
            <p>
              Put a comment in the first three lines of a file to say its language. Capital or small
              letters, <code>language</code> or <code>lang</code>, and <code>:</code> or <code>=</code> all
              work:
            </p>
            <Code code={'// language: yo\n// lang = Yorùbá'} />
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th>Language</th><th>Comment</th><th>Also accepted</th></tr>
                </thead>
                <tbody>
                  {languages.map((l) => (
                    <tr key={l.code}>
                      <td lang={l.code}>{l.name}</td>
                      <td><code>language: {l.code}</code></td>
                      <td>{l.also.map((a, i) => <span key={a}>{i > 0 && ', '}<code>{a}</code></span>)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>English</td>
                    <td><code>language: en</code></td>
                    <td><code>english</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li>
                <b>No comment?</b> The file is read in the editor’s own language, set in{' '}
                <i>Settings → Language → Display Language</i>.
              </li>
              <li>
                <b><code>language: en</code></b> keeps a file exactly as written. Use it on English files when
                the editor is set to another language.
              </li>
            </ul>
          </section>

          <section id="rules">
            <h2>What changes</h2>
            <div className="two-col">
              <div>
                <h3>Changed</h3>
                <ul>
                  <li>The words in the <a href="#words">word list</a>.</li>
                  <li>
                    Code inside Python f-strings (<code>{'{…}'}</code>) and JavaScript or TypeScript
                    template strings (<code>{'${…}'}</code>).
                  </li>
                  <li>
                    Letters with marks, however you type them: <code>ọ</code> as one character or as{' '}
                    <code>o</code> plus a dot is the same word.
                  </li>
                </ul>
              </div>
              <div>
                <h3>Left alone</h3>
                <ul>
                  <li>Text in quotes, comments, numbers and regular expressions (and Rust raw strings, chars and lifetimes).</li>
                  <li>Names you make up: variables, functions, types and properties.</li>
                  <li>
                    Anything after a dot, so <code>o.iye</code> and <code>items.length</code> stay as they are.
                  </li>
                  <li>Words that aren’t in the list. Write those in English.</li>
                </ul>
              </div>
            </div>
            <p>
              One word works in every programming language. <code>tẹ̀jáde</code> becomes <K>print</K> in
              Python, <K>console.log</K> in JavaScript and TypeScript, and <K>println!</K> in Rust.{' '}
              <code>iṣẹ́</code> becomes <K>def</K>, <K>function</K> or <K>fn</K>. <code>àti</code> becomes{' '}
              <K>and</K> or <K>&amp;&amp;</K>.
            </p>
          </section>

          <section id="running">
            <h2>How it runs</h2>
            <ol className="steps">
              <li>
                When you run a command from the Run pane, the editor copies your project into a hidden
                folder, <code>.alcatrace-build/</code>, and turns your words into English there.
              </li>
              <li>Your command runs in that folder, so Python, Node, <code>tsc</code> and Cargo see normal code.</li>
              <li>
                Errors point back to your own files, and the line numbers match, because no lines move.
              </li>
            </ol>
            <ul>
              <li>
                After the first run, only changed files are copied again, and deleted files are removed.{' '}
                <code>node_modules</code>, <code>.venv</code> and <code>venv</code> are linked, not copied;{' '}
                <code>.git</code> and <code>target</code> are skipped.
              </li>
              <li>
                Git ignores the hidden folder, and so do the file tree and search, so you never see it.
              </li>
              <li>If there’s nothing to change, your project runs as normal.</li>
              <li>
                Only the Run pane does this. Commands typed in the terminal run your files as they are.
              </li>
            </ul>
          </section>

          <section id="words">
            <h2>Word list</h2>
            <p>
              All {total} words you can code with, across the four programming languages. Each is a single
              word with no spaces, so type it exactly as shown. Pick a programming language to see its words.
            </p>
            <div className="tabs-words">
              <Radios group="wl" items={programs} checked="py" />
              <Labels group="wl" items={programs} label="Programming language" />
              <div className="panels">
                {programs.map((p) => (
                  <div key={p.code} className={`panel wl-${p.code}`}>
                    {wordGroups.map((g) => {
                      const rows = g.words.filter((w) => w[p.code]);
                      if (!rows.length) return null;
                      return (
                        <div key={g.title} className="table-wrap">
                          <table className="doc-table words">
                            <caption>{g.title}</caption>
                            <thead>
                              <tr>
                                <th>{p.name}</th>
                                {languages.map((l) => <th key={l.code} lang={l.code}>{l.name}</th>)}
                              </tr>
                            </thead>
                            <tbody>
                              {rows.map((w) => (
                                <tr key={w[p.code] + w.local[0]}>
                                  <td><K>{w[p.code]}</K></td>
                                  {w.local.map((x, i) => <td key={languages[i].code} lang={languages[i].code}>{x}</td>)}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="limits">
            <h2>Good to know</h2>
            <ul>
              <li>
                Error messages from Python, Node and the rest are in English and show the changed code, but
                the file and line point at what you wrote.
              </li>
              <li>
                In a file with no language comment, while the editor is set to another language, a name of
                yours that matches a word in the list gets changed too. Adding the comment stops this.
              </li>
              <li>
                <b>The {nameOf('yo').name}, Hausa and Igbo words are a first draft</b> and still need
                checking by native speakers. Know a better word? Suggest it in an{' '}
                <a href="https://github.com/opolomeji/opolomeji/issues">issue on GitHub</a>.
              </li>
            </ul>
          </section>

          <aside className="doc-cta">
            <div>
              <h2>Try it</h2>
              <p>Download Ọpọlọ Méjì, open a code file and put <code>language: yo</code> at the top.</p>
              {!release.hasLanguageTranscribe && (
                <p className="cta-note">
                  Language Transcribe isn’t in version {release.version} yet: it arrives in the next release.
                </p>
              )}
            </div>
            <div className="cta-actions">
              {/* Rendered for macOS; src/main.js switches it to the visitor's system. */}
              <a className="btn btn-primary" href={downloads[0].links[0].href} data-primary-download>
                Download for {downloads[0].os}
              </a>
              <a className="cta-other" href={`${import.meta.env.BASE_URL}#download`}>Other systems and versions</a>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
