import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Code from '../components/Code.jsx';
import { languages, programs, wordGroups } from '../data/transcribe-words.js';
import { examples } from '../data/transcribe-examples.js';
import { downloads, release } from '../config.js';

const contents = [
  ['start', 'Get started'],
  ['supported', 'Supported languages'],
  ['examples', 'Examples'],
  ['header', 'The language header'],
  ['rules', 'What gets transcribed'],
  ['running', 'How running works'],
  ['words', 'Word list'],
  ['limits', 'Limits'],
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
            <h1>Program in Yorùbá, Hausa, Igbo, Chinese or Russian.</h1>
            <p className="lede">
              Language Transcribe lets you write Python, JavaScript, TypeScript and Rust with keywords in
              your own language. When you run the code from the Run pane, Ọpọlọ Méjì transcribes the
              keywords back to English, runs the result, and points any errors at the lines you wrote.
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
                <b>Open or create a code file</b> in Python, JavaScript, TypeScript or Rust.
              </li>
              <li>
                <b>Name its language in the first three lines</b>, as a comment. In Python:
                <Code code="# language: yo" prog="py" />
                In JavaScript, TypeScript and Rust:
                <Code code="// language: yo" />
              </li>
              <li>
                <b>Write the keywords in that language.</b> Your own names, strings and comments stay
                exactly as you write them, in any language.
              </li>
              <li>
                <b>Run it from the Run pane.</b> Type the command you would normally use, such as{' '}
                <code>python3 main.py</code>, <code>node main.js</code> or <code>cargo run</code>, and press
                Enter. The IDE transcribes the project and then runs the command.
              </li>
            </ol>
          </section>

          <section id="supported">
            <h2>Supported languages</h2>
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
                    <tr><th>Language</th><th>Files</th><th>Header</th></tr>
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
              The same small program, adding up a shopping cart, in every combination. Pick a language and
              a programming language: on the left is what you write; on the right is what the IDE runs.
              Each pair here was produced by the IDE’s own transcriber, then compiled or run.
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
              In the Yorùbá versions the names (<code>ọjà</code>, <code>owó</code>, <code>àpò</code>) are
              Yoruba too; in the others they are English. Either works: only keywords change.
            </p>
          </section>

          <section id="header">
            <h2>The language header</h2>
            <p>
              A comment in the first three lines of a file names its language. Upper or lower case,{' '}
              <code>language</code> or <code>lang</code>, and <code>:</code> or <code>=</code> all work:
            </p>
            <Code code={'// language: yo\n// lang = Yorùbá'} />
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th>Language</th><th>Header</th><th>Also accepted</th></tr>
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
                <b>No header:</b> the file is read in the IDE’s display language, set in{' '}
                <i>Settings → Language → Display Language</i>.
              </li>
              <li>
                <b><code>language: en</code></b> keeps a file exactly as written. Add it to English files when
                the IDE is set to another language.
              </li>
            </ul>
          </section>

          <section id="rules">
            <h2>What gets transcribed</h2>
            <div className="two-col">
              <div>
                <h3>Transcribed</h3>
                <ul>
                  <li>The keywords and built-ins in the <a href="#words">word list</a>.</li>
                  <li>
                    Code inside Python f-strings (<code>{'{…}'}</code>) and JavaScript or TypeScript
                    template strings (<code>{'${…}'}</code>).
                  </li>
                  <li>
                    Words however their marks are typed: <code>ọ</code> as one character or as{' '}
                    <code>o</code> plus a combining dot gives the same word.
                  </li>
                </ul>
              </div>
              <div>
                <h3>Left as written</h3>
                <ul>
                  <li>Strings, comments, numbers, regular expressions, Rust raw strings, chars and lifetimes.</li>
                  <li>Names you choose: variables, functions, types, properties.</li>
                  <li>
                    Any name after a dot, so <code>o.iye</code> or <code>items.length</code> never change.
                  </li>
                  <li>Keywords that aren’t in the list: write those in English.</li>
                </ul>
              </div>
            </div>
            <p>
              One word means the same idea in every programming language, in that language’s own form.{' '}
              <code>tẹ̀jáde</code> becomes <K>print</K> in Python, <K>console.log</K> in JavaScript and
              TypeScript, and <K>println!</K> in Rust; <code>iṣẹ́</code> becomes <K>def</K>,{' '}
              <K>function</K> or <K>fn</K>; <code>àti</code> becomes <K>and</K> or <K>&amp;&amp;</K>.
            </p>
          </section>

          <section id="running">
            <h2>How running works</h2>
            <ol className="steps">
              <li>
                When you start a command from the Run pane, the IDE copies your project into a hidden
                folder, <code>.alcatrace-build/</code>, with each file written in another language
                transcribed to English.
              </li>
              <li>The command runs in that folder, so Python, Node, <code>tsc</code> and Cargo see ordinary code.</li>
              <li>
                File paths in the output are changed back to your project’s. Lines never move, so line
                numbers in errors match your file.
              </li>
            </ol>
            <ul>
              <li>
                Later runs only rewrite files that changed, and remove files you deleted.{' '}
                <code>node_modules</code>, <code>.venv</code> and <code>venv</code> are linked, not copied;{' '}
                <code>.git</code> and <code>target</code> are left out.
              </li>
              <li>
                The folder has its own <code>.gitignore</code>, so there is nothing to commit, and the file
                tree and search skip it.
              </li>
              <li>A project with nothing to transcribe runs in place, as usual.</li>
              <li>
                Only the Run pane transcribes. A command typed in the terminal runs your files as written.
              </li>
            </ul>
          </section>

          <section id="words">
            <h2>Word list</h2>
            <p>
              Every word code can be written with: {total} ideas across the four programming languages.
              Each word is a single word with no spaces, so write it as shown. Pick a programming language
              to see its words.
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
            <h2>Limits</h2>
            <ul>
              <li>
                Messages from compilers and interpreters are in English, and the code they quote is the
                transcribed code. The file and line point at what you wrote.
              </li>
              <li>
                In a file with no header, while the IDE is set to another language, a name of yours that
                matches a word in the list is transcribed too. A header avoids it.
              </li>
              <li>
                <b>The {nameOf('yo').name}, Hausa and Igbo words are a first draft</b> and need checking by
                native speakers. Suggest a better word in an{' '}
                <a href="https://github.com/opolomeji/opolomeji/issues">issue on GitHub</a>.
              </li>
            </ul>
          </section>

          <aside className="doc-cta">
            <div>
              <h2>Try it</h2>
              <p>Download Ọpọlọ Méjì, open a code file and add <code>language: yo</code> at the top.</p>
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
