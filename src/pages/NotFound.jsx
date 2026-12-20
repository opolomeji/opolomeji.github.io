import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export default function NotFoundPage() {
  const base = import.meta.env.BASE_URL;
  return (
    <>
      <Header current="not-found" />
      <main className="doc not-found">
        <section className="doc-hero" id="top">
          <div className="wrap">
            <p className="eyebrow">404</p>
            <h1>This page isn’t here.</h1>
            <p className="lede">
              It may have moved, or the link has a typo. Try the <a href={base}>home page</a>, the{' '}
              <a href={`${base}features`}>features</a> or the <a href={`${base}download`}>downloads</a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
