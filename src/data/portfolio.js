export const PROFILE = {
  fullName: 'RAJARAJAN PL',
  firstName: 'RAJARAJAN',
  lastName: 'PL',
  role: 'ASPIRING SOFTWARE DEVELOPER',
  subtitle: 'MCA Student | Aspiring Software Developer',
  tagline: 'Turning Ideas Into Digital Experiences.',
  email: 'rajarajan8957@gmail.com',
  phone: '+91 6369006152',
  phoneHref: '+916369006152',
  location: 'Coimbatore, Tamil Nadu, India',
  linkedin: 'https://linkedin.com/in/rajarajan8957',
  resumePath: '/RAJARAJAN_PL_Resume.pdf',
  resumeFilename: 'RAJARAJAN_PL_Resume.pdf',
  profileImage: '/profile-photo.jpg',
  intro:
    'I am a dedicated and enthusiastic MCA student with foundational knowledge in software development and web technologies. I have practical experience in Python, HTML, CSS, XML and Firebase Database integration. I am passionate about learning emerging technologies and building impactful software solutions.',
  careerObjective:
    'Seeking an opportunity to apply my technical knowledge and problem-solving abilities in a dynamic organization where I can contribute to software development projects while continuously enhancing my technical and professional skills.',
  technicalInterests: [
    'Software Development',
    'Web Technologies',
    'Front-End & Back-End Integration',
    'Firebase Database Integration',
    'Emerging Technologies',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Skills',
  },
  {
    id: 'languages',
    label: 'Programming',
  },
  {
    id: 'web',
    label: 'Web Tech',
  },
  {
    id: 'database',
    label: 'Database',
  },
  {
    id: 'tools',
    label: 'Tools',
  },
  {
    id: 'concepts',
    label: 'Concepts',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Programming Languages',
    index: '01',
    icon: 'Terminal',
    description: 'Core programming foundations for structured logic and problem solving.',
    items: [
      {
        name: 'Python',
        note: 'Foundational scripting & software development',
        icon: 'Code2',
        tag: 'Core',
      },
      {
        name: 'C (Basics)',
        note: 'Procedural fundamentals & logic building',
        icon: 'Braces',
        tag: 'Basics',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    index: '02',
    icon: 'Globe',
    description: 'Markup and styling tools for clean web interfaces and structured layouts.',
    items: [
      {
        name: 'HTML',
        note: 'Semantic page structure & content markup',
        icon: 'FileCode2',
        tag: 'Markup',
      },
      {
        name: 'CSS',
        note: 'Responsive styling & visual presentation',
        icon: 'Palette',
        tag: 'Styling',
      },
      {
        name: 'XML',
        note: 'Structured layouts & data representation',
        icon: 'Layers',
        tag: 'UI / Data',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database Technologies',
    index: '03',
    icon: 'Database',
    description: 'Cloud-backed data storage and real-time integration for applications.',
    items: [
      {
        name: 'Firebase Database',
        note: 'Backend data management & app integration',
        icon: 'Flame',
        tag: 'Cloud DB',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Software',
    index: '04',
    icon: 'Briefcase',
    description: 'Productivity tools supporting documentation, reporting, and planning.',
    items: [
      {
        name: 'MS Office',
        note: 'Technical documentation & project presentations',
        icon: 'FileSpreadsheet',
        tag: 'Productivity',
      },
    ],
  },
  {
    id: 'concepts',
    title: 'Development Concepts',
    index: '05',
    icon: 'Workflow',
    description: 'End-to-end understanding connecting user interfaces with data layers.',
    items: [
      {
        name: 'Front-End Development',
        note: 'Interactive user interface design & implementation',
        icon: 'Layout',
        tag: 'UI Layer',
      },
      {
        name: 'Back-End Integration',
        note: 'Connecting application workflows to databases',
        icon: 'GitMerge',
        tag: 'Data Flow',
      },
    ],
  },
];

export const FEATURED_PROJECT = {
  name: 'AGRI-INFO',
  category: 'Agriculture Information Management Application',
  role: 'Project Contributor',
  institution: 'JJ College of Arts and Science (Autonomous)',
  year: '2024',
  duration: '56 Days',
  description:
    'Worked on an agriculture-focused academic application using Java, XML and Firebase Database. Contributed to front-end development, backend integration, testing, debugging, documentation and workflow design.',
  technologies: ['Java', 'XML', 'Firebase Database'],
  highlights: [
    'Successfully completed within 56 days.',
    'Front-end development.',
    'Backend integration.',
    'Database integration.',
    'Testing and debugging.',
    'Project planning and collaboration.',
  ],
  workflowPhases: [
    {
      step: '01',
      title: 'Planning & Workflow Design',
      detail: 'Collaborated with peers during project planning and mapped application workflows.',
    },
    {
      step: '02',
      title: 'Front-End Development',
      detail: 'Built application interfaces using Java and XML for agriculture information management.',
    },
    {
      step: '03',
      title: 'Firebase Database Integration',
      detail: 'Integrated Firebase Database for structured backend data handling and connectivity.',
    },
    {
      step: '04',
      title: 'Testing, Debugging & Docs',
      detail: 'Conducted testing and debugging to improve functionality and prepared technical documentation.',
    },
  ],
};

export const EDUCATION = [
  {
    id: 'mca',
    period: '2025 – 2027',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Karpagam Academy of Higher Education, Coimbatore.',
    status: 'Pursuing',
    detail: 'Advancing knowledge in software development, application design, and emerging technologies.',
    badge: null,
  },
  {
    id: 'bsc',
    period: '2022 – 2025',
    degree: 'Bachelor of Computer Science',
    institution: 'JJ College of Arts and Science (Autonomous), Pudukkottai.',
    status: 'Completed',
    detail: 'Built core computer science foundations and contributed to the AGRI-INFO academic project.',
    badge: 'CGPA: 7.17',
  },
  {
    id: 'school',
    period: 'Completed',
    degree: 'HSC & SSLC',
    institution: 'Lions Matriculation Higher Secondary School, Ponnamaravathi.',
    status: 'Completed',
    detail: 'Higher Secondary Certificate (HSC) and Secondary School Leaving Certificate (SSLC).',
    badge: null,
  },
];

export const ACHIEVEMENTS = {
  featured: {
    eyebrow: 'International Conference Paper Presentation',
    title: 'Sixth Generation (6G) Wireless Networks Vision and Future Solutions',
    description:
      'Presented a technical paper exploring the vision and future solutions for Sixth Generation (6G) wireless networks at an International Conference.',
  },
  additional: [
    {
      index: '01',
      title: 'Completed AGRI-INFO Project',
      description: 'Successfully completed the AGRI-INFO academic project with database integration and application development within 56 days.',
      icon: 'FolderCheck',
    },
    {
      index: '02',
      title: 'Technical Paper Presentations',
      description: 'Participated in technical paper presentation activities focused on emerging communication technologies.',
      icon: 'Presentation',
    },
    {
      index: '03',
      title: 'Practical Software Understanding',
      description: 'Developed practical understanding of software development through front-end work, backend integration, testing, and debugging.',
      icon: 'Cpu',
    },
  ],
};

export const SOFT_SKILLS = [
  {
    name: 'Communication and Teamwork',
    icon: 'Users',
    description: 'Clear collaboration with peers during planning, execution, and presentations.',
  },
  {
    name: 'Problem Solving',
    icon: 'Lightbulb',
    description: 'Structured thinking when debugging issues and designing workflows.',
  },
  {
    name: 'Time Management',
    icon: 'Clock',
    description: 'Focused delivery demonstrated by completing AGRI-INFO within 56 days.',
  },
  {
    name: 'Adaptability',
    icon: 'Compass',
    description: 'Comfortable adjusting to new tools, requirements, and team environments.',
  },
  {
    name: 'Quick Learning',
    icon: 'Zap',
    description: 'Eager to grasp emerging technologies and apply concepts in practice.',
  },
];

export const LANGUAGES_KNOWN = [
  { name: 'English', script: 'EN' },
  { name: 'Tamil', script: 'தமிழ்' },
];
