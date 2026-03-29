import {
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
  ChevronDownIcon,
} from "./Icons";
import TextType from "./TextType";

const heroStyle = `
  .hero {
    min-height: 100vh;
    font-size: 1.5rem;
    display: flex; align-items: center; justify-content: space-between;
    padding: 120px 60px 80px;
    gap: 60px;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background:
      radial-gradient(ellipse 60% 60% at 70% 50%, rgba(0,90,120,0.22) 0%, transparent 70%),
      radial-gradient(ellipse 40% 50% at 20% 60%, rgba(80,0,120,0.15) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero-content { flex: 1; max-width: 400px; position: relative; z-index: 2; }

  .hero-eyebrow {
    display: flex; align-items: center; gap: 12px;
    color: var(--cyan); font-family: 'Space Mono', monospace; font-size: 1rem;
    margin-bottom: 20px;
  }
  .hero-eyebrow::before {
    content: ''; display: block; width: 40px; height: 2px; background: var(--cyan);
  }

  .hero-name { font-size: clamp(3rem, 7vw, 5.5rem); font-weight: 700; line-height: 1.05; }
  .hero-name .first { color: var(--white); display: block; }
  .hero-name .last  { color: var(--cyan);  display: block; }

  .hero-desc {
    color: var(--white); font-size: 1.5rem; line-height: 1.7;
    margin: 24px 0 36px; max-width: 460px;
  }

  .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 36px; margin-top: 24px; }

  .social-icons { display: flex; gap: 12px; }
  .social-icon {
    width: 44px; height: 44px; border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.15);
    display: flex; align-items: center; justify-content: center;
    color: var(--gray); text-decoration: none;
    transition: border-color 0.2s, color 0.2s, transform 0.15s;
    cursor: pointer; background: rgba(255,255,255,0.03);
  }
  .social-icon:hover { border-color: var(--cyan); color: var(--cyan); transform: translateY(-3px); }
  .social-icon svg { width: 18px; height: 18px; }

  /* ── Hero illustration ── */
  .hero-visual {
    flex: 0 0 auto;
    width: clamp(280px, 38vw, 460px);
    position: relative; z-index: 2;
  }
  .hero-img-wrap {
    border-radius: 16px; overflow: hidden;
    border: 1px solid rgba(0,229,255,0.15);
    box-shadow: 0 0 80px rgba(0,229,255,0.12);
    aspect-ratio: 3/4; background: var(--bg2);
    display: flex; align-items: center; justify-content: center;
  }
  

  /* ── Scroll indicator ── */
  .scroll-indicator {
    position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%);
    color: var(--gray); animation: bounceScroll 2s infinite; cursor: pointer;
  }
  .scroll-indicator svg { width: 22px; height: 22px; }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .hero {
      padding: 100px 24px 70px;
      flex-direction: column; text-align: center;
    }
    .hero-content { max-width: 100%; }
    .hero-eyebrow { justify-content: center; }
    .hero-btns    { justify-content: center; }
    .social-icons { justify-content: center; }
    .hero-visual  { width: min(280px, 80vw); }
    .hero-desc    { margin-left: auto; margin-right: auto; }
  }
`;

// Floating geometric shapes data
const SHAPES = [
  { x: 60, y: 150, size: 22, rot: 30, color: "#00e5ff", op: 0.7 },
  { x: 230, y: 130, size: 18, rot: 60, color: "#00e5ff", op: 0.6 },
  { x: 50, y: 250, size: 14, rot: 45, color: "#7c3aed", op: 0.5 },
  { x: 245, y: 230, size: 20, rot: 20, color: "#00e5ff", op: 0.65 },
  { x: 80, y: 320, size: 12, rot: 70, color: "#00e5ff", op: 0.4 },
  { x: 220, y: 310, size: 16, rot: 15, color: "#7c3aed", op: 0.5 },
  { x: 40, y: 190, size: 10, rot: 50, color: "#06b6d4", op: 0.45 },
  { x: 260, y: 175, size: 13, rot: 35, color: "#06b6d4", op: 0.5 },
];

export default function Hero({ scrollTo }) {
  return (
    <>
      <style>{heroStyle}</style>

      <section className="hero" id="home">
        {/* ── Left: text content ── */}
        <div className="hero-content hero-left">
          <div className="hero-eyebrow">Hello, I'm</div>

          <h1 className="hero-name">
            <span className="first">Krish</span>
            <span className="last">Gupta</span>
          </h1>

          <p>
            <TextType
              text={["Frontend Developer", "Problem Solver", "Designer"]}
              typingSpeed={100}
              pauseDuration={1500}
              showCursor
              cursorCharacter="_"
              texts={["Frontend Developer", "Problem Solver", "Designer"]}
              deletingSpeed={60}
              variableSpeedEnabled={false}
              variableSpeedMin={60}
              variableSpeedMax={120}
              cursorBlinkDuration={0.5}
            />
          </p>

          <div className="hero-btns">
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("projects");
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
            >
              Get in Touch
            </a>
          </div>

          <div className="social-icons">
            <a
              href="https://github.com/krishGupta-026"
              target="_blank"
              className="social-icon"
              aria-label="GitHub"
            >
              {" "}
              <GitHubIcon />{" "}
            </a>
            <a
              href="https://www.linkedin.com/in/krish-gupta-aa197a300/"
              target="_blank"
              className="social-icon"
              aria-label="LinkedIn"
            >
              {" "}
              <LinkedInIcon />{" "}
            </a>
            <a href="#" className="social-icon" aria-label="Twitter">
              {" "}
              <TwitterIcon />{" "}
            </a>
          </div>
        </div>

        {/* ── Right: illustration ── */}
        <div className="hero-visual hero-right">
          <div className="hero-img-wrap">
            <img
              src="/photo.jpg"
              alt="Krish Gupta"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
                borderRadius: "16px",
              }}
            />
          </div>
        </div>

        {/* ── Scroll down cue ── */}
        <div className="scroll-indicator" onClick={() => scrollTo("about")}>
          <ChevronDownIcon />
        </div>
      </section>
    </>
  );
}
