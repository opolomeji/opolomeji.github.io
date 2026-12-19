import mark from '../assets/mark-dark-bg.svg';

export default function Name() {
  return (
    <section className="name" id="name">
      <div className="wrap name-row">
        <img src={mark} alt="" className="name-mark" width="220" height="208" />
        <div>
          <p className="eyebrow">The name</p>
          <h2>Ọpọlọ Méjì means “two brains”.</h2>
          <p>
            Said <i>aw-paw-law meh-jee</i>, it’s Yoruba for two minds working on one problem: you and your
            assistant, two developers pairing, or the half that writes code and the half that checks it.
          </p>
          <p>
            The two rings in the mark are the two brains. Each passes over the other once, so neither leads.
            The dot beneath is the Yoruba sub-dot from <b>Ọ</b>, the first letter of the name.
          </p>
        </div>
      </div>
    </section>
  );
}
