import { useState } from 'react';

const navStyle = `
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 60px;
    background: rgba(8,13,20,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .logo {
    display: flex; align-items: center; gap: 8px;
    font-family: 'Space Mono', monospace; font-size: 1.1rem; color: var(--white);
    text-decoration: none;
  }
  .logo-icon { color: var(--cyan); font-size: 1rem; }

  .nav-links { display: flex; align-items: center; gap: 40px; }
  .nav-links a {
    color: var(--gray); text-decoration: none; font-size: 0.95rem; font-weight: 500;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--white); }

  .btn-talk {
    background: var(--cyan); color: #000; padding: 10px 22px;
    border-radius: 30px; font-weight: 700; font-size: 0.9rem;
    text-decoration: none; transition: background 0.2s, transform 0.15s;
    border: none; cursor: pointer;
  }
  .btn-talk:hover { background: var(--cyan-dim); transform: scale(1.04); }

  .hamburger {
    display: none; flex-direction: column; gap: 5px;
    cursor: pointer; background: none; border: none; padding: 4px;
  }
  .hamburger span {
    display: block; width: 24px; height: 2px;
    background: var(--white); border-radius: 2px; transition: 0.3s;
  }

  @media (max-width: 900px) {
    nav { padding: 18px 24px; }
    .nav-links { display: none; }
    .hamburger { display: flex; }
  }
`;

const NAV_LINKS = ['about', 'projects', 'skills', 'contact'];

export default function Navbar({ scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <style>{navStyle}</style>

      {/* ── Desktop nav ── */}
      <nav className="nav-animate">
        <a href="#" className="logo">
          <span className="logo-icon">&lt;/&gt;</span>
          <span>dev<strong>.folio</strong></span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((id) => (
            <a key={id} href={`#${id}`} onClick={(e) => handleNav(e, id)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
          <a href="#contact" className="btn-talk" onClick={(e) => handleNav(e, 'contact')}>
            Let's Talk
          </a>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ── Mobile overlay menu ── */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map((id) => (
          <a key={id} href={`#${id}`} onClick={(e) => handleNav(e, id)}>
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
        <a href="#contact" className="btn-talk" onClick={(e) => handleNav(e, 'contact')}>
          Let's Talk
        </a>
      </div>
    </>
  );
}