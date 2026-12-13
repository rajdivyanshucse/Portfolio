export const PORTFOLIO_CONFIG = {
  personal: {
    name: 'Divyanshu Raj',
    monogram: 'DR',
    title: 'Full-Stack Developer',
    heroLabel: 'SOFTWARE DEVELOPER / INDIA',
    heroGreeting: "Hi, I'm Divyanshu Raj.",
    heroRole: 'Full-Stack Developer.',
    location: 'Bihar, India',
    email: 'rajdivyanshu.cse@gmail.com',
    intro:
      'I build modern, scalable web applications that solve real-world problems. With a strong foundation in Java, JavaScript, Data Structures and Algorithms, and full-stack development, I enjoy turning complex ideas into practical digital solutions.',
    resume: {
      publicPath: '/resume.pdf',
      downloadFilename: 'Divyanshu_Raj_Resume.pdf',
    },
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/rajdivyanshucse',
      url: 'https://github.com/rajdivyanshucse',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/rajdivyanshu18',
      url: 'https://linkedin.com/in/rajdivyanshu18',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'leetcode.com/u/rajdivyanshu',
      url: 'https://leetcode.com/u/rajdivyanshu',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'rajdivyanshu.cse@gmail.com',
      url: 'mailto:rajdivyanshu.cse@gmail.com',
    },
  ],

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    heading: 'Behind the Code.',
    paragraphs: [
      "I'm a Computer Science undergraduate specializing in AI & ML at I.K. Gujral Punjab Technical University. My primary interest lies in full-stack software development, building practical applications, and solving problems through technology.",
      'I enjoy working across the frontend and backend, designing application architectures, integrating APIs, and developing solutions that address real-world challenges.',
      'Beyond development, I consistently practice Data Structures and Algorithms and enjoy participating in technical competitions and hackathons.',
    ],
    highlights: [
      { label: 'Focus', value: 'Full-Stack Web Engineering & REST APIs' },
      { label: 'Problem Solving', value: '300+ DSA Problems on LeetCode' },
      { label: 'Hackathons', value: 'Tech Trivia 2.0 Runner-up & SIH 2026' },
      { label: 'Location', value: 'Bihar, India' },
    ],
  },

  education: [
    {
      degree: 'B.Tech in Computer Science Engineering (AI & ML)',
      institution: 'I.K. Gujral Punjab Technical University',
      period: '2024 – 2028',
      status: 'Undergraduate',
      details:
        'Coursework and practical focus across Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Organization, and full-stack software development.',
    },
  ],

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      items: ['Java', 'JavaScript'],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'databases-tools',
      title: 'Databases & Tools',
      items: ['MongoDB', 'MySQL', 'Git', 'GitHub', 'VS Code', 'Postman'],
    },
    {
      id: 'core-cs',
      title: 'Core Computer Science',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Organization',
      ],
    },
  ],

  experience: [
    {
      role: 'Web Development Intern',
      company: 'Cognifyz IT Solutions Pvt. Ltd.',
      period: 'August 20, 2026 – September 20, 2026',
      internId: 'CTI/A1/C408589',
      description:
        'Worked on web development assignments with an emphasis on responsive design, clean code practices, and attention to implementation details.',
      highlights: [
        'Web development across assigned interface and feature deliverables',
        'Responsive layouts compatible across desktop and mobile viewports',
        'Clean, maintainable code structure and implementation precision',
        'Consistent coordination and communication across tasks',
      ],
    },
  ],

  achievements: [
    {
      number: '01',
      title: 'TECH TRIVIA 2.0',
      subtitle: 'Runner-up',
      description:
        'Hackathon organized by I.K. Gujral Punjab Technical University, Mohali Campus.',
      link: null,
    },
    {
      number: '02',
      title: 'LEETCODE',
      subtitle: '300+ Problems Solved',
      description:
        'Consistent problem-solving practice involving Data Structures and Algorithms.',
      link: {
        label: 'View LeetCode Profile',
        url: 'https://leetcode.com/u/rajdivyanshu',
      },
    },
  ],

  certifications: [
    {
      title: 'Alpha — Data Structures and Algorithms with Java',
      issuer: 'Apna College',
      focus: 'Algorithmic problem solving in Java across core data structures.',
    },
    {
      title: 'Delta — Web Development',
      issuer: 'Apna College',
      focus: 'Full-stack web development fundamentals and practical web applications.',
    },
  ],

  notes: {
    heading: 'Notes & Insights.',
    subtitle:
      'Engineering write-ups on backend architecture, problem solving, and lessons learned while shipping applications.',
    statusMessage:
      'Technical articles are currently being drafted and will be published here soon.',
    plannedTopics: [
      {
        title: 'Understanding REST APIs',
        category: 'Backend Architecture',
        status: 'Coming Soon',
      },
      {
        title: 'Solving Complex DSA Problems',
        category: 'Algorithms',
        status: 'Coming Soon',
      },
      {
        title: 'Building Scalable Full-Stack Applications',
        category: 'System Design',
        status: 'Coming Soon',
      },
      {
        title: 'Debugging Backend Integration Issues',
        category: 'Engineering Practice',
        status: 'Coming Soon',
      },
      {
        title: 'Lessons from Building Real-World Projects',
        category: 'Reflections',
        status: 'Coming Soon',
      },
    ],
    articles: [],
  },

  projects: [
    {
      id: 'neovogue',
      number: '01',
      name: 'NeoVogue',
      category: 'Full-Stack / E-commerce',
      overview:
        'A fashion redesign and rental marketplace connecting customers, fashion designers, and delivery partners through role-specific workflows.',
      problem:
        'Expensive occasionwear and fashion outfits are frequently purchased for limited use, creating avoidable financial cost and garment waste.',
      solution:
        'A multi-role digital marketplace where customers explore sustainable fashion options and submit requests while designers manage quotations and delivery partners handle logistics.',
      technicalImplementation:
        'Implemented with React.js, Tailwind CSS, shadcn/ui primitives, Framer Motion, React Router, Recharts, TanStack React Query, and Supabase (PostgreSQL migrations and authentication) across customer, designer, and delivery partner dashboards.',
      contribution:
        'Built the frontend interface, multi-role navigation flows, responsive layouts, and GitHub Pages deployment configuration.',
      statusNote: 'Deployed frontend with Supabase backend integration',
      techStack: [
        'React.js',
        'Tailwind CSS',
        'Framer Motion',
        'React Router',
        'Recharts',
        'Supabase',
      ],
      githubUrl: 'https://github.com/rajdivyanshucse/neovogue',
      liveUrl: 'https://rajdivyanshucse.github.io/neovogue/',
      screenshot: null,
      previewMeta: {
        label: 'ABSTRACT ARCHITECTURE PREVIEW',
        code: 'NV-MARKETPLACE',
        nodes: ['Customer Portal', 'Designer Quotations', 'Delivery Fulfillment'],
        metrics: [
          { key: 'ROLES', value: 'Customer · Designer · Delivery' },
          { key: 'FLOW', value: 'Discovery -> Request -> Dispatch' },
        ],
      },
    },
    {
      id: 'skillsetu',
      number: '02',
      name: 'SkillSetu',
      category: 'AI / Workforce Intelligence / Full-Stack',
      overview:
        'An intelligent workforce and career intelligence platform bridging canonical skill taxonomies, individual capabilities, and industry requirements.',
      problem:
        'Individuals struggle to pinpoint concrete skill gaps and career roadmaps, while organizations lack structured visibility into workforce capability shortages.',
      solution:
        'A full-stack platform offering individual and organization profiles, skill-gap analysis, job-role compatibility insights, and adaptive learning roadmaps.',
      technicalImplementation:
        'Implemented across a React.js + Vite + Tailwind CSS + Framer Motion frontend, a Node.js + Express.js + Prisma ORM + PostgreSQL (pgvector) REST API, and a Python FastAPI + PyTorch (all-MiniLM-L6-v2) + scikit-learn semantic embedding microservice.',
      contribution:
        'Developed the end-to-end application flows across onboarding, skill-gap and roadmap views, Express REST routes, Prisma data modeling, and AI service integration.',
      statusNote: 'Implemented full-stack monorepo with local AI microservice',
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Framer Motion',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Prisma',
        'Python',
        'FastAPI',
      ],
      githubUrl: 'https://github.com/rajdivyanshucse/SkillSetu',
      liveUrl: null, // CONFIG: Add deployed SkillSetu Live Demo URL when hosted
      livePlaceholderText: 'Live Demo URL Pending Deployment',
      screenshot: null,
      previewMeta: {
        label: 'ABSTRACT ARCHITECTURE PREVIEW',
        code: 'SS-INTELLIGENCE',
        nodes: ['React Client', 'Express + Prisma API', 'FastAPI + pgvector'],
        metrics: [
          { key: 'PROFILES', value: 'Individual & Organization' },
          { key: 'ENGINE', value: 'Skill Gap · Role Match · Roadmap' },
        ],
      },
    },
    {
      id: 'govconnect',
      number: '03',
      name: 'GovConnect',
      category: 'GovTech / Full-Stack Development',
      overview:
        'A government service interoperability prototype inspired by interconnected digital public infrastructure and citizen-controlled data exchange.',
      problem:
        'Citizens repeatedly submit identical identity and verification documents across disconnected government departments that operate in isolated silos.',
      solution:
        'A unified digital exchange prototype centered on purpose-based validation, data minimization, and a transparent citizen access audit trail.',
      technicalImplementation:
        'Implemented prototype (React.js, Tailwind CSS, Framer Motion, React Router, Axios) featuring a citizen scholarship demonstration, digital identity view, and searchable Data Access & Transparency Center, paired with an Express.js infrastructure API (/api/v1/health). Live departmental connectors and persistent database storage belong to the proposed architecture.',
      contribution:
        'Designed and implemented the interactive citizen scholarship workflow, access-history transparency UI, architectural walkthrough pages, and Express API foundation.',
      statusNote: 'Implemented UI prototype & Express API foundation; live registry integration is proposed architecture',
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Framer Motion',
        'React Router',
        'Axios',
        'Node.js',
        'Express.js',
      ],
      githubUrl: null, // CONFIG: Add GovConnect GitHub repository URL once published
      githubPlaceholderText: 'GitHub Repo Pending Publish',
      liveUrl: null, // CONFIG: Add deployed GovConnect Live Demo URL when hosted
      livePlaceholderText: 'Live Demo URL Pending Deployment',
      screenshot: '/projects/govconnect-preview.png',
      screenshotAlt: 'Monochrome preview of the GovConnect citizen interoperability prototype interface',
      previewMeta: {
        label: 'PROTOTYPE CAPTURE (MONOCHROME)',
        code: 'GC-INTEROP',
        nodes: ['Citizen Portal', 'Purpose Policy Gate', 'Audit Trail'],
        metrics: [
          { key: 'IMPLEMENTED', value: 'Scholarship Flow · Access History' },
          { key: 'PROPOSED', value: 'Live Registry Connectors' },
        ],
      },
    },
    {
      id: 'infrasync-ai',
      number: '04',
      name: 'InfraSync AI',
      category: 'AI / Infrastructure Technology / Full-Stack',
      overview:
        'An intelligent infrastructure progress monitoring architecture (Smart India Hackathon 2026 — SIH26122) connecting site observations with project schedules.',
      problem:
        'Infrastructure projects frequently experience delays due to fragmented contractor reporting formats and limited visibility into real-time ground activities.',
      solution:
        'A schedule-linking intelligence layer standardizing site updates with photo, GPS, and timestamp evidence to compare planned vs. actual progress and flag delay risks.',
      technicalImplementation:
        'Proposed SIH 2026 system architecture combining React.js, Tailwind CSS, Recharts, OpenStreetMap, Node.js, Express.js, MongoDB, and a Python FastAPI service (OpenCV & scikit-learn) for milestone linking, geofenced evidence capture, and delay variance alerts.',
      contribution:
        'Architected the full-stack technical approach, multi-discipline data normalization model, Manager–Engineer–Contractor workflow, and evidence-backed progress tracking blueprint.',
      statusNote: 'SIH 2026 (SIH26122) technical architecture & system design',
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Python',
        'FastAPI',
      ],
      githubUrl: null, // CONFIG: Add InfraSync AI GitHub repository URL once published
      githubPlaceholderText: 'GitHub Repo Pending Publish',
      liveUrl: null, // CONFIG: Add InfraSync AI Live Demo URL when hosted
      livePlaceholderText: 'Live Demo URL Pending Deployment',
      screenshot: null,
      previewMeta: {
        label: 'ABSTRACT ARCHITECTURE PREVIEW',
        code: 'IS-SIH26122',
        nodes: ['GPS + Photo Capture', 'Schedule Linking', 'Delay Risk Engine'],
        metrics: [
          { key: 'EVIDENCE', value: 'Photo · GPS · Timestamp' },
          { key: 'SCOPE', value: 'SIH 2026 System Architecture' },
        ],
      },
    },
  ],
};
