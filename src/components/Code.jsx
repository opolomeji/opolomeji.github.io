import { wordGroups, languages } from '../data/transcribe-words.js';

// A code block, coloured at build time with the same token colours as the editor
// mock. `lang` is the language the keywords are written in ('en' for English);
// `prog` is the programming language ('py', 'js', 'ts' or 'rs').

const english = new Set([
  ...wordGroups.flatMap((g) => g.words.flatMap((w) => [w.py, w.js, w.ts, w.rs])).filter((w) => /^\w+!?$/.test(w)),
  'void', 'unknown', 'never', 'keyof', 'protected', 'abstract', 'declare', 'namespace', 'u32',
]);
const local = Object.fromEntries(
  languages.map((l, i) => [l.code, new Set(wordGroups.flatMap((g) => g.words.map((w) => w.local[i])))]),
);

const LINE_COMMENT = { py: String.raw`#[^\n]*`, js: String.raw`\/\/[^\n]*`, ts: String.raw`\/\/[^\n]*`, rs: String.raw`\/\/[^\n]*` };
const pattern = (prog) =>
  new RegExp(
    String.raw`(${LINE_COMMENT[prog] ?? LINE_COMMENT.js})|("(?:[^"\\\n]|\\.)*"|` +
      String.raw`'(?:[^'\\\n]|\\.)*'|` + '`(?:[^`\\\\]|\\\\.)*`' + String.raw`)|(\b\d[\d_.]*\b)|([\p{L}\p{M}_$][\p{L}\p{M}\p{N}_$]*!?)`,
    'gu',
  );
const HEADER = /^(#|\/\/)\s*(language|lang)\s*[:=]/i;

function highlight(code, lang, prog) {
  const keywords = lang === 'en' ? english : local[lang] ?? english;
  const out = [];
  let last = 0;
  for (const m of code.matchAll(pattern(prog))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [text, comment, string, number, word] = m;
    const after = code.slice(m.index + text.length);
    let cls = null;
    if (comment) cls = HEADER.test(comment) ? 'tk-h' : 'tk-c';
    else if (string) cls = 'tk-s';
    else if (number) cls = 'tk-n';
    else if (word && keywords.has(word.normalize('NFC'))) cls = 'tk-k';
    else if (word && /^\s*\(/.test(after) && code[m.index - 1] !== '.') cls = 'tk-f';
    out.push(cls ? <span key={m.index} className={cls}>{text}</span> : text);
    last = m.index + text.length;
  }
  out.push(code.slice(last));
  return out;
}

export default function Code({ code, lang = 'en', prog = 'js', title }) {
  return (
    <figure className="doc-code">
      {title && <figcaption>{title}</figcaption>}
      <pre>
        <code>{highlight(code.replace(/\n$/, ''), lang, prog)}</code>
      </pre>
    </figure>
  );
}
