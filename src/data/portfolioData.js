/**
 * Centralized Portfolio Data Configuration
 * ----------------------------------------
 * Edit this single file to update personal info, projects, live deployment URLs,
 * technical skills, Codolio statistics, education, or social links.
 *
 * Adding Live Project URLs:
 *   Set `liveUrl` on any project entry below (e.g. "https://your-app.vercel.app").
 *   When `liveUrl` is an empty string (""), the Live Project control renders in a
 *   non-navigating state so visitors never hit a dead link.
 */

export const personalInfo = {
  name: 'Vansh Bhardwaj',
  initials: 'VB',
  role: 'MERN Stack Full-Stack Developer',
  identityLine: 'Full-Stack Developer | Problem Solver | Software Developer',
  roleBadges: [
    'MERN Stack Developer',
    'Problem Solver',
    'Full-Stack Software Developer',
  ],
  heroSummary:
    'Computer Science & Engineering student building practical, full-stack web applications with Node.js, Express, MongoDB, and React. Focused on clean backend architecture, reliable APIs, and understanding how software systems work beneath the surface.',
  profileImage: '/images/profile.jpg',
  profileImageAlt: 'Vansh Bhardwaj, Full-Stack Software Developer',
  /**
   * Optional public email address.
   * Leave empty ("") to hide the email contact card, or provide a real email
   * (e.g. "name@example.com") to automatically enable direct email contact.
   */
  email: '',
  aboutParagraphs: [
    'I am a 3rd-year B.Tech Computer Science and Engineering student at Quantum University with a strong focus on full-stack web development and core software engineering fundamentals.',
    'What drew me to engineering is problem solving—breaking down real-world workflows into structured data models, predictable APIs, and responsive user interfaces. I enjoy working across the entire stack, with particular curiosity around backend architecture, authentication flows, middleware design, and database modeling.',
    'Rather than treating frameworks as black boxes, I prefer understanding how technologies work internally—whether that means implementing silent JWT refresh token rotation, enforcing role-based access control at the middleware layer, or writing MongoDB aggregation pipelines.',
    'I learn continuously by building end-to-end applications from scratch, testing edge cases, refining code structure, and practicing data structures and algorithms alongside full-stack development.',
  ],
  engineeringFocus: [
    {
      title: 'Backend & API Architecture',
      description:
        'Designing modular Express REST APIs with structured error handling, request validation, JWT cookie/Bearer authentication, and role-based middleware.',
      icon: 'Server',
    },
    {
      title: 'Full-Stack Application Delivery',
      description:
        'Connecting MongoDB schemas and backend services to clean, responsive React and Next.js interfaces built for everyday usability.',
      icon: 'Layers',
    },
    {
      title: 'Algorithmic Problem Solving',
      description:
        'Strengthening logical reasoning and complexity analysis through consistent DSA practice across competitive and coding platforms.',
      icon: 'Cpu',
    },
    {
      title: 'Systems-Level Curiosity',
      description:
        'Studying how databases, operating systems, computer networks, and HTTP lifecycles behave internally to write more dependable code.',
      icon: 'Terminal',
    },
  ],
};

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@its-VanshB',
    url: 'https://github.com/its-VanshB',
    description: 'Source code, backend architectures, and full-stack projects.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Vansh Bhardwaj',
    url: 'https://www.linkedin.com/in/vansh-bhardwaj-36404b278/',
    description: 'Professional profile, academic journey, and direct messaging.',
  },
  {
    id: 'codolio',
    label: 'Codolio',
    handle: '@its_Vansh_Bhardwaj',
    url: 'https://codolio.com/profile/its_Vansh_Bhardwaj',
    description: 'Unified DSA and competitive programming profile across 8 platforms.',
  },
];

