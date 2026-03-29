// ─── Static data for the portfolio ───────────────────────────────────────────
// Edit this file to update your projects, skills, and contact info.

export const CONTACT_INFO = [
  { key: 'email',    label: 'Email',    value: 'krishgupta026.kg@gmail.com'   },
  { key: 'phone',    label: 'Phone',    value: '+91 8699829137'   },
  { key: 'location', label: 'Location', value: 'Gurugram, India'   },
];

export const ABOUT_CARDS = [
  { key: 'exp',        num: '5+ Years',    sub: 'Professional Experience' },
  { key: 'projects',   num: '50+ Projects', sub: 'Delivered Successfully'  },
  { key: 'degree',     num: 'CS Degree',   sub: 'University of Tech'       },
  { key: 'opensource', num: 'Open Source', sub: 'Active Contributor'       },
];

export const PROJECTS = [
  {
    category: '// Freelance Web App',
    title: 'BVM Security Services', 
    desc: 'The BVM Security Services website was designed with a strong focus on user trust, clarity, and conversion-driven UX. Since security services rely heavily on credibility, the primary design goal was to create an interface that feels professional, reliable, and easy to navigate.', 
    tags: ['React.js' , 'Node.js', ], 
    image: '/bvm.jpg',
    reverse: false,
    liveUrl: "https://www.bvmsecurity.in/",
    sourceUrl: "https://github.com/krishGupta-026/bvm-security-services",
  },
  {
    category: '// Built in Hackathon: Voice Edge', 
    title: 'Voice Edge', 
    desc: 'Voice Edge is an AI-powered web application designed to help users improve their interview performance through real-time voice analysis and feedback. The core focus of the project was to create a seamless, intuitive, and engaging user experience while handling a technically complex workflow.', 
    tags: ['React.js', 'Python', 'Node.js', 'ML'], 
    reverse: true,
    image: '/voiceEdge.jpg',
    liveUrl: "https://voice-edge-xi.vercel.app/",
    sourceUrl: "https://github.com/krishGupta-026/Voice-Edge",
  },
  {
    title: "SRK Playschool",
    category: "// First Freelance Project",
    desc: "The SRK Play School website was my first freelance project, designed and developed using HTML, CSS, and JavaScript. The primary goal was to create a friendly, engaging, and easy-to-navigate interface that reflects a welcoming environment for young children and builds trust with parents.",
    tags: [ "HTML", "CSS", "Javascript"],
    reverse: false,
    image: '/srk.jpg',
    liveUrl: "https://srkschool.in/",
    sourceUrl: "https://github.com/krishGupta-026/Shree-Radha-krishna-School",
  },
];

export const SKILLS = {
  Frontend: [
    { name: 'React', pct: 95 },
    { name: 'JavaScript',      pct: 90 },
    { name: 'Tailwind CSS',    pct: 92 },
    
  ],
  'Backend and Database': [
    { name: 'Node.js',         pct: 90 },
    { name: 'Mongo DB',    pct: 92 },
  ],
  'Design': [
    { name: 'Figma',    pct: 82 },
    
  ],
};