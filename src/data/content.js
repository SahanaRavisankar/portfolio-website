// All page text and links live here.
export const name = 'Sahana Ravisankar';
export const tagline = 'Software Development Engineer · Bengaluru · type a command or tap one';
export const level = '01';

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const contact = {
  email: 'sahana.ravisankar04@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sahana-ravisankar-4ba8ab27a/' },
    { label: 'GitHub', href: 'https://github.com/SahanaRavisankar' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Sahana_Ravisankar/' },
  ],
};

// Served straight from src/Resume_Coverletter; keep these file names when you update them.
const doc = (title, pdf, word) => ({
  title,
  files: [
    { format: 'PDF', href: pdf.href },
    { format: 'Word', href: word.href },
  ],
});

export const downloads = [
  doc(
    'Resume',
    new URL('../Resume_Coverletter/SAHANA RAVISANKAR_CV_FS.pdf', import.meta.url),
    new URL('../Resume_Coverletter/SAHANA RAVISANKAR_CV_Final.docx', import.meta.url),
  ),
  doc(
    'Cover Letter',
    new URL('../Resume_Coverletter/SAHANA RAVISANKAR_CL_FS.pdf', import.meta.url),
    new URL('../Resume_Coverletter/SAHANA RAVISANKAR_CL_Final.docx', import.meta.url),
  ),
];

export const replies = {
  whoami: `${name}\nFull stack and backend engineer who builds scalable services, APIs and real-time pipelines.\nClass: Software Development Engineer   Base: Bengaluru, India`,
  skills: 'Inventory: Golang, React.js, TypeScript, Java, Couchbase\nOpening inventory...',
  work: 'Quest log: Couchbase, Wayground (formerly Quizizz)\nOpening quest log...',
  about: 'Education: B.Tech CSE, VIT (2026)\nResearch: Patent filed in Federated Meta-Reinforcement Learning\nOpening character sheet...',
  resume: 'Resume and cover letter, PDF or Word.\nOpening loot chest...',
  contact: `Email: ${contact.email}\nOpening multiplayer lobby...`,
  help: 'Commands: whoami, skills, work, about, resume, contact, clear',
};

export const about = {
  story: 'Software engineer with 1+ year of professional and internship experience in full stack development.',
  degree: 'B.Tech, Computer Science & Engineering',
  college: 'Vellore Institute of Technology (VIT) · 2026 · CGPA 9.0/10.0',
  focus: ['Full Stack', 'Backend', 'Distributed Systems'],
  outside: [
    'Reading thriller books',
    'Recommending good books',
    'Writing books',
    'Cats',
    'Drawing & painting',
    'Swimming',
    'Randomly imagining things',
  ],
};

export const quests = [
  {
    status: 'Completed',
    title: 'Software Engineer, Full Stack @ Couchbase',
    meta: 'Jan 2026 – Nov 2026',
    logo: 'couchbase',
    points: [
      'Built Agent Memory for Couchbase Capella end to end: REST APIs and React.js/TypeScript interfaces.',
      'Delivered OIDC integration and AWR report generation across Couchbase Server releases.',
      'Designed a real-time event delivery pipeline with Server-Sent Events and Golang server-side fan-out, cutting server polling by 99.7% (360,000 to 1,200 polls per hour across 10 pods).',
      'Used AI-DLC workflows to reduce delivery time by up to 40%.',
    ],
  },
  {
    status: 'Completed',
    title: 'Software Engineer Intern @ Wayground (formerly Quizizz)',
    meta: 'May 2025 – Jul 2025 · Bangalore',
    logo: 'wayground',
    points: [
      'Migrated search from client-side to server-side rendering to improve performance.',
      'Moved about 10 pages from the Vue.js Options API to the Composition API.',
      'Resolved about 25–30 production bugs and instrumentation errors, verified with unit and integration tests.',
    ],
  },
  {
    status: 'Patent filed',
    title: 'Federated Meta-RL for Traffic Signal Control',
    meta: 'Adaptive and privacy-preserving, simulated in SUMO',
    points: ['Application number: 202641082856', 'Reduced simulated traffic waiting time by 90.2% and congestion by 99.6%.'],
  },
];

export const inventory = [
  { title: 'Main weapons', items: ['Golang', 'Java', 'JavaScript', 'TypeScript', 'React.js'] },
  { title: 'Toolbelt', items: ['Couchbase', 'Couchbase Capella', 'NoSQL', 'REST APIs', 'AWS', 'Git'] },
  { title: 'Power-ups', items: ['AI-DLC', 'Claude Code', 'MCP', 'System Design', 'Data Structures', 'Algorithms'] },
  { title: 'Soft skills', items: ['Communication', 'Collaboration', 'Problem-solving', 'Analytical thinking', 'Adaptability'] },
];
