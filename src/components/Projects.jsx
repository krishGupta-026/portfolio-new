import { ExternalLinkIcon, SourceIcon } from "./Icons";
import { PROJECTS } from "../data/portfolioData";
import Shuffle from "./Shuffle";

const projectsStyle = `
  .projects { background: var(--bg2); padding: 100px 60px; }

  .project-item {
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px;
    align-items: center; max-width: 1100px; margin: 0 auto 80px;
  }
  .project-item.reverse          { direction: rtl; }
  .project-item.reverse > *      { direction: ltr; }

  .project-img {
    border-radius: 16px; overflow: hidden;
    border: 1px solid rgba(255,255,255,0.08);
    background: var(--bg3); aspect-ratio: 16/10;
    display: flex; align-items: center; justify-content: center;
  }
  .project-img-inner { width: 100%; height: 100%; padding: 20px; display: flex; align-items: center; justify-content: center; }

  .project-category {
    font-family: 'Space Mono', monospace; font-size: 0.8rem;
    color: var(--cyan); margin-bottom: 12px; letter-spacing: 0.05em;
  }
  .project-title { font-size: clamp(1.4rem, 2.5vw, 2rem); font-weight: 800; margin-bottom: 16px; }
  .project-desc  { color: var(--gray); line-height: 1.7; font-size: 0.97rem; margin-bottom: 20px; }

  .project-tags  { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; align-items: center; justify-content: center; }
  .tag {
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
    color: var(--gray); padding: 5px 14px; border-radius: 20px;
    font-size: 0.82rem; font-family: 'Space Mono', monospace;
  }

  .project-links { display: flex; gap: 24px; }
  .project-link {
    display: flex; align-items: center; gap: 7px;
    color: var(--cyan); text-decoration: none; font-size: 0.9rem; font-weight: 600;
    transition: opacity 0.2s;
  }
  .project-link:hover { opacity: 0.75; }
  .project-link svg { width: 16px; height: 16px; }
  .project-link.source { color: var(--gray); }

  .shuffle-parent {
  font-family: 'Syne', sans-serif !important;
  font-size: inherit !important;
  font-weight: 800 !important;
  text-transform: none !important;
  line-height: 1.15 !important;
}

  @media (max-width: 900px) {
    .projects { padding: 80px 24px; }
    .project-item         { grid-template-columns: 1fr; gap: 30px; }
    .project-item.reverse { direction: ltr; }
  }
`;

export default function Projects() {
  return (
    <>
      <style>{projectsStyle}</style>

      <section className="projects" id="projects">
        <p className="section-label reveal">// featured work</p>
        <h2
          className="section-title reveal"
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: "0.3em",
            flexWrap: "wrap",
          }}
        >
          <Shuffle
            text="Projects I've"
            tag="span"
            shuffleDirection="down"
            duration={0.4}
            animationMode="evenodd"
            shuffleTimes={2}
            stagger={0.03}
            triggerOnce={true}
            triggerOnHover={true}
            threshold={0.2}
            style={{
              color: "var(--white)",
              fontSize: "inherit",
              fontFamily: "inherit",
              fontWeight: 800,
            }}
          />
          <Shuffle
            text="built"
            tag="span"
            shuffleDirection="down"
            duration={0.4}
            animationMode="evenodd"
            shuffleTimes={2}
            stagger={0.03}
            triggerOnce={true}
            triggerOnHover={true}
            threshold={0.2}
            style={{
              color: "var(--cyan)",
              fontSize: "inherit",
              fontFamily: "inherit",
              fontWeight: 800,
            }}
          />
        </h2>

        {PROJECTS.map((project, i) => (
          <div
            key={project.title}
            className={`project-item ${project.reverse ? "reverse" : ""}`}
          >
            {/* ── Preview image / mock ── */}
            <div
              className={`project-img ${
                project.reverse ? "reveal-right" : "reveal-left"
              }`}
            >
              <div className="project-img-inner">
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
              </div>
            </div>

            {/* ── Project details ── */}
            <div className={project.reverse ? "reveal-left" : "reveal-right"}>
              <p className="project-category">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  <ExternalLinkIcon /> Live Demo
                </a>
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link source"
                >
                  <SourceIcon /> Source
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
