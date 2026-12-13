export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'AI & Systems' | 'Mobile & Geo' | 'Full-Stack Web' | 'Hackathon';
  year: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  accentColor: string;
  architectureNote: string;
  metrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Leadership';
  summary: string;
  bullets: string[];
  projectLink?: { label: string; url: string };
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  name: 'Sebin Joseph',
  firstName: 'SEBIN',
  lastName: 'JOSEPH',
  monogram: 'SJ',
  tagline: 'Full-Stack Web, Mobile & Multi-Agent LLM Engineer',
  heroStatement:
    'Architecting resilient full-stack systems, intelligent mobile companions, and verified multi-agent AI.',
  summary:
    'Final-year Computer Science Engineering student (Semester 8) with a CGPA of 7.60/10, passionate about full-stack web and mobile application development. Experienced in building scalable applications using React Native, React.js, Node.js, Express.js, Supabase, and modern web technologies. Currently building AXIOM, a final year project on multi-agent LLM reasoning and verification.',
  email: 'josephsebin012@gmail.com',
  phone: '+91-8075875280',
  github: 'https://github.com/sebinjoseph005',
  githubHandle: 'github.com/sebinjoseph005',
  linkedin: 'https://linkedin.com/in/sebin-joseph-594370286',
  linkedinHandle: 'linkedin.com/in/sebin-joseph-594370286',
  location: 'Palai, Kerala · India',
  college: "St. Joseph's College of Engineering & Technology, Palai",
  university: 'KTU University',
  degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
  cgpa: '7.60 / 10',
  semester: 'Semester 8',
  graduation: 'June 2027',
  languages: ['English', 'Hindi', 'Malayalam'],
};

