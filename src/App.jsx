import './styles/global.css';
import DotGrid from './components/DotGrid'; 
import Navbar  from './components/Navbar';
import Hero    from './components/Hero';
import About   from './components/About';
import Projects from './components/Projects';
import Skills  from './components/Skills';
import Contact from './components/Contact';

import { useScrollReveal, useSkillBars } from './hooks/useAnimations';

export default function App() {
  // Register scroll-based animation observers on mount
  useScrollReveal();
  useSkillBars();

  // Smooth-scroll helper passed down to nav + hero
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <div style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
      }}>
        <DotGrid
          dotSize={5}
          gap={15}
          baseColor="#0d1f2d"
          activeColor="#00e5ff"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
      </div>
      <Navbar   scrollTo={scrollTo} />
      <Hero     scrollTo={scrollTo} />
      <About    />
      <Projects />
      <Skills   />
      <Contact  />
      <footer>
        <p>© 2026 Krish Gupta · Built with React &amp; passion ✦</p>
      </footer>
    </>
  );
}