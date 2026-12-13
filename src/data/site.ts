export const site = {
  name: 'Jyothi Prajith',
  specialization: 'Systems Software · Rust · C · Linux · Developer Tools',
  title: 'Jyothi Prajith — Systems Software, Rust & Linux',
  description:
    'Jyothi Prajith is a Computer Science undergraduate focused on systems software, Rust, C, Linux, operating systems and developer tooling. Explore projects, engineering experience and open-source work.',
};

export const links = [
  { label: 'GitHub', href: 'https://github.com/jyothiprajith1323' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jyothi-prajith-72006635b/' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0009-3260-4451' },
];

export const nav = [
  { label: 'Work', href: '/projects/' },
  { label: 'About', href: '/about/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
];

export const experience = {
  company: 'CraftLanee',
  role: 'Systems Engineer',
  dates: 'August 2026 – Present',
  start: '2026-08',
  summary:
    'Contributing across application architecture, backend and database implementation, AWS infrastructure, Android development and deployment workflows within a startup engineering team. Supporting the translation of product requirements into technical implementation plans and coordinating changes across application and infrastructure layers.',
  contributions: [
    'System architecture discussions and implementation planning for school ERP products.',
    'Backend development, plus database implementation and operations.',
    'AWS infrastructure, CI/CD and deployment workflows.',
    'Android application development.',
    'Engineering coordination across application and infrastructure changes.',
  ],
  domains: ['System architecture', 'Backend', 'Databases', 'AWS', 'Android', 'DevOps', 'CI/CD'],
};

export const education = {
  school: 'Geethanjali Institute of Science and Technology',
  degree: 'B.Tech, Computer Science and Engineering',
  dates: '2025 – 2029 (expected August 2029)',
  place: 'Nellore, Andhra Pradesh, India',
};

export const award = {
  title: 'Jury’s Choice Award — CodeSprint 2026',
  detail: 'An eight-hour national-level hackathon hosted at Audisankara.',
};

export const skills = [
  {
    group: 'Primary focus',
    items: [
      'Rust',
      'C',
      'Linux',
      'Systems programming',
      'Operating-system fundamentals',
      'Developer tooling',
    ],
  },
  {
    group: 'Systems technologies',
    items: [
      'Processes and threads',
      'Memory management fundamentals',
      'Filesystems',
      'Pseudo-terminals',
      'WebAssembly',
      'Terminal interfaces',
      'Language Server Protocol',
    ],
  },
  { group: 'Supporting languages', items: ['Python', 'Java', 'SQL'] },
  {
    group: 'Infrastructure (applied)',
    items: [
      'AWS',
      'Git',
      'GitHub',
      'CI/CD',
      'Backend development',
      'Android development',
      'Databases',
      'DevOps',
    ],
  },
  {
    group: 'Security',
    items: [
      'Cybersecurity fundamentals',
      'OSINT',
      'Networking fundamentals',
      'Secure software engineering concepts',
    ],
  },
];

const hr = (name: string, date: string, id: string) => ({
  name,
  issuer: 'HackerRank',
  date,
  url: `https://www.hackerrank.com/certificates/${id}`,
});

export const certificates = [
  hr('Problem Solving (Intermediate)', 'Sep 2026', '8cc1c4eea034'),
  hr('SQL (Advanced)', 'Sep 2026', 'e0650926cab5'),
  hr('SQL (Intermediate)', 'Sep 2026', '4d8d52e9fd48'),
  hr('SQL (Basic)', 'May 2026', '7230851a115b'),
  hr('Problem Solving (Basic)', 'May 2026', '84a3164e56c7'),
  hr('Python (Basic)', 'Apr 2025', '969cad87d3c6'),
  hr('C# (Basic)', 'Sep 2026', 'eb1f45a8809e'),
  { name: 'OSINT: Open-Source Intelligence', issuer: 'Udemy', date: 'Feb 2025' },
  {
    name: 'Kali Linux: Start Your Ethical Hacking Career with Kali',
    issuer: 'Udemy',
    date: 'Feb 2025',
  },
];
