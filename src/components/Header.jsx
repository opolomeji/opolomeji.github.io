import logo from '../assets/logo-horizontal-dark-bg.svg';

// `current` is the page the header is on ('home' or 'language-transcribe').
export default function Header({ current = 'home' }) {
  const base = import.meta.env.BASE_URL;
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a href={current === 'home' ? '#top' : base} className="brand" aria-label="Ọpọlọ Méjì home">
          <img src={logo} alt="Ọpọlọ Méjì" height="34" />
        </a>
        <nav>
          <a href={`${base}#features`}>Features</a>
          <a
            href={`${base}language-transcribe/`}
            className="nav-doc"
            aria-current={current === 'language-transcribe' ? 'page' : undefined}
          >
            <span className="nav-long">Language </span>Transcribe
          </a>
          <a href={`${base}#name`}>About</a>
          <a href={`${base}#download`}>Download</a>
          <a href={`${base}#download`} className="btn btn-primary btn-small">Get Ọpọlọ Méjì</a>
        </nav>
      </div>
    </header>
  );
}
