import { BriefcaseIcon, ZapIcon, GraduationIcon, HeartIcon } from "./Icons";
import { ABOUT_CARDS } from "../data/portfolioData";
import ScrambledText from "./ScrambledText";

const aboutStyle = `
  .about { background: var(--bg); padding: 100px 60px; text-align: center;   }

  .about-grid {
    font-family: 'Syne', sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--white);
  text-align: center;
  }

  .about-text p {
    color: var(--gray); line-height: 1.8; font-size: 1rem; margin-bottom: 20px; justify-content: center; align-items: center;text-align: center;
  }
  .about-text p span { color: var(--cyan); font-weight: 600; text-align: center; }

 
 

  @media (max-width: 900px) {
    .about { padding: 80px 24px; }
    .about-grid  { grid-template-columns: 1fr; gap: 40px; }
    .about-cards { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 500px) {
    .about-cards { grid-template-columns: 1fr; }
  }
`;

// Map data keys to icon components
const ICON_MAP = {
  exp: <BriefcaseIcon />,
  projects: <ZapIcon />,
  degree: <GraduationIcon />,
  opensource: <HeartIcon />,
};

export default function About() {
  return (
    <>
      <style>{aboutStyle}</style>

      <section className="about" id="about">
        <p className="section-label reveal">// About me</p>
        <ScrambledText
          className="section-title reveal"
          radius={120}
          duration={1.2}
          speed={0.5}
          scrambleChars=".:"
        >
          Passionate about building  things that live  on the internet
        </ScrambledText>

        <div className="about-grid">
          {/* ── Bio text ── */}
          <div className="about-text reveal-left">
            <p>
              I'm a <span>Frontend developer</span> based in India with a
              passion for building clean, performant, and user-friendly web
              applications. I specialize in modern JavaScript frameworks and
              cloud-native architectures.
            </p>
            <p>
              When I'm not coding, you'll find me contributing to{" "}
              <span>open-source projects</span>, solving problems, or
              experimenting with new technologies. I believe in continuous
              learning and sharing knowledge with the developer community.
            </p>
            <p>
              I've worked as a freelancer and enterprise clients alike, helping
              them transform ideas into <span>scalable digital products</span>.
              My approach combines technical excellence with a keen eye for
              design.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
