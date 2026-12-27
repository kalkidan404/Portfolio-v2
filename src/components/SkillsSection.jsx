import { SKILL_GROUPS } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">03 — THE TOOLKIT</p>
            <h2 className="section-heading">Tools of the trade.</h2>
          </div>
          <p className="section-subcopy">
            A working inventory of the languages, frameworks, and tools I use to
            design, build, and test software and ML systems.
          </p>
        </div>

        {/* Desktop Layout: 2-column grid of bordered chips */}
        <div className="skills-grid-desktop">
          {SKILL_GROUPS.map((group) => (
            <div key={group.index} className="skill-group-card">
              <p className="eyebrow">{group.index}</p>
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skill-chips-wrap">
                {group.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Layout: vertical index list with middot separators */}
        <div className="skills-inline-mobile">
          {SKILL_GROUPS.map((group) => (
            <div key={group.index} className="skill-mobile-row">
              <h3>{group.title}</h3>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
