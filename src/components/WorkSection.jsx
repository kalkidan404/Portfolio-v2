import { useState } from "react";
import {
  ASSISTANT_PROMPTS,
  PROFILE,
  PROJECTS,
} from "../data/portfolioData";
import { generateAssistantResponse } from "../knowledge/assistantEngine";

function EnvelopeSneakPeek({ projectId }) {
  if (projectId === "tera") {
    return (
      <div className="sneak sneak-tera">
        <div className="sneak-bar">
          <span className="sneak-logo">Tera</span>
          <span className="sneak-pill">Queue Live</span>
        </div>
        <p className="sneak-headline">Find a service.</p>
        <div className="sneak-tera-search">
          <span>Search banks, clinics, offices…</span>
        </div>
        <div className="sneak-tera-ticket">
          <span>Est. wait: 8 min</span>
          <span className="sneak-tera-btn">Join queue</span>
        </div>
      </div>
    );
  }

  if (projectId === "hobbyhouse") {
    return (
      <div className="sneak sneak-hobby">
        <div className="sneak-bar">
          <span className="sneak-logo">Hobbyroom</span>
          <span className="sneak-muted">Spaces</span>
        </div>
        <p className="sneak-headline">Make things. Grow together.</p>
        <div className="sneak-hobby-cards">
          <span>Ceramics · 12</span>
          <span>Sketchbook · 8</span>
        </div>
        <div className="sneak-heatmap" aria-hidden="true">
          <i className="h0" /><i className="h1" /><i className="h2" /><i className="h1" />
          <i className="h2" /><i className="h3" /><i className="h2" /><i className="h1" />
        </div>
      </div>
    );
  }

  if (projectId === "campus-business-hub") {
    return (
      <div className="sneak sneak-campus">
        <div className="sneak-campus-mast">
          <span>Campus Business Hub</span>
          <span>AAU 4 Kilo</span>
        </div>
        <div className="sneak-campus-body">
          <div className="sneak-campus-pills">
            <span>Food</span>
            <span>Fashion</span>
            <span>Tutoring</span>
          </div>
          <div className="sneak-campus-card">
            <strong>Student-owned listings</strong>
            <small>Browse · Book · Review</small>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "makingvillage") {
    return (
      <div className="sneak sneak-kindred">
        <div className="sneak-bar">
          <span className="sneak-logo">Kindred</span>
          <span className="sneak-muted">Discover</span>
        </div>
        <div className="sneak-kindred-band">
          <p className="sneak-headline">Good things happen together.</p>
          <span className="sneak-kindred-cta">Explore activities</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sneak sneak-treehouse">
      <div className="sneak-bar">
        <span className="sneak-logo">Treehouse</span>
        <span className="sneak-tree-badge">Library</span>
      </div>
      <p className="sneak-headline">Share books locally.</p>
      <div className="sneak-bookshelf">
        <span className="book b1">Borrow</span>
        <span className="book b2">Swap</span>
        <span className="book b3">Clubs</span>
        <span className="book b4">Read</span>
      </div>
    </div>
  );
}

export default function WorkSection() {
  const [openProjectId, setOpenProjectId] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [activePrompt, setActivePrompt] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: `Hi, I’m ${PROFILE.shortName}’s studio stand-in. Pick a topic below or ask a question about her background, education, skills, or projects.`,
    },
  ]);

  const toggleProject = (id) => {
    setOpenProjectId((prev) => (prev === id ? null : id));
  };

  const askAssistant = (text, promptId = null) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (promptId) setActivePrompt(promptId);

    const { reply, sources } = generateAssistantResponse(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      { sender: "bot", text: reply, sources },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    askAssistant(inputValue);
    setInputValue("");
  };

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="eyebrow">02 — THE WORK ARCHIVE</p>
            <h2 className="section-heading">Letters from my desk.</h2>
          </div>
        </div>

        <div className="envelopes-grid">
          {PROJECTS.map((project) => {
            const isOpen = openProjectId === project.id;
            return (
              <div
                key={project.id}
                className={`envelope-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="envelope-trigger"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isOpen}
                  style={{
                    "--env-body": project.envelopeColors.body,
                    "--env-flap": project.envelopeColors.flap,
                    "--env-seal": project.envelopeColors.seal,
                  }}
                >
                  <div className="envelope-visual">
                    <div className="envelope-back-flap" />
                    <div className="envelope-interior" />
                    <div className="envelope-pocket-clip">
                      <div className="envelope-letter-peek">
                        <EnvelopeSneakPeek projectId={project.id} />
                      </div>
                    </div>
                    <div className="envelope-front-pocket">
                      <div className="envelope-fold-left" />
                      <div className="envelope-fold-right" />
                      <div className="envelope-fold-bottom" />
                    </div>
                    <div className="envelope-wax-seal" aria-hidden="true">
                      <img src="/butterfly.svg" alt="" />
                    </div>
                  </div>

                  <div className="envelope-caption-row">
                    <div>
                      <p className="eyebrow">
                        {project.index} / {project.category}
                      </p>
                      <h3 className="envelope-title">{project.title}</h3>
                    </div>
                    <span className="envelope-toggle-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="envelope-letter-expanded">
                    <div className="letter-topbar">
                      <span className="eyebrow">
                        LETTER {project.index} / {project.category}
                      </span>
                      <button
                        type="button"
                        className="letter-close-btn"
                        onClick={() => setOpenProjectId(null)}
                        aria-label={`Close ${project.title} details`}
                      >
                        ×
                      </button>
                    </div>

                    <h4 className="letter-heading">{project.title}</h4>
                    <p className="letter-description">{project.description}</p>

                    <p className="letter-problem">
                      <strong>Problem addressed:</strong> {project.problem}
                    </p>

                    <ul className="letter-features">
                      {project.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>

                    <div className="letter-stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="letter-links">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live Website <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="work-bottom-row">
          <p className="archive-note">A small archive, still growing.</p>

          <aside className="assistant-card" aria-label="Portfolio AI assistant">
            <div className="assistant-header-card">
              <div className="assistant-avatar-box">
                <img
                  src="/assistant-3d.jpg"
                  alt="3D studio assistant character"
                  className="assistant-avatar-img"
                />
              </div>

              <div className="assistant-intro-col">
                <p className="eyebrow">FROM THE STUDIO</p>
                <h3 className="assistant-title">Meet my little stand-in.</h3>
                <div className="assistant-toggle-row">
                  <button
                    type="button"
                    className="assistant-action-link"
                    onClick={() => setChatOpen((prev) => !prev)}
                  >
                    <span>{chatOpen ? "Hide conversation" : "Say hello"}</span>
                    <span aria-hidden="true">{chatOpen ? "−" : "↗"}</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="icon-circle-btn assistant-mobile-plus"
                onClick={() => setChatOpen((prev) => !prev)}
                aria-expanded={chatOpen}
                aria-label={chatOpen ? "Close assistant" : "Open assistant"}
              >
                {chatOpen ? "−" : "+"}
              </button>
            </div>

            {chatOpen && (
              <div className="assistant-chat-panel">
                <div className="assistant-chat-topbar">
                  <span className="eyebrow">PORTFOLIO ASSISTANT · LOCAL GUIDE</span>
                  <button
                    type="button"
                    className="assistant-close-btn"
                    onClick={() => setChatOpen(false)}
                    aria-label="Close conversation"
                  >
                    ×
                  </button>
                </div>

                <div className="assistant-prompt-chips">
                  {ASSISTANT_PROMPTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`prompt-chip ${
                        activePrompt === item.id ? "active" : ""
                      }`}
                      onClick={() => askAssistant(item.label, item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="assistant-messages">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`chat-bubble ${msg.sender}`}>
                      <span>{msg.text}</span>
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="chat-sources">
                          {msg.sources.map((src, sIdx) =>
                            src.url ? (
                              <a
                                key={sIdx}
                                href={src.url}
                                target={src.url.startsWith("http") ? "_blank" : undefined}
                                rel={src.url.startsWith("http") ? "noreferrer" : undefined}
                                className="chat-source-link"
                              >
                                Source: {src.label} ↗
                              </a>
                            ) : (
                              <span key={sIdx} className="chat-source-tag">
                                Source: {src.label}
                              </span>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <form className="assistant-input-form" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    className="assistant-input"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask a question…"
                    aria-label="Ask the portfolio assistant a question"
                  />
                  <button
                    type="submit"
                    className="assistant-send-btn"
                    aria-label="Send question"
                  >
                    →
                  </button>
                </form>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
