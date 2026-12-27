import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/butterfly.svg" alt="" aria-hidden="true" />
            <div>
              <p className="footer-name">{PROFILE.name}</p>
              <p className="footer-tagline portfolio-quote">
                Talk to yourself, then deploy.
              </p>
            </div>
          </div>

          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href="#opening">Back to top ↑</a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 {PROFILE.name.toUpperCase()} · THE QUIET STACK
        </div>
      </div>
    </footer>
  );
}