export const navigationLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'coding', label: 'Coding', href: '#coding' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const technicalSkillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    skills: ['JavaScript', 'C++', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    skills: [
      'React.js',
      'Responsive Web Design',
      'Tailwind CSS',
      'DOM Manipulation',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'Middleware',
      'Backend Architecture',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: ['MongoDB', 'Mongoose'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'npm', 'Linux', 'Vercel'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    icon: 'BookOpen',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const professionalSkills = [
  'Problem Solving',
  'Analytical Thinking',
  'Logical Reasoning',
  'Debugging',
  'Critical Thinking',
  'Self Learning',
  'Team Collaboration',
  'Adaptability',
  'Communication',
  'Continuous Improvement',
];

export const projects = [
  {
    id: 'youtube-management-platform',
    name: 'YouTube Management Platform (Streamly)',
    repoName: 'Youtube_Management_Platform',
    category: 'Full-Stack MERN · Media & Creator Platform',
    summary:
      'A full-stack video streaming and creator management platform built with Express 5, MongoDB, Cloudinary, and React + Vite.',
    description:
      'Engineered an end-to-end video platform with RESTful /api/v1 services across eight resource domains (users, videos, comments, likes, subscriptions, playlists, community posts, and health checks) paired with a React + Vite client featuring a collapsible navigation rail, theater watch mode, and Creator Studio.',
    architecture:
      'Node.js (ESM) + Express 5 REST API with Mongoose 9 models, mongoose-aggregate-paginate-v2, Multer-to-Cloudinary media pipeline, and a React Router + Vite frontend.',
    engineeringDecisions: [
      'Implemented strict (`verifyJWT`) and optional (`optionalVerifyJWT`) auth middlewares alongside a frontend fetch wrapper that coalesces concurrent 401 refresh requests via a shared promise.',
      'Structured Multer temporary disk uploads with guaranteed `finally`-block cleanup (`removeTempFile`) after Cloudinary uploads so failed transfers never leave orphaned files.',
      'Added automated backend API and Mongoose model validation tests using Node’s built-in test runner (`node --test`) and Supertest, verifying invalid ObjectIds return 400 rather than 500.',
    ],
    features: [
      'HTTP-only JWT access & refresh cookie authentication with silent token refresh and optional profile media',
      'Video Upload Studio (up to 250 MB) and Creator Studio with channel analytics, visibility toggles, and metadata editing',
      'HTML5 watch experience with Theater Mode, comments (create, edit, delete, like, sort), playlists, subscriptions, watch history, and community posts',
      'Dual dark/light theme system with sticky feed filters, keyboard search shortcut, and skeleton loading states',
    ],
    technologies: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose 9',
      'React',
      'React Router',
      'Vite',
      'JWT & bcrypt',
      'Cloudinary',
      'Multer',
      'Supertest',
    ],
    repoUrl: 'https://github.com/its-VanshB/Youtube_Management_Platform',
    liveUrl: 'https://youtubemanagementplatform-frontend.vercel.app/',
  },
  {
    id: 'project-management-platform',
    name: 'Project Management Platform (ProjectFlow)',
    repoName: 'Project-Management-Platform-Backend',
    category: 'Full-Stack MERN · Team Workflow & RBAC',
    summary:
      'A full-stack collaborative project and task management platform featuring scoped Role-Based Access Control, a drag-and-drop Kanban board, and email verification workflows.',
    description:
      'Built a modular Express 5 and MongoDB backend paired with a React 19 + Vite workspace (served directly by Express in production builds) for organizing team projects, tracking tasks across Kanban and list views, managing subtasks and attachments, and sharing project notes.',
    architecture:
      'Express 5 REST API with express-validator request rules, 3-tier RBAC middleware, MongoDB aggregation pipelines, Nodemailer + Mailgen email workflows, and a React 19 + React Router 7 SPA.',
    engineeringDecisions: [
      'Created composable `validateProjectPermission(roles)` middleware enforcing scoped `admin`, `project_admin`, and `member` permissions—plus safeguards preventing removal or demotion of a project’s last admin.',
      'Used MongoDB `$lookup` and `$filter` aggregation pipelines to compute per-project member counts, task totals, and completion progress in a single query, with cascade deletion across tasks, subtasks, notes, and memberships.',
      'Implemented full account lifecycle flows (email verification, forgot/reset password via Mailgen + Nodemailer with a local dev console fallback) and automatic 401 refresh-token retries on the client.',
    ],
    features: [
      'Drag-and-drop Kanban board (`To Do`, `In Progress`, `Done`) and List View with priority levels, due dates, assignees, and search filters',
      'Scoped RBAC project membership management (`admin`, `project_admin`, `member`) with email invitations',
      'Task multi-file attachments (up to 5 files, 5 MB each via Multer), subtasks with live completion progress, and collaborative project notes',
      'Real-time dashboard KPIs summarizing total projects, assigned work, task status breakdown, and recent activity',
    ],
    technologies: [
      'Node.js',
      'Express 5',
      'MongoDB',
      'Mongoose 9',
      'React 19',
      'Vite 6',
      'React Router 7',
      'JWT & bcrypt',
      'Express Validator',
      'Multer',
      'Nodemailer & Mailgen',
    ],
    repoUrl: 'https://github.com/its-VanshB/Project-Management-Platform-Backend',
    liveUrl: 'https://frontend-rho-indol-41.vercel.app/login',
  },
  {
    id: 'dr-akshay-bhardwaj-clinic',
    name: 'Dr. Akshay Bhardwaj – Physiotherapy Clinic Web Platform',
    repoName: 'Project-Dr-Akshay-Bhardwaj',
    category: 'Next.js · TypeScript · Healthcare Web App',
    summary:
      'A multi-section clinical web application for Dr Parveen Memorial Physiotherapy Centre & Divya Physiotherapy and Laser Therapy Centre in Meerut.',
    description:
      'Developed a responsive, SEO-structured healthcare web platform using Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4 to present clinical treatments, Shock Wave / Tecar / Laser therapy technologies, doctor profiles, patient recovery steps, FAQs, and dual-centre booking.',
    architecture:
      'Next.js 16 App Router + TypeScript with a centralized typed content layer (`lib/site.ts`), Base UI / shadcn primitives, Motion animations, Schema.org JSON-LD, and Vercel Analytics.',
    engineeringDecisions: [
      'Embedded Schema.org `MedicalClinic` JSON-LD structured data, Open Graph/Twitter metadata, and dual light/dark `viewport.colorScheme` configuration directly in the Next.js App Router layout.',
      'Built a practical, zero-backend appointment intake workflow that validates patient contact details and formats structured inquiry fields directly into a pre-filled WhatsApp booking handoff alongside direct `tel:` links.',
      'Organized 14 domain sections over a single typed configuration module (`lib/site.ts`) with reusable scroll-reveal wrappers, accessible accordions, and custom `Inter` + `Fraunces` font pairing via `next/font/google`.',
    ],
    features: [
      'Dedicated clinical sections covering treatments, advanced therapy technology breakdowns, treatable conditions, and dual clinic locations',
      'Doctor profiles showcasing clinical qualifications, specializations, and patient rehabilitation journeys',
      'Accessible FAQ accordion, clinic gallery, testimonials, floating quick-contact controls, and scroll-progress indicator',
      'Light/dark theme support and structured WhatsApp appointment booking form with tap-to-call integration',
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Base UI / shadcn',
      'Motion',
      'Lucide React',
      'Schema.org JSON-LD',
      'Vercel Analytics',
    ],
    repoUrl: 'https://github.com/its-VanshB/Project-Dr-Akshay-Bhardwaj',
    liveUrl:
      'https://dr-akshay-bhardwaj-eqvt7fksj-vanshbhardwaj170306-1945s-projects.vercel.app/',
  },
];

/**
 * Verified Codolio Profile Data
 * Source: https://codolio.com/profile/its_Vansh_Bhardwaj (public Codolio API)
 */
export const codingProfile = {
  platformName: 'Codolio',
  handle: 'its_Vansh_Bhardwaj',
  url: 'https://codolio.com/profile/its_Vansh_Bhardwaj',
  headline: 'Verified Competitive Programming & DSA Tracker',
  description:
    'Codolio aggregates my problem-solving activity, contest participation, and DSA progress across coding platforms in one unified profile.',
  summaryStats: [
    { label: 'Total Problems Solved', value: '313', note: 'Across linked platforms' },
    { label: 'Contests Attended', value: '31', note: 'Rated coding contests' },
    { label: 'Active Coding Days', value: '136', note: 'Tracked submission days' },
    { label: 'Connected Platforms', value: '8', note: 'Verified judge profiles' },
  ],
  platforms: [
    {
      name: 'CodeChef',
      handle: 'vansh_bhardwaj',
      solved: 88,
      metric: 'Rating 1274 (Max 1326) · 13 Contests',
    },
    {
      name: 'LeetCode',
      handle: 'its_VANSH_BHARDWAJ',
      solved: 76,
      metric: 'Rating 1347 (Max 1413) · 37E / 34M / 5H · 50 Days Badge 2025',
    },
    {
      name: 'Codeforces',
      handle: 'its_VANSH_BHARDWAJ',
      solved: 62,
      metric: 'Rating 826 · 5 Contests',
    },
    {
      name: 'GeeksforGeeks',
      handle: 'itsvanshbm877',
      solved: 33,
      metric: '5 Basic · 15 Easy · 13 Medium',
    },
    {
      name: 'HackerRank',
      handle: '24S70293',
      solved: 30,
      metric: 'C++ Skill Track',
    },
    {
      name: 'InterviewBit',
      handle: 'vansh-bhardwaj_100',
      solved: 13,
      metric: 'DSA & Time Complexity Practice',
    },
    {
      name: 'Code360 (CodeStudio)',
      handle: 'Verified Profile',
      solved: 11,
      metric: 'Rating 1477 (Max 1509) · 5 Contests',
    },
    {
      name: 'AtCoder',
      handle: 'its_VANSH',
      solved: null,
      metric: 'Rating 42 · 4 Contests',
    },
  ],
};

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  institution: 'Quantum University',
  status: 'Currently Pursuing — 3rd Year (5th Semester)',
  summary:
    'Building a strong foundation in computer science theory and software systems while applying core concepts to full-stack web engineering projects.',
  focusAreas: [
    'Data Structures & Algorithms',
    'Database Management Systems (DBMS)',
    'Operating Systems',
    'Computer Networks',
    'Object-Oriented Programming',
  ],
};
