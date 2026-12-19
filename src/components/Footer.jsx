import icon from '../assets/app-icon.svg';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <img src={icon} alt="" width="40" height="40" />
          <div>
            <b>Ọpọlọ Méjì</b>
            <span>Two brains, one codebase.</span>
          </div>
        </div>
        <nav>
          <a href="#features">Features</a>
          <a href="#download">Download</a>
          <a href="#name">About the name</a>
        </nav>
        <p className="copy">© {new Date().getFullYear()} Ọpọlọ Méjì</p>
      </div>
    </footer>
  );
}
