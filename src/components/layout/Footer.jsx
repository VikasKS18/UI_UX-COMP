import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="sanctuary-footer">
      <div className="sanctuary-footer-inner">
        <div className="footer-top">
          <div className="footer-brand-block">
            <p className="footer-eyebrow">COGNEX UI/UX DESIGN BATTLE // PROBLEM STATEMENT 03</p>
            <h2 className="footer-title">THE LAST HUMAN LIBRARY</h2>
            <p className="footer-tagline">
              Guarding the surviving memory of literature, history, language, science, art, and cultural traditions.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer Navigation">
            <Link to="/" className="footer-link">
              The Story
            </Link>
            <Link to="/collections" className="footer-link">
              Preserved Collections
            </Link>
          </nav>
        </div>

        <div className="footer-divider" aria-hidden="true">
          <span className="footer-divider-diamond">◆</span>
        </div>

        <div className="footer-credits">
          <div className="footer-credit-item">
            <span className="footer-credit-label">TEAM NAME</span>
            <span className="footer-credit-value">PIXEL PULSE</span>
          </div>
          <div className="footer-credit-item">
            <span className="footer-credit-label">TEAM ID</span>
            <span className="footer-credit-value">TEAM-26-0036</span>
          </div>
          <div className="footer-credit-item">
            <span className="footer-credit-label">TEAM MEMBERS</span>
            <span className="footer-credit-value">Vikas K S &bull; Suhan M B</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
