import { SKILLS } from "../data/portfolioData";
import DecryptedText from "./DecryptedText";

const skillsStyle = `
  .skills { background: var(--bg); padding: 100px 60px; }

  .skills-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
    max-width: 1100px; margin: 0 auto;
  }

  .skill-card {
    background: var(--card-bg); border: 1px solid var(--border);
    border-radius: 16px; padding: 32px;
    transition: border-color 0.3s;
  }
  .skill-card:hover { border-color: rgba(0,229,255,0.3); }
  .skill-card h3 { font-size: 1.2rem; font-weight: 800; margin-bottom: 28px; }

  .skill-bar-wrap  { margin-bottom: 18px; }
  .skill-bar-label {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 8px; font-size: 0.9rem; color: var(--white);
  }
  .skill-bar-label span:last-child {
    color: var(--gray); font-size: 0.82rem; font-family: 'Space Mono', monospace;
  }
  .skill-bar-track {
    height: 5px; background: rgba(255,255,255,0.07); border-radius: 99px; overflow: hidden;
  }
  .skill-bar-fill {
    height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, var(--cyan), #7c3aed);
    background-size: 200% 100%;
    animation: gradMove 4s ease infinite;
    transition: width 1.2s cubic-bezier(.22,1,.36,1);
  }
    .decrypted-white      { color: var(--white); }
.decrypted-cyan       { color: var(--cyan);  }
.decrypted-encrypted  { color: var(--cyan); opacity: 0.45; }

  @media (max-width: 900px) {
    .skills       { padding: 80px 24px; }
    .skills-grid  { grid-template-columns: 1fr; }
  }
`;

export default function Skills() {
  return (
    <>
      <style>{skillsStyle}</style>

      <section className="skills" id="skills">
        <p className="section-label reveal">// tech stack</p>
        <h2 className="section-title reveal">
          <DecryptedText
            text="Skills & "
            animateOn="view"
            sequential
            revealDirection="start"
            speed={100}
            maxIterations={20}
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&*"
            className="decrypted-white"
            encryptedClassName="decrypted-encrypted"
          />
          <DecryptedText
            text="Expertise"
            animateOn="view"
            sequential
            revealDirection="start"
            speed={100}
            maxIterations={20}
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&*"
            className="decrypted-cyan"
            encryptedClassName="decrypted-encrypted"
          />
        </h2>

        <div className="skills-grid">
          {Object.entries(SKILLS).map(([category, items], i) => (
            <div
              key={category}
              className="skill-card reveal"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <h3>{category}</h3>

              {items.map((skill) => (
                <div key={skill.name} className="skill-bar-wrap">
                  <div className="skill-bar-label">
                    <span>{skill.name}</span>
                    <span>{skill.pct}%</span>
                  </div>
                  <div className="skill-bar-track">
                    {/* data-pct is read by the useSkillBars hook to animate the width */}
                    <div
                      className="skill-bar-fill"
                      data-pct={skill.pct}
                      style={{ width: 0 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