export const HERO_METRICS = [
  { label: 'B.Tech CSE (Sem 8)', value: '7.60', suffix: '/10 CGPA' },
  { label: 'YIP Kerala (K-DISC)', value: 'AXIOM', suffix: ' SELECTED' },
  { label: 'AXIOM Test Suites', value: '06', suffix: '/6 PASS' },
  { label: 'Expected Grad', value: '2027', suffix: ' JUN' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'geosensing',
    role: 'Web Development Intern',
    organization: 'GeoSensing and Imaging Consultancy',
    period: '3-Month Internship',
    type: 'Internship',
    summary:
      'Engineered a production-ready full-stack e-commerce platform for premium automobile spare parts alongside multiple client web initiatives.',
    bullets: [
      'Designed and developed a complete full-stack e-commerce platform for premium automobile spare parts (AutoKraft).',
      'Built frontend and backend modules for product management, inventory, orders, and customer interactions.',
      'Implemented responsive interfaces and scalable application architecture.',
      'Collaborated on delivering a production-ready web application deployed on Vercel.',
      'Contributed to multiple additional web development projects during the internship period.',
    ],
    projectLink: {
      label: 'autokraft.vercel.app',
      url: 'https://autokraft.vercel.app',
    },
  },
  {
    id: 'pals',
    role: 'PALS Student Representative',
    organization: 'Pan IIT Alumni Leadership Series (PALS)',
    period: 'Campus Leadership',
    type: 'Leadership',
    summary:
      'Represented the institution within the Pan IIT Alumni Leadership Series, bridging student innovators and IIT alumni mentors.',
    bullets: [
      'Represented the college in the PALS leadership and innovation program.',
      'Acted as liaison between students and program coordinators.',
      'Promoted student engagement in entrepreneurship, technology, and professional development.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'axiom',
    index: '01',
    title: 'AXIOM',
    subtitle: 'Multi-Agent Framework for Structured LLM Reasoning',
    category: 'AI & Systems',
    year: '2026',
    status: 'Final Year Project · Team of 4 · YIP K-DISC Selected',
    summary:
      'A role-specialized multi-agent verification architecture (Analyst, Generator, Critic) governed by a deterministic controller that executes verification tools and targeted revisions to eliminate unsupported claims and constraint violations. Selected for YIP – Young Innovators Programme Kerala (K-DISC).',
    highlights: [
      'Selected for YIP – Young Innovators Programme Kerala (K-DISC) for innovative structured LLM verification.',
      'Role-specialized agent pipeline: Analyst decomposes constraints, Generator synthesizes structured plans, Critic audits claims.',
      'Deterministic controller runs budget-arithmetic and schedule-overlap checkers with bounded, targeted revision loops.',
      'Interactive frontend prototype featuring browser-local run history, structured report export, and 6 passing Node.js test groups.',
      'Phase I completed (literature review, requirements, architecture, evaluation protocol); Phase II introduces Python/FastAPI backend, LLM integration, and retrieval-based memory.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Python', 'FastAPI (Phase II)'],
    githubUrl: 'https://github.com/sebinjoseph005',
    accentColor: '#d2ff4d',
    architectureNote: 'Analyst → Generator → Verification Tools → Critic → Bounded Revision',
    metrics: [
      { label: 'Recognition', value: 'YIP (K-DISC)' },
      { label: 'Node.js Tests', value: '6 / 6 Passing' },
      { label: 'Phase Status', value: 'Phase II Active' },
    ],
  },
  {
    id: 'smartnav',
    index: '02',
    title: 'SmartNav',
    subtitle: 'AI-Powered Travel Companion & Safety-Aware Navigation App',
    category: 'Mobile & Geo',
    year: '2025',
    status: 'Full-Stack Mobile App',
    summary:
      'Cross-platform mobile travel intelligence app combining Groq-powered itinerary reasoning, real-time Foursquare & Google Maps POI discovery, Open-Meteo weather telemetry, and Supabase-backed Emergency SOS.',
    highlights: [
      'Integrated Groq API for fast AI-generated travel recommendations, itinerary assistance, and contextual travel guidance.',
      'Leveraged Foursquare Places API and Google Maps to surface nearby attractions, restaurants, hotels, and points of interest.',
      'Connected Open-Meteo API for live weather forecasts and travel condition advisories.',
      'Implemented emergency SOS functionality, real-time location sharing, and secure authentication via Supabase.',
    ],
    stack: [
      'React Native',
      'Node.js',
      'Express.js',
      'Supabase',
      'Groq API',
      'Foursquare API',
      'Open-Meteo',
      'Google Maps',
    ],
    githubUrl: 'https://github.com/sebinjoseph005',
    accentColor: '#5b8def',
    architectureNote: 'React Native + Expo → Express Orchestrator → Groq / Places / Meteo + Supabase Auth & SOS',
    metrics: [
      { label: 'Live APIs', value: '4 Integrated' },
      { label: 'Safety Layer', value: 'SOS + Live Share' },
      { label: 'Auth & DB', value: 'Supabase' },
    ],
  },
  {
    id: 'autokraft',
    index: '03',
    title: 'AutoKraft',
    subtitle: 'Premium Car Parts E-Commerce Platform',
    category: 'Full-Stack Web',
    year: '2025',
    status: 'Production Deployment · Internship',
    summary:
      'End-to-end automotive aftermarket e-commerce storefront engineered during the GeoSensing and Imaging Consultancy internship, complete with product catalog, cart state, inventory tracking, and order APIs.',
    highlights: [
      'Implemented dynamic product listings, interactive shopping cart workflows, and responsive UI components.',
      'Designed RESTful Express.js & MongoDB backend APIs for real-time inventory and order management.',
      'Delivered as a production web application deployed live on Vercel.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    liveUrl: 'https://autokraft.vercel.app',
    githubUrl: 'https://github.com/sebinjoseph005',
    accentColor: '#ff8a4c',
    architectureNote: 'React Storefront → Express.js REST Layer → MongoDB Inventory & Orders',
    metrics: [
      { label: 'Deployment', value: 'Live on Vercel' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Origin', value: 'GeoSensing Intern' },
    ],
  },
  {
    id: 'explore-india',
    index: '04',
    title: 'Explore India',
    subtitle: 'NASA Space Apps Challenge Tourism & Telemetry Platform',
    category: 'Hackathon',
    year: '2024',
    status: 'NASA Space Apps Challenge',
    summary:
      'Interactive full-stack tourism discovery platform empowering travelers to explore Indian states, cultural landmarks, regional weather insights, and dynamic state-wise navigation.',
    highlights: [
      'Built a responsive React.js frontend with fluid state-wise navigation and interactive travel discovery.',
      'Engineered Express.js backend APIs to aggregate tourism, weather, and regional data efficiently.',
      'Built under hackathon constraints for the NASA Space Apps Challenge.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'REST APIs'],
    githubUrl: 'https://github.com/sebinjoseph005',
    accentColor: '#38bdf8',
    architectureNote: 'Dynamic State Navigator → Express Regional APIs → Weather & Tourism Insights',
    metrics: [
      { label: 'Event', value: 'NASA Space Apps' },
      { label: 'Frontend', value: 'React.js' },
      { label: 'API Layer', value: 'Express.js' },
    ],
  },
];

export const FRONTEND_CRAFT = [
  {
    title: 'Responsive Calculator Web App',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    description: 'Real-time arithmetic engine with keyboard responsiveness and crisp tactile layout.',
  },
  {
    title: 'Pixel-Perfect Login UI Replica',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    description: 'High-fidelity Facebook Login UI study focusing on layout precision, form validation, and responsiveness.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    code: '01 // CORE',
    items: ['JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    code: '02 // RUNTIME',
    items: ['React.js', 'React Native', 'Node.js', 'Express.js'],
  },
  {
    category: 'Databases & Backend',
    code: '03 // PERSISTENCE',
    items: ['Supabase', 'MongoDB'],
  },
  {
    category: 'Tools & Platforms',
    code: '04 // WORKFLOW',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Expo'],
  },
  {
    category: 'Core Concepts',
    code: '05 // ARCHITECTURE',
    items: [
      'Full Stack Development',
      'Mobile App Development',
      'REST APIs',
      'Responsive Web Design',
      'LLM Agent Design',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
  institution: "St. Joseph's College of Engineering & Technology, Palai",
  university: 'KTU University',
  cgpa: '7.60 / 10',
  status: 'Currently in Semester 8 · Expected Graduation: June 2027',
  schools: [
    { name: 'Girijyothi CMI Public School', detail: 'Grades 7–12' },
    { name: 'Montfort School, Anakkara', detail: 'Grade 6' },
    { name: 'Rosary Senior Secondary School, Delhi', detail: 'Nursery–Grade 5' },
  ],
};

export const CERTIFICATIONS = [
  { title: 'Data Structures & Algorithms', issuer: 'Ownwingspan', year: '2024' },
  { title: 'CompTIA IT Fundamentals — Operating Systems', issuer: 'Ownwingspan', year: '2025' },
  { title: 'IoT Workshop', issuer: 'IIT Palakkad', year: '2024' },
  { title: 'NASA Space Apps Challenge Participant', issuer: 'Global Hackathon', year: '2024' },
  { title: 'IEEE Technical Workshops Participant', issuer: 'IEEE', year: 'Active' },
  { title: 'Hackathon Participant', issuer: 'Competitive Build', year: '2024' },
];

export const ACHIEVEMENTS = [
  'PALS Student Representative — Pan IIT Alumni Leadership Series',
  'AXIOM idea selected for YIP – Young Innovators Programme Kerala (K-DISC)',
  '2nd Prize, English Essay Writing (District Level)',
  'Recognized for multilingual presentation & communication skills',
  'Fluent in English, Hindi, and Malayalam',
];
