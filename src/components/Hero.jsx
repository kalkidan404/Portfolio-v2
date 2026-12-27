import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="opening" className="hero-section">
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src="/iris-engraving.webp"
          alt=""
          className="hero-bg-img"
        />
        <div className="hero-bg-scrim" />
      </div>

      <div className="container hero-inner">
        <div className="hero-topbar">
          <div className="hero-vol">
            <img src="/butterfly.svg" alt="" aria-hidden="true" />
            <span className="portfolio-quote">Talk to yourself, then deploy.</span>
          </div>
          <p className="eyebrow hero-desktop-label">PERSONAL PORTFOLIO</p>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-mobile-eyebrow">— PERSONAL PORTFOLIO</p>

            <h1 className="hero-title">
              Small details.
              <span className="hero-title-accent">Big questions.</span>
            </h1>

            <p className="hero-subtitle">
              I’m <strong>{PROFILE.name}</strong>, an Information Systems student
              drawn to thoughtful software development, full-stack systems, and
              AI/ML solutions for real-world problems.
            </p>

            <div className="hero-cta-row">
              <a href="#work" className="btn-primary">
                <span>Explore my work</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFilename}
                className="btn-secondary"
              >
                <span>Download CV</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <a href="#about" className="read-on-link">
            <span>READ ON</span>
            <span aria-hidden="true">↓</span>
          </a>
          <span className="hero-caption">Fig. 01 — Iris in flight</span>
        </div>
      </div>
    </section>
  );
}
