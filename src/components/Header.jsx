import logo from '../assets/logo-horizontal-dark-bg.svg';

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a href="#top" className="brand" aria-label="Ọpọlọ Méjì home">
          <img src={logo} alt="Ọpọlọ Méjì" height="34" />
        </a>
        <nav>
          <a href="#features">Features</a>
          <a href="#name">About</a>
          <a href="#download">Download</a>
          <a href="#download" className="btn btn-primary btn-small">Get Ọpọlọ Méjì</a>
        </nav>
      </div>
    </header>
  );
}
