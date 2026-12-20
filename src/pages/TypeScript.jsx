import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Code from '../components/Code.jsx';
import { languages, wordGroups } from '../data/typescript-words.js';
import { examples } from '../data/typescript-examples.js';

const output = {
  yo: 'Àpapọ̀: ₦2000',
  ha: 'Total: ₦2000',
  ig: 'Total: ₦2000',
  zh: 'Total: ₦2000',
  ru: 'Total: ₦2000',
};

const accepted = {
  yo: ['yo', 'yoruba', 'Yorùbá'],
  ha: ['ha', 'hausa'],
  ig: ['ig', 'igbo', 'Asụsụ'],
  zh: ['zh', 'chinese', '中文'],
  ru: ['ru', 'russian', 'Русский'],
};

const contents = [
  ['start', 'Get started'],
  ['example', 'An example'],
  ['header', 'The language header'],
  ['rules', 'What gets translated'],
  ['running', 'How running works'],
  ['words', 'Word list'],
  ['limits', 'Limits'],
];

function K({ children }) {
  return <code className="kw">{children}</code>;
}

export default function TypeScriptPage() {
  return (
    <>
      <Header current="typescript" />
      <main className="doc">
        <section className="doc-hero" id="top">
          <div className="wrap">
            <p className="eyebrow">Language guide · TypeScript</p>
            <h1>Write TypeScript in Yorùbá, Hausa, Igbo, Chinese or Russian.</h1>
            <p className="lede">
              In Ọpọlọ Méjì you can write TypeScript’s keywords in your own language. When you run the
              code from the Run pane, the IDE translates the keywords back to TypeScript, runs the result,
              and points any errors at the lines you wrote.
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
                <b>Create a TypeScript file.</b> Files ending in <code>.ts</code>, <code>.tsx</code>,{' '}
                <code>.mts</code> or <code>.cts</code> are translated.
              </li>
              <li>
                <b>Name its language in the first three lines</b>, as a comment:
                <Code code="// language: yo" />
              </li>
              <li>
                <b>Write the keywords in that language.</b> Your own names, strings and comments stay
                exactly as you write them, in any language.
              </li>
              <li>
                <b>Run it from the Run pane.</b> Type the command you would normally use, for example{' '}
                <code>npx tsx main.ts</code>, and press Enter. The IDE translates the project and then
                runs the command.
              </li>
            </ol>
          </section>

          <section id="example">
            <h2>An example</h2>
            <p>
              The same program in each language. On the left is what you write; on the right is the
              TypeScript the IDE runs. Each pair here was produced by the IDE’s translator, then
              type-checked and run.
            </p>
            <div className="lang-tabs">
              {languages.map((l, i) => (
                <input
                  key={l.code}
                  type="radio"
                  name="example-lang"
                  id={`ex-${l.code}`}
                  className={`tab-input tab-${l.code}`}
                  defaultChecked={i === 0}
                />
              ))}
              <div className="tab-labels" role="tablist">
                {languages.map((l) => (
                  <label key={l.code} htmlFor={`ex-${l.code}`} className={`tab-label tab-${l.code}`}>
                    {l.name}
                  </label>
                ))}
              </div>
              {languages.map((l) => (
                <div key={l.code} className={`tab-panel tab-${l.code}`}>
                  <div className="compare">
                    <Code code={examples[l.code].source} lang={l.code} title={`You write (${l.english})`} />
                    <Code code={examples[l.code].output} title="What runs (TypeScript)" />
                  </div>
                  <p className="run-output">
                    <span className="prompt">Output</span> {output[l.code]}
                  </p>
                </div>
              ))}
            </div>
            <p className="note-text">
              In the Yorùbá version the names (<code>Ọjà</code>, <code>owó</code>, <code>àpò</code>) are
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
                  <tr>
                    <th>Language</th>
                    <th>Header</th>
                    <th>Also accepted</th>
                  </tr>
                </thead>
                <tbody>
                  {languages.map((l) => (
                    <tr key={l.code}>
                      <td>{l.name}{l.name !== l.english && <span className="muted"> · {l.english}</span>}</td>
                      <td><code>// language: {l.code}</code></td>
                      <td>{accepted[l.code].slice(1).map((a, i) => <span key={a}>{i > 0 && ', '}<code>{a}</code></span>)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>English</td>
                    <td><code>// language: en</code></td>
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
                <b><code>// language: en</code></b> keeps a file exactly as written. Add it to English
                files when the IDE is set to another language.
              </li>
            </ul>
          </section>

          <section id="rules">
            <h2>What gets translated</h2>
            <div className="two-col">
              <div>
                <h3>Translated</h3>
                <ul>
                  <li>The keywords and built-ins in the <a href="#words">word list</a>.</li>
                  <li>Code inside <code>{'${…}'}</code> in template strings.</li>
                  <li>
                    Words however their marks are typed: <code>ọ</code> as one character or as{' '}
                    <code>o</code> plus a combining dot gives the same word.
                  </li>
                </ul>
              </div>
              <div>
                <h3>Left as written</h3>
                <ul>
                  <li>Strings, template text, comments, numbers and regular expressions.</li>
                  <li>Names you choose: variables, functions, types, properties.</li>
                  <li>
                    Any name after a dot, so <code>o.iye</code> or <code>items.length</code> never
                    change.
                  </li>
                  <li>
                    TypeScript keywords that aren’t in the list, such as <K>void</K>, <K>unknown</K>,{' '}
                    <K>keyof</K> and <K>protected</K>: write those in English.
                  </li>
                </ul>
              </div>
            </div>
            <p>
              Types and their objects have different words. In Yorùbá, <code>ìkọ̀wé</code> is the type{' '}
              <K>string</K> and <code>ọ̀rọ̀</code> is the <K>String</K> object; <code>bùlíànì</code> is{' '}
              <K>boolean</K> and <code>ìdájọ́</code> is <K>Boolean</K>. One word can also stand for more
              than one: <code>tẹ̀jáde</code> becomes <K>console.log</K>.
            </p>
          </section>

          <section id="running">
            <h2>How running works</h2>
            <ol className="steps">
              <li>
                When you start a command from the Run pane, the IDE copies your project into a hidden
                folder, <code>.alcatrace-build/</code>, with each translated file’s keywords in English.
              </li>
              <li>The command runs in that folder, so <code>tsc</code>, <code>tsx</code> and Node see plain TypeScript.</li>
              <li>
                File paths in the output are changed back to your project’s. Lines never move, so line
                numbers in errors match your file.
              </li>
            </ol>
            <ul>
              <li>
                Later runs only rewrite files that changed, and remove files you deleted.{' '}
                <code>node_modules</code> is linked, not copied; <code>.git</code> is left out.
              </li>
              <li>
                The folder has its own <code>.gitignore</code>, so there is nothing to commit, and the file
                tree and search skip it.
              </li>
              <li>A project with nothing to translate runs in place, as usual.</li>
              <li>
                Only the Run pane translates. A command typed in the terminal runs your files as written,
                which TypeScript can’t read.
              </li>
            </ul>
          </section>

          <section id="words">
            <h2>Word list</h2>
            <p>
              Every word TypeScript can be written with, {wordGroups.reduce((n, g) => n + g.words.length, 0)}{' '}
              in all. Each is a single word with no spaces, so write it as shown.
            </p>
            {wordGroups.map((g) => (
              <div key={g.title} className="table-wrap">
                <table className="doc-table words">
                  <caption>{g.title}</caption>
                  <thead>
                    <tr>
                      <th>TypeScript</th>
                      {languages.map((l) => (
                        <th key={l.code} lang={l.code}>{l.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {g.words.map(([ts, ...local]) => (
                      <tr key={ts}>
                        <td><K>{ts}</K></td>
                        {local.map((w, i) => (
                          <td key={languages[i].code} lang={languages[i].code}>{w}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </section>

          <section id="limits">
            <h2>Limits</h2>
            <ul>
              <li>
                Messages from <code>tsc</code> and Node are in English, and the code they quote is the
                translated TypeScript. The file and line point at what you wrote.
              </li>
              <li>
                In a file with no header, while the IDE is set to another language, a name of yours that
                matches a word in the list is translated too. A header avoids it.
              </li>
              <li>
                <b>The Yorùbá, Hausa and Igbo words are a first draft</b> and need checking by native
                speakers. Suggest a better word in an{' '}
                <a href="https://github.com/opolomeji/opolomeji/issues">issue on GitHub</a>.
              </li>
            </ul>
          </section>

          <aside className="doc-cta">
            <div>
              <h2>Try it</h2>
              <p>Download Ọpọlọ Méjì, open a <code>.ts</code> file and add <code>// language: yo</code>.</p>
            </div>
            <a className="btn btn-primary" href={`${import.meta.env.BASE_URL}#download`}>Download</a>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
