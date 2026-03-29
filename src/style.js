const style = `@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');
 
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
 
  :root {
    --bg: #080d14;
    --bg2: #0d1520;
    --bg3: #111a27;
    --cyan: #00e5ff;
    --cyan-dim: #00b8cc;
    --white: #ffffff;
    --gray: #8899aa;
    --card-bg: #0f1c2e;
    --border: rgba(0,229,255,0.12);
  }
 
  html { scroll-behavior: smooth; }
 
  body {
    background: var(--bg);
    color: var(--white);
    font-family: 'Syne', sans-serif;
    overflow-x: hidden;
  }
 
  /* ---- ANIMATIONS ---- */
  @keyframes slideDown {
    from { opacity:0; transform: translateY(-30px); }
    to   { opacity:1; transform: translateY(0); }
  }
  @keyframes slideUp {
    from { opacity:0; transform: translateY(60px); }
    to   { opacity:1; transform: translateY(0); }
  }
  @keyframes slideLeft {
    from { opacity:0; transform: translateX(60px); }
    to   { opacity:1; transform: translateX(0); }
  }
  @keyframes slideRight {
    from { opacity:0; transform: translateX(-60px); }
    to   { opacity:1; transform: translateX(0); }
  }
  @keyframes fadeIn {
    from { opacity:0; }
    to   { opacity:1; }
  }
  @keyframes bounceScroll {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(8px); }
  }
  @keyframes barFill {
    from { width: 0; }
  }
  @keyframes gradMove {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
 
  .nav-animate { animation: slideDown 0.7s cubic-bezier(.22,1,.36,1) both; }
  .hero-left   { animation: slideRight 0.9s 0.2s cubic-bezier(.22,1,.36,1) both; }
  .hero-right  { animation: slideLeft  0.9s 0.3s cubic-bezier(.22,1,.36,1) both; }
 
  /* Scroll-reveal */
  .reveal {
    opacity: 0;
    transform: translateY(48px);
    transition: opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1);
  }
  .reveal.visible {
    opacity: 1;
    transform: none;
  }
  .reveal-left {
    opacity: 0;
    transform: translateX(-48px);
    transition: opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1);
  }
  .reveal-left.visible { opacity:1; transform:none; }
  .reveal-right {
    opacity: 0;
    transform: translateX(48px);
    transition: opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1);
  }
  .reveal-right.visible { opacity:1; transform:none; }
 
  /* Stagger children */
  .stagger > *:nth-child(1) { transition-delay: 0.05s; }
  .stagger > *:nth-child(2) { transition-delay: 0.15s; }
  .stagger > *:nth-child(3) { transition-delay: 0.25s; }
  .stagger > *:nth-child(4) { transition-delay: 0.35s; }
 
  /* ---- NAV ---- */
  nav {
    position: fixed; top:0; left:0; right:0; z-index:100;
    display: flex; align-items:center; justify-content:space-between;
    padding: 20px 60px;
    background: rgba(8,13,20,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .logo {
    display:flex; align-items:center; gap:8px;
    font-family:'Space Mono',monospace; font-size:1.1rem; color:var(--white);
    text-decoration:none;
  }
  .logo-icon { color:var(--cyan); font-size:1rem; }
  .nav-links { display:flex; align-items:center; gap:40px; }
  .nav-links a {
    color:var(--gray); text-decoration:none; font-size:0.95rem; font-weight:500;
    transition: color 0.2s;
  }
  .nav-links a:hover { color:var(--white); }
  .btn-talk {
    background:var(--cyan); color:#000; padding:10px 22px;
    border-radius:30px; font-weight:700; font-size:0.9rem;
    text-decoration:none; transition: background 0.2s, transform 0.15s;
    border:none; cursor:pointer;
  }
  .btn-talk:hover { background:var(--cyan-dim); transform:scale(1.04); }
  .hamburger { display:none; flex-direction:column; gap:5px; cursor:pointer; background:none; border:none; padding:4px; }
  .hamburger span { display:block; width:24px; height:2px; background:var(--white); border-radius:2px; transition:0.3s; }
 
  /* ---- HERO ---- */
  .hero {
    min-height: 100vh;
    display: flex; align-items:center; justify-content:space-between;
    padding: 120px 60px 80px;
    gap: 40px;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content:'';
    position:absolute; top:0; left:0; right:0; bottom:0;
    background: radial-gradient(ellipse 60% 60% at 70% 50%, rgba(0,90,120,0.22) 0%, transparent 70%),
                radial-gradient(ellipse 40% 50% at 20% 60%, rgba(80,0,120,0.15) 0%, transparent 70%);
    pointer-events:none;
  }
  .hero-content { flex:1; max-width:580px; position:relative; z-index:2; }
  .hero-eyebrow {
    display:flex; align-items:center; gap:12px;
    color:var(--cyan); font-family:'Space Mono',monospace; font-size:0.9rem;
    margin-bottom:20px;
  }
  .hero-eyebrow::before {
    content:''; display:block; width:40px; height:2px; background:var(--cyan);
  }
  .hero-name { font-size:clamp(3rem,7vw,5.5rem); font-weight:800; line-height:1.05; }
  .hero-name .first { color:var(--white); display:block; }
  .hero-name .last  { color:var(--cyan);  display:block; }
  .hero-desc {
    color:var(--gray); font-size:1.05rem; line-height:1.7; margin:24px 0 36px;
    max-width:460px;
  }
  .hero-btns { display:flex; gap:16px; flex-wrap:wrap; margin-bottom:36px; }
  .btn-primary {
    background:var(--cyan); color:#000; padding:13px 28px;
    border-radius:30px; font-weight:700; font-size:0.95rem;
    text-decoration:none; border:none; cursor:pointer;
    transition: background 0.2s, transform 0.15s;
  }
  .btn-primary:hover { background:var(--cyan-dim); transform:scale(1.04); }
  .btn-secondary {
    background:transparent; color:var(--white); padding:12px 28px;
    border-radius:30px; font-weight:600; font-size:0.95rem;
    text-decoration:none; border:2px solid rgba(255,255,255,0.25); cursor:pointer;
    transition: border-color 0.2s, transform 0.15s;
  }
  .btn-secondary:hover { border-color:var(--white); transform:scale(1.04); }
  .social-icons { display:flex; gap:12px; }
  .social-icon {
    width:44px; height:44px; border-radius:12px;
    border:1px solid rgba(255,255,255,0.15);
    display:flex; align-items:center; justify-content:center;
    color:var(--gray); text-decoration:none;
    transition: border-color 0.2s, color 0.2s, transform 0.15s;
    cursor:pointer; background:rgba(255,255,255,0.03);
  }
  .social-icon:hover { border-color:var(--cyan); color:var(--cyan); transform:translateY(-3px); }
  .social-icon svg { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
 
  .hero-visual {
    flex:0 0 auto; width:clamp(280px,38vw,460px);
    position:relative; z-index:2;
  }
  .hero-img-wrap {
    border-radius:16px; overflow:hidden;
    border:1px solid rgba(0,229,255,0.15);
    box-shadow: 0 0 80px rgba(0,229,255,0.12);
    aspect-ratio: 3/4; background:var(--bg2);
    display:flex; align-items:center; justify-content:center;
  }
  .hero-img-inner {
    width:100%; height:100%; object-fit:cover;
    display:flex; align-items:center; justify-content:center;
  }
  /* SVG illustration for hero (tech dev silhouette substitute) */
  .hero-svg-wrap {
    width:100%; height:100%; display:flex; align-items:center; justify-content:center;
    background: radial-gradient(ellipse 80% 80% at 50% 60%, rgba(0,100,160,0.4) 0%, transparent 70%);
  }
 
  .scroll-indicator {
    position:absolute; bottom:32px; left:50%; transform:translateX(-50%);
    color:var(--gray); animation: bounceScroll 2s infinite;
    cursor:pointer;
  }
  .scroll-indicator svg { width:22px; height:22px; stroke:var(--gray); fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
 
  /* ---- SECTION COMMON ---- */
  section { padding:100px 60px; }
  .section-label {
    text-align:center; font-family:'Space Mono',monospace; font-size:0.85rem;
    color:var(--cyan); margin-bottom:16px; letter-spacing:0.05em;
  }
  .section-title {
    text-align:center; font-size:clamp(2rem,4vw,3rem); font-weight:800;
    margin-bottom:60px; line-height:1.15;
  }
  .section-title .accent { color:var(--cyan); }
 
  /* ---- ABOUT ---- */
  .about { background:var(--bg); }
  .about-grid {
    display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:start;
    max-width:1100px; margin:0 auto;
  }
  .about-text p { color:var(--gray); line-height:1.8; font-size:1rem; margin-bottom:20px; }
  .about-text p span { color:var(--cyan); font-weight:600; }
  .about-cards { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .about-card {
    background:var(--card-bg); border:1px solid var(--border);
    border-radius:16px; padding:28px 24px;
    transition:border-color 0.3s, transform 0.3s;
  }
  .about-card:hover { border-color:var(--cyan); transform:translateY(-4px); }
  .about-card-icon {
    width:44px; height:44px; border-radius:10px;
    background:rgba(0,229,255,0.1); border:1px solid rgba(0,229,255,0.2);
    display:flex; align-items:center; justify-content:center; margin-bottom:16px;
    color:var(--cyan);
  }
  .about-card-icon svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
  .about-card h3 { font-size:1.3rem; font-weight:800; color:var(--white); margin-bottom:4px; }
  .about-card p { font-size:0.85rem; color:var(--gray); }
 
  /* ---- PROJECTS ---- */
  .projects { background:var(--bg2); }
  .project-item {
    display:grid; grid-template-columns:1fr 1fr; gap:60px;
    align-items:center; max-width:1100px; margin:0 auto 80px;
  }
  .project-item.reverse { direction:rtl; }
  .project-item.reverse > * { direction:ltr; }
  .project-img {
    border-radius:16px; overflow:hidden;
    border:1px solid rgba(255,255,255,0.08);
    background:var(--bg3);
    aspect-ratio:16/10;
    display:flex; align-items:center; justify-content:center;
  }
  .project-img-inner {
    width:100%; height:100%; padding:20px;
    display:flex; align-items:center; justify-content:center;
  }
  .project-category {
    font-family:'Space Mono',monospace; font-size:0.8rem; color:var(--cyan);
    margin-bottom:12px; letter-spacing:0.05em;
  }
  .project-title { font-size:clamp(1.4rem,2.5vw,2rem); font-weight:800; margin-bottom:16px; }
  .project-desc { color:var(--gray); line-height:1.7; font-size:0.97rem; margin-bottom:20px; }
  .project-tags { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:24px; }
  .tag {
    background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12);
    color:var(--gray); padding:5px 14px; border-radius:20px; font-size:0.82rem;
    font-family:'Space Mono',monospace;
  }
  .project-links { display:flex; gap:24px; }
  .project-link {
    display:flex; align-items:center; gap:7px; color:var(--cyan);
    text-decoration:none; font-size:0.9rem; font-weight:600;
    transition:opacity 0.2s;
  }
  .project-link:hover { opacity:0.75; }
  .project-link svg { width:16px; height:16px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .project-link.source { color:var(--gray); }
 
  /* Mock dashboard SVG */
  .mock-dashboard {
    width:100%; height:100%; background:var(--bg);
    border-radius:8px; padding:12px; font-family:'Space Mono',monospace;
    font-size:9px; color:var(--gray);
  }
 
  /* ---- SKILLS ---- */
  .skills { background:var(--bg); }
  .skills-grid {
    display:grid; grid-template-columns:repeat(3,1fr); gap:24px;
    max-width:1100px; margin:0 auto;
  }
  .skill-card {
    background:var(--card-bg); border:1px solid var(--border);
    border-radius:16px; padding:32px;
    transition:border-color 0.3s;
  }
  .skill-card:hover { border-color:rgba(0,229,255,0.3); }
  .skill-card h3 { font-size:1.2rem; font-weight:800; margin-bottom:28px; }
  .skill-bar-wrap { margin-bottom:18px; }
  .skill-bar-label {
    display:flex; justify-content:space-between; align-items:center;
    margin-bottom:8px; font-size:0.9rem; color:var(--white);
  }
  .skill-bar-label span:last-child { color:var(--gray); font-size:0.82rem; font-family:'Space Mono',monospace; }
  .skill-bar-track {
    height:5px; background:rgba(255,255,255,0.07); border-radius:99px; overflow:hidden;
  }
  .skill-bar-fill {
    height:100%; border-radius:99px;
    background: linear-gradient(90deg, var(--cyan), #7c3aed);
    background-size:200% 100%;
    animation: gradMove 4s ease infinite;
    transition: width 1.2s cubic-bezier(.22,1,.36,1);
  }
  .skill-bar-fill.animated { /* controlled via JS */ }
 
  /* ---- CONTACT ---- */
  .contact { background:var(--bg2); }
  .contact-inner { max-width:1000px; margin:0 auto; display:grid; grid-template-columns:1fr 1.8fr; gap:60px; align-items:start; }
  .contact-info { display:flex; flex-direction:column; gap:20px; }
  .contact-item { display:flex; align-items:center; gap:16px; }
  .contact-icon {
    width:48px; height:48px; border-radius:12px; flex-shrink:0;
    background:rgba(0,229,255,0.08); border:1px solid rgba(0,229,255,0.2);
    display:flex; align-items:center; justify-content:center; color:var(--cyan);
  }
  .contact-icon svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
  .contact-item-label { font-size:0.8rem; color:var(--gray); margin-bottom:3px; }
  .contact-item-val  { font-weight:700; color:var(--white); font-size:0.97rem; }
  .contact-form { background:var(--card-bg); border:1px solid var(--border); border-radius:20px; padding:36px; }
  .form-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px; }
  .form-group { display:flex; flex-direction:column; gap:8px; margin-bottom:16px; }
  .form-group label { font-size:0.85rem; color:var(--gray); }
  .form-group input, .form-group textarea {
    background:var(--bg3); border:1px solid rgba(255,255,255,0.1);
    color:var(--white); border-radius:10px; padding:13px 16px; font-size:0.92rem;
    font-family:'Syne',sans-serif; outline:none; resize:none;
    transition:border-color 0.2s;
  }
  .form-group input:focus, .form-group textarea:focus { border-color:var(--cyan); }
  .form-group input::placeholder, .form-group textarea::placeholder { color:rgba(255,255,255,0.2); }
  .form-group textarea { min-height:130px; }
  .btn-send {
    width:100%; background:var(--cyan); color:#000; border:none;
    padding:15px; border-radius:10px; font-weight:800; font-size:1rem;
    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:9px;
    font-family:'Syne',sans-serif; transition:background 0.2s, transform 0.15s;
  }
  .btn-send:hover { background:var(--cyan-dim); transform:scale(1.02); }
  .btn-send svg { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
 
  /* ---- FOOTER ---- */
  footer {
    background:var(--bg); border-top:1px solid var(--border);
    padding:24px 60px; text-align:center; color:var(--gray); font-size:0.85rem;
  }
 
  /* ---- MOBILE NAV ---- */
  .mobile-menu {
    display:none;
    position:fixed; top:0; left:0; right:0; bottom:0; z-index:99;
    background:var(--bg); flex-direction:column; align-items:center; justify-content:center;
    gap:36px;
  }
  .mobile-menu.open { display:flex; }
  .mobile-menu a {
    font-size:1.8rem; font-weight:800; color:var(--white); text-decoration:none;
    transition:color 0.2s;
  }
  .mobile-menu a:hover { color:var(--cyan); }
  .mobile-close {
    position:absolute; top:24px; right:24px; background:none; border:none;
    color:var(--white); font-size:2rem; cursor:pointer;
  }
 
  /* ---- RESPONSIVE ---- */
  @media(max-width:900px) {
    nav { padding:18px 24px; }
    .nav-links { display:none; }
    .hamburger { display:flex; }
    section { padding:80px 24px; }
    .hero { padding:100px 24px 70px; flex-direction:column; text-align:center; }
    .hero-content { max-width:100%; }
    .hero-eyebrow { justify-content:center; }
    .hero-btns { justify-content:center; }
    .social-icons { justify-content:center; }
    .hero-visual { width:min(280px,80vw); }
    .hero-desc { margin-left:auto; margin-right:auto; }
    .about-grid { grid-template-columns:1fr; gap:40px; }
    .about-cards { grid-template-columns:1fr 1fr; }
    .project-item { grid-template-columns:1fr; gap:30px; }
    .project-item.reverse { direction:ltr; }
    .skills-grid { grid-template-columns:1fr; }
    .contact-inner { grid-template-columns:1fr; }
    .form-row { grid-template-columns:1fr; }
    footer { padding:20px 24px; }
  }
  @media(max-width:500px) {
    .about-cards { grid-template-columns:1fr; }
    .hero-name { font-size:2.8rem; }
  }`;
export default style;