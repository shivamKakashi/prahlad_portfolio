// Edit this file to update the site content. Both layouts read from it.
export const profile = {
  name: 'Prahlad Nishad',
  role: 'Full Stack Developer',
  location: 'Lucknow, India',
  email: 'prahald2898@gmail.com',
  phone: '+91-8303360242',
  github: 'https://github.com/prahlad122',
  githubHandle: 'prahlad122',
  linkedin: 'https://www.linkedin.com/', // TODO: put your LinkedIn profile URL here
  leetcode: 'https://leetcode.com/', // TODO: put your LeetCode profile URL here
  resume: '/Prahlad_resume.pdf',
  summary:
    'I build scalable web applications with JavaScript, React, Node.js and Express. I design RESTful APIs, work with MongoDB and SQL, and like solving problems with data structures and algorithms.',
};

export const stats = [
  { value: '8.62', label: 'B.Tech CGPA' },
  { value: '15+', label: 'Public repos' },
  { value: '3', label: 'Certifications' },
];

export const experience = [
  {
    company: 'Human Intelligence Labs',
    short: 'HI Labs',
    role: 'SDE Intern',
    period: 'Jun 2026 – Jul 2026',
    place: 'Lucknow',
    summary: 'Built React interfaces and Node.js REST APIs, and joined frontend and backend services in a remote team.',
    points: [
      'Built dynamic web applications with React.js, improving UI responsiveness.',
      'Designed and developed RESTful APIs with Node.js and Express.js.',
      'Integrated frontend and backend services with a remote team.',
    ],
    stack: ['React', 'Node.js', 'Express', 'REST'],
  },
];

export const education = [
  { school: 'Babu Banarasi Das University', detail: 'B.Tech, Computer Science · CGPA 8.62', period: '2022 – 2026' },
  { school: 'SDJIC, Azamgarh', detail: 'Class XII · 77.8%', period: '2020' },
  { school: 'SDJIC, Azamgarh', detail: 'Class X · 89.83%', period: '2018' },
];

export const certifications = [
  { title: 'Full Stack Web Development', by: 'Apna College', date: 'May 2025' },
  { title: 'MongoDB for Students', by: 'MongoDB University', date: 'Sep 2025' },
  { title: 'Generative AI', by: 'Outskill', date: 'Dec 2025' },
];

// The "Journey" panel tabs in layout 1.
export const journey = [
  {
    tab: 'HI Labs',
    title: 'SDE Intern',
    sub: 'Human Intelligence Labs · Jun – Jul 2026',
    points: experience[0].points,
    chips: experience[0].stack,
  },
  {
    tab: 'BBDU',
    title: 'B.Tech, Computer Science',
    sub: 'Babu Banarasi Das University · 2022 – 2026',
    points: ['CGPA 8.62', 'Class XII, SDJIC Azamgarh: 77.8% (2020)', 'Class X, SDJIC Azamgarh: 89.83% (2018)'],
    chips: ['Java', 'C', 'SQL', 'DSA'],
  },
  {
    tab: 'Certificates',
    title: 'Certifications',
    sub: 'Three completed in 2025',
    points: certifications.map((c) => `${c.title}, ${c.by} (${c.date})`),
    chips: ['MERN', 'MongoDB', 'GenAI'],
  },
];

export const skillGroups = [
  { group: 'Frontend', items: ['React.js', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Bootstrap', 'React Router', 'Axios'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'bcrypt', 'MVC'] },
  { group: 'Data', items: ['MongoDB', 'Mongoose', 'MongoDB Atlas', 'SQL'] },
  { group: 'Languages', items: ['JavaScript', 'Java', 'C', 'SQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Thunder Client', 'VS Code'] },
];

// Flat list for the scrolling skills strip.
export const skills = [...new Set(skillGroups.flatMap((g) => g.items))];

// `art` picks the illustration on the layout 2 project cards:
// pins, dash, trail, chat, cards or bill.
export const projects = [
  {
    title: 'Smart Municipal Complaint System',
    tag: 'AI · MERN',
    tagline: 'Citizens report a problem; AI sorts it to the right department.',
    desc: 'Complaints filed as text, image or GPS location are classified automatically with the OpenAI API, with fallback logic. Role-based JWT auth with admin and user dashboards.',
    stack: ['React', 'Node', 'Express', 'MongoDB', 'OpenAI'],
    code: 'https://github.com/prahlad122/Smart-complaints-classification-system-for-municipal-corporation',
    live: 'https://smart-complaints-classification-sys.vercel.app',
    art: 'pins',
  },
  {
    title: 'Inventory & Billing System',
    tag: 'MERN · Auth',
    tagline: 'Stock, taxes and bills in one place, behind role-based access.',
    desc: 'Manages categories, taxes, items and billing transactions. Cookie-based JWT auth, role-based access and soft delete in MongoDB.',
    stack: ['React', 'Express', 'MongoDB Atlas', 'Bootstrap'],
    code: 'https://github.com/prahlad122/Inventory_management_system',
    art: 'bill',
  },
  {
    title: 'Motova',
    tag: 'TypeScript',
    tagline: 'A TypeScript web app deployed on Vercel.',
    desc: 'A TypeScript web app deployed on Vercel.',
    stack: ['TypeScript', 'React'],
    code: 'https://github.com/prahlad122/motova',
    live: 'https://motova-fronted.vercel.app/',
    art: 'trail',
  },
  {
    title: 'TVV · Visionary Voice',
    tag: 'JavaScript',
    tagline: 'A JavaScript web app deployed on Vercel.',
    desc: 'A JavaScript web app deployed on Vercel.',
    stack: ['JavaScript', 'React'],
    code: 'https://github.com/prahlad122/TVV_visionary_voice',
    live: 'https://tvv-visionary-voice.vercel.app',
    art: 'chat',
  },
  {
    title: 'Taskify',
    tag: 'MERN',
    tagline: 'Plan tasks, move them along, get them done.',
    desc: 'Full-stack task management app built on the MERN stack.',
    stack: ['React', 'Node', 'Express', 'MongoDB'],
    code: 'https://github.com/prahlad122/Taskify',
    art: 'dash',
  },
  {
    title: 'Team Management Auth',
    tag: 'TypeScript',
    tagline: 'Teams, members and sign-in, written in TypeScript.',
    desc: 'Team management with authentication, written in TypeScript.',
    stack: ['TypeScript', 'Auth'],
    code: 'https://github.com/prahlad122/Team_management_auth',
    art: 'cards',
  },
];

// The three projects shown on the pinned "work up close" panel in layout 2.
export const featured = [projects[0], projects[1], projects[4]];

// Smaller repos for the "On GitHub" panel in layout 1.
// TODO: check these one-line descriptions; GitHub has none for these repos.
export const moreRepos = [
  { title: 'React Weather App', desc: 'Weather lookup built with React.', lang: 'JavaScript', code: 'https://github.com/prahlad122/React_weatherApp' },
  { title: 'Airbnb', desc: 'Airbnb-style listings app.', lang: 'JavaScript', code: 'https://github.com/prahlad122/Airbnb' },
  { title: 'Live Streaming Website', desc: 'A live streaming website.', lang: 'Web', code: 'https://github.com/prahlad122/Live_streaming_website' },
  { title: 'LeetCode Solutions', desc: 'My solutions to LeetCode problems.', lang: 'JavaScript', code: 'https://github.com/prahlad122/leetcode-solutions' },
  { title: 'Simple Astrology App', desc: 'A small astrology app.', lang: 'JavaScript', code: 'https://github.com/prahlad122/Simple_Astrology_App' },
  { title: 'Bootstrap Dashboard', desc: 'Dashboard layout built with Bootstrap.', lang: 'HTML', code: 'https://github.com/prahlad122/Bootstrap_Dashboard' },
];

export const faq = [
  {
    q: 'What are you looking for?',
    a: 'A full-time full stack role where I can ship real features end to end. I am based in Lucknow and happy to work on-site or remotely.',
  },
  {
    q: 'What is your main stack?',
    a: 'The MERN stack: React on the front, Node.js and Express for REST APIs, and MongoDB with Mongoose for data. I also write SQL, Java and C.',
  },
  {
    q: 'What did you do at Human Intelligence Labs?',
    a: 'As an SDE intern I built React interfaces, designed REST APIs with Node.js and Express, and integrated frontend and backend services with a remote team.',
  },
  {
    q: 'Where did you study?',
    a: 'B.Tech in Computer Science at Babu Banarasi Das University, Lucknow (2022 – 2026), with a CGPA of 8.62.',
  },
];
