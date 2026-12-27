import { COMMUNITY } from "../data/portfolioData";

export default function CommunitySection() {
  return (
    <section className="community-section" aria-label="Athena Nexus community">
      <div className="container">
        <div className="athena-banner">
          <div>
            <p className="eyebrow athena-eyebrow">
              04 / {COMMUNITY.title}
            </p>
            <span className="athena-role-badge">{COMMUNITY.role}</span>

            <h2 className="athena-heading">
              {COMMUNITY.headlineStart}{" "}
              <em>{COMMUNITY.headlineAccent}</em>
            </h2>

            <p className="athena-description">{COMMUNITY.description}</p>

            <a href="#contact" className="athena-cta">
              <span>{COMMUNITY.ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="athena-crest-wrap" aria-hidden="true">
            <div className="athena-rings">
              <span className="athena-monogram">A</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
