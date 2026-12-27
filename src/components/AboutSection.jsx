import { ABOUT_COPY, PROFILE } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <article className="gazette-card">
          <div className="gazette-meta-bar">
            <span>VOL. 01 · ISSUE 01</span>
            <span>AN INDEPENDENT PORTFOLIO GAZETTE</span>
            <span>01 / ABOUT ME</span>
          </div>

          <div className="gazette-masthead">
            <img src="/butterfly.svg" alt="" aria-hidden="true" />
            <h2>The Quiet Gazette</h2>
            <img src="/butterfly.svg" alt="" aria-hidden="true" />
          </div>

          <div className="gazette-body">
            <figure style={{ margin: 0 }}>
              <div className="gazette-photo-frame">
                <img
                  src="/about-photo.jpg"
                  alt={`Portrait of ${PROFILE.name}`}
                  className="gazette-photo"
                />
              </div>
              <figcaption className="gazette-photo-caption">
                <span>FIG. 01 / STUDIO PORTRAIT</span>
                <span>PHOTOGRAPH</span>
              </figcaption>
            </figure>

            <div className="gazette-article">
              <p className="eyebrow">{ABOUT_COPY.eyebrow}</p>
              <h3>{ABOUT_COPY.heading}</h3>

              <div className="gazette-text">
                {ABOUT_COPY.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? "gazette-dropcap" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="gazette-signoff">{ABOUT_COPY.signoff}</p>
            </div>
          </div>

          <div className="gazette-footer-bar">
            <span>SOFTWARE · AI &amp; ML · SYSTEM DESIGN</span>
            <span>PAGE 01</span>
          </div>
        </article>
      </div>
    </section>
  );
}
