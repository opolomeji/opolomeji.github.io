// A static mock of the editor window, drawn in HTML so it stays crisp at any size.
const k = (t) => <span className="tk-k">{t}</span>;
const f = (t) => <span className="tk-f">{t}</span>;
const s = (t) => <span className="tk-s">{t}</span>;
const c = (t) => <span className="tk-c">{t}</span>;
const n = (t) => <span className="tk-n">{t}</span>;

const lines = [
  <>{c('// cart.js: totals for the checkout page')}</>,
  <>{k('export function')} {f('cartTotal')}(items, coupon) {'{'}</>,
  <>{'  '}{k('const')} subtotal = items.{f('reduce')}(</>,
  <>{'    '}(sum, item) {k('=>')} sum + item.price * item.qty,</>,
  <>{'    '}{n('0')}</>,
  <>{'  '});</>,
  <>{'  '}{k('if')} (!coupon) {k('return')} subtotal;</>,
  <>{'  '}{k('const')} off = subtotal * coupon.percent / {n('100')};</>,
  <>{'  '}{k('return')} Math.{f('max')}({n('0')}, subtotal - off);</>,
  <>{'}'}</>,
  <></>,
  <>{k('export const')} currency = {s("'NGN'")};</>,
];

export default function EditorPreview() {
  return (
    <div className="editor" role="img" aria-label="The Ọpọlọ Méjì editor: code on the left, the assistant's review on the right">
      <div className="editor-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="editor-title">cart.js — shop</span>
      </div>
      <div className="editor-body">
        <aside className="tree">
          <p className="tree-head">SHOP</p>
          <p>▾ src</p>
          <p className="active">&nbsp;&nbsp;cart.js</p>
          <p>&nbsp;&nbsp;checkout.js</p>
          <p>&nbsp;&nbsp;prices.js</p>
          <p>▸ tests</p>
          <p>package.json</p>
        </aside>
        <div className="code">
          <div className="tabs">
            <span className="tab active">cart.js</span>
            <span className="tab">checkout.js</span>
          </div>
          <pre>
            {lines.map((l, i) => (
              <div key={i} className={`line${i === 8 ? ' hl' : ''}`}>
                <span className="ln">{i + 1}</span>
                <code>{l}{i === 8 && <span className="caret" />}</code>
              </div>
            ))}
          </pre>
        </div>
        <aside className="second">
          <p className="second-head">
            <span className="pip" /> Second brain
          </p>
          <div className="note">
            <b>Line 8</b>
            <p>A coupon over 100% would make the total negative. You clamp it with <code>Math.max</code> on line 9, nice.</p>
          </div>
          <div className="note">
            <b>Missing test</b>
            <p>No test covers an empty cart with a coupon. Want me to add one to <code>tests/cart.test.js</code>?</p>
            <div className="note-actions">
              <span className="chip yes">Add test</span>
              <span className="chip">Skip</span>
            </div>
          </div>
        </aside>
      </div>
      <div className="status">
        <span>Ln 9, Col 42</span>
        <span>JavaScript</span>
        <span className="status-pair"><span className="pip" /> Paired · 2 notes</span>
      </div>
    </div>
  );
}
