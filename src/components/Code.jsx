import { wordGroups, languages } from '../data/typescript-words.js';

// A code block, coloured at build time with the same token colours as the editor
// mock. `lang` is the language the keywords are written in ('en' for TypeScript).

const tsKeywords = new Set([
  ...wordGroups.flatMap((g) => g.words.map((w) => w[0])),
  'void', 'unknown', 'never', 'keyof', 'protected', 'abstract', 'declare', 'namespace',
]);
const localKeywords = Object.fromEntries(
  languages.map((l, i) => [l.code, new Set(wordGroups.flatMap((g) => g.words.map((w) => w[i + 1])))]),
);

const TOKEN =
  /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d[\d_.]*\b)|([\p{L}\p{M}_$][\p{L}\p{M}\p{N}_$]*)/gu;

function highlight(code, lang) {
  const keywords = lang === 'en' ? tsKeywords : localKeywords[lang] ?? tsKeywords;
  const out = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [text, comment, string, number, word] = m;
    const after = code.slice(m.index + text.length);
    let cls = null;
    if (comment) cls = /^\/\/\s*(language|lang)\s*[:=]/i.test(comment) ? 'tk-h' : 'tk-c';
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

export default function Code({ code, lang = 'en', title }) {
  return (
    <figure className="doc-code">
      {title && <figcaption>{title}</figcaption>}
      <pre>
        <code>{highlight(code.replace(/\n$/, ''), lang)}</code>
      </pre>
    </figure>
  );
}
