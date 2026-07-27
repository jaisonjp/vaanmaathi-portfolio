import {
  ExperienceItem,
  EducationItem,
  ProjectItem,
  SkillItem,
  CertificateItem,
  AchievementItem,
  GalleryItem
} from '../types';

export const PERSONAL_INFO = {
  name: 'VAANMAATHI S',
  role: 'Startup Ecosystem & Innovation Professional',
  subtitle: 'MBA in Innovation, Entrepreneurship & Venture Development',
  tagline: 'Building Innovation. Supporting Entrepreneurs. Creating Startup Impact.',
  shortBio: `I am passionate about innovation, startup incubation, entrepreneurship, and ecosystem development. I enjoy helping startups transform ideas into successful ventures by combining strategic thinking, coordination, research, and business development. My goal is to contribute to impactful innovation ecosystems while continuously learning and creating value.`,
  mission: 'To empower high-potential early-stage startups and student founders with structural guidance, mentor networks, and funding pathways that scale regional innovation ecosystems.',
  vision: 'To become a strategic leader in startup acceleration and venture incubation across emerging tech regions, bridging institutional research with commercial market success.',
  careerObjective: 'To build a career in the innovation, incubation, and startup ecosystem by supporting entrepreneurs, enabling startup growth, and contributing to impactful incubation programs. Seeking an opportunity to apply my knowledge in entrepreneurship, startup development, outreach, and ecosystem building while continuously learning and contributing to the growth of innovative ventures.',
  location: 'Coimbatore / Salem, Tamil Nadu, India',
  phone: '+91 8754349125',
  email: 'vaanmathisrini@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vaanmaathi-srini',
  linkedinHandle: 'Vaanmaathi Srini',
  resumePath: '/Vaanmathi Srinivasan.pdf',
  animatedRoles: [
    'Startup Ecosystem Professional',
    'Innovation Incubation Specialist',
    'Entrepreneurship Scholar',
    'Business Development Analyst',
    'Power BI Data Learner'
  ],
  stats: {
    yearsLearning: 6,
    projectsCompleted: 8,
    certificationsCount: 5,
    internshipsCount: 3,
    startupsMentored: 25
  }
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'StartupTN',
    location: 'Coimbatore, India',
    role: 'Innovation & Incubation Intern',
    period: 'Feb 2026 – July 2026',
    type: 'Incubation & Ecosystem',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    logoText: 'STN',
    description: [
      'Evaluated early-stage startup ideas through detailed feasibility checks and viability assessments for funding and incubator onboarding.',
      'Coordinated mentor connect sessions for founder guidance, aligning industry veterans with promising high-impact ventures.',
      'Assisted in planning and executing regional startup meetups, interactive workshops, demo days, and ecosystem awareness initiatives.',
      'Guided early-stage startups through DPIIT recognition registration by providing end-to-end documentation support and compliance clarity.',
      'Engaged with incubated founders on a daily basis to streamline incubation center operations, office space allocation, and resource access.'
    ],
    skills: ['Feasibility Analysis', 'DPIIT Registration', 'Ecosystem Outreach', 'Incubation Operations', 'Mentor Connect']
  },
  {
    id: 'exp-2',
    company: 'Quess Corp Limited',
    location: 'Bangalore, India',
    role: 'Talent Acquisition Intern',
    period: 'July 2025 – August 2025',
    type: 'HR & Talent Sourcing',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    logoText: 'QCL',
    description: [
      'Assisted in end-to-end recruitment operations supporting the central corporate talent acquisition team.',
      'Sourced and screened potential candidates across premium job portals, professional networks, and internal candidate databases.',
      'Managed and updated candidate records systematically using Applicant Tracking Systems (ATS).',
      'Coordinated and scheduled multi-stage interviews between shortlisted candidates and senior hiring managers.'
    ],
    skills: ['ATS Management', 'Talent Sourcing', 'Candidate Screening', 'Interview Operations', 'HR Communications']
  },
  {
    id: 'exp-3',
    company: 'Gopi Hospital',
    location: 'Salem, India',
    role: 'Front Office Executive',
    period: 'July 2023 – August 2024',
    type: 'Operations & Visitor Relations',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    logoText: 'GH',
    description: [
      'Managed patient intake procedures, ensuring a seamless, respectful, and welcoming experience for patients and accompanying attendants.',
      'Scheduled and coordinated patient appointments with senior medical specialists, optimizing daily workflow and minimizing wait times.',
      'Handled visitor management and front desk security compliance, enforcing visitor protocols while maintaining high service standards.',
      'Maintained accurate and up-to-date patient records and confidentiality standards, supporting digital administrative integrity.'
    ],
    skills: ['Operations Management', 'Patient Relations', 'Appointment Scheduling', 'Data Integrity', 'Front Desk Operations']
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-1',
    title: 'White Silk Rejuvenation',
    category: 'Live Consulting Project',
    type: 'Business Strategy & Brand Revival',
    description: 'Business consulting project focused on reviving Salem White Silk through market research, customer analysis, and strategic brand repositioning.',
    fullDescription: 'Serving as the Lead Researcher & Project Coordinator in a live multi-semester consulting project focused on reviving White Silk, a traditional heritage brand in Salem. Conducted in-depth primary and secondary market research, competitor benchmarking, and consumer sentiment surveys to identify growth levers. Formulated sustainable business model redesigns, direct-to-consumer pricing strategies, and modern brand repositioning roadmaps to preserve traditional craftsmanship while capturing contemporary market share.',
    image: '/assets/images/white-silk.png',
    technologies: ['Market Research', 'Competitor Analysis', 'Brand Strategy', 'Business Model Canvas', 'Data Analytics'],
    features: [
      'Lead Researcher & Project Coordinator across Semesters 1 to 4',
      'Primary & secondary market data collection across Salem weaving clusters',
      'Strategic competitor benchmarking against modern handloom brands',
      'Revamped pricing, packaging, and digital outreach frameworks'
    ],
    outcomes: [
      'Identified 3 new high-margin customer segments for premium silk apparel',
      'Delivered comprehensive 50+ page strategic overhaul blueprint to stakeholders'
    ],
    role: 'Lead Researcher & Project Coordinator',
    period: 'Sem 1 – Sem 4'
  },
  {
    id: 'project-2',
    title: 'RoadAssist',
    category: 'Action Learning Project',
    type: 'Mobile Platform Conceptualization',
    description: 'Location-based roadside assistance mobile application connecting stranded drivers with nearby mechanics in real time.',
    fullDescription: 'Conceptualized a user-centric location-based roadside assistance platform designed to solve emergency highway breakdowns. Identified a critical service gap in immediate breakdown support across state highways and urban corridors. Engineered an end-to-end service delivery model connecting stranded motorists with nearby certified mechanics via GPS tracking, upfront price estimation, and emergency SOS dispatching.',
    image: '/assets/images/road-assist.png',
    technologies: ['Product Design', 'UI/UX Wireframing', 'Location Services Concept', 'Service Blueprinting', 'Feasibility Study'],
    features: [
      'Real-time GPS proximity matching between motorists and nearby mechanics',
      'Transparent flat-rate pricing estimation for towing, tire repairs, and fuel delivery',
      'Dual interface flow for stranded drivers and service provider mechanic hubs',
      'Instant emergency SOS alert trigger for highway safety support'
    ],
    outcomes: [
      'Awarded top project concept rating in Action Learning Venture Development coursework',
      'Complete wireframe and revenue model prototype ready for tech incubation'
    ],
    role: 'Product Strategist & Concept Architect',
    period: 'Action Learning Project'
  }
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Power BI',
    category: 'technical',
    proficiency: 85,
    iconName: 'BarChart3',
    description: 'Data transformation, DAX expressions, interactive business intelligence dashboard design.'
  },
  {
    name: 'MS Office Suite',
    category: 'technical',
    proficiency: 92,
    iconName: 'FileSpreadsheet',
    description: 'Advanced Excel analytics, executive PowerPoint pitch decks, Word documentation.'
  },
  {
    name: 'Critical Thinking',
    category: 'professional',
    proficiency: 90,
    iconName: 'Brain',
    description: 'Evaluating venture feasibility, diagnosing operational bottlenecks, logical problem solving.'
  },
  {
    name: 'Communication & Coordination',
    category: 'professional',
    proficiency: 95,
    iconName: 'MessageSquare',
    description: 'Stakeholder management, mentor-founder facilitation, clear multi-team alignment.'
  },
  {
    name: 'Creativity & Innovation Mindset',
    category: 'professional',
    proficiency: 88,
    iconName: 'Lightbulb',
    description: 'Out-of-the-box business models, ecosystem program design, creative campaign ideation.'
  },
  {
    name: 'Design Thinking',
    category: 'professional',
    proficiency: 86,
    iconName: 'Compass',
    description: 'Empathy mapping, user-centric problem definition, rapid prototyping and validation.'
  },
  {
    name: 'Problem Solving',
    category: 'professional',
    proficiency: 91,
    iconName: 'CheckCircle2',
    description: 'Root-cause analysis, crisis management, structured decision-making under uncertainty.'
  }
];

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Managing Change in Organization',
    issuer: 'NPTEL',
    platform: 'NPTEL Online Certification',
    badge: 'NPTEL Certified',
    description: 'Comprehensive study of organizational transformation, leadership strategies, structural adaptation, and change management frameworks.',
    skills: ['Change Management', 'Organizational Leadership', 'Structural Adaptation', 'Strategic Planning']
  },
  {
    id: 'cert-2',
    title: 'Sales & Distribution Management',
    issuer: 'NPTEL',
    platform: 'NPTEL Online Certification',
    badge: 'NPTEL Certified',
    description: 'In-depth concepts in channel management, sales force motivation, supply chain distribution logistics, and revenue optimization.',
    skills: ['Sales Strategy', 'Channel Distribution', 'Revenue Management', 'Supply Chain Basics']
  },
  {
    id: 'cert-3',
    title: 'Social Entrepreneurship',
    issuer: 'HP LIFE',
    platform: 'HP LIFE Learning Institute',
    badge: 'HP Certified',
    description: 'Building sustainable social enterprises, double-bottom-line impact metrics, community engagement, and social value proposition design.',
    skills: ['Social Impact', 'Sustainable Business', 'Community Engagement', 'Value Proposition']
  },
  {
    id: 'cert-4',
    title: 'Idea To Marketplace',
    issuer: 'Coursera',
    platform: 'Coursera Global',
    badge: 'Coursera Verified',
    description: 'Frameworks for taking academic and technological innovations from initial concept stage to commercial market viability.',
    skills: ['Venture Commercialization', 'Market Entry Strategy', 'Customer Validation', 'Business Model Canvas']
  },
  {
    id: 'cert-5',
    title: 'Entrepreneurship and Business Essentials',
    issuer: 'Udemy',
    platform: 'Udemy Academy',
    badge: 'Udemy Certified',
    description: 'Core fundamentals of financial management, business registration, unit economics, lean startup methodologies, and pitching.',
    skills: ['Lean Startup', 'Unit Economics', 'Venture Pitching', 'Business Fundamentals']
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'MBA in Innovation, Entrepreneurship & Venture Development',
    specialization: 'Incubation, Venture Scaling & Business Strategy',
    institution: 'Knowledge Institute of Technology',
    location: 'Kakapalayam, Salem',
    period: '2024 – 2026',
    score: '8.8',
    scoreLabel: 'CGPA',
    highlights: [
      'Specialized curriculum focused on live incubation, startup feasibility, and venture acceleration.',
      'Active coordinator in Institution’s Innovation Council (IIC) and entrepreneurship conclaves.',
      'Top academic standing with 8.8 CGPA across advanced venture management modules.'
    ]
  },
  {
    id: 'edu-2',
    degree: 'Bachelor of Commerce (Computer Applications)',
    specialization: 'Commerce, Financial Accounting & IT Fundamentals',
    institution: 'Paavai Arts & Science College',
    location: 'Namakkal, Tamil Nadu',
    period: '2020 – 2023',
    score: '7.5 / 75%',
    scoreLabel: 'CGPA',
    highlights: [
      'Solid foundation in corporate accounting, financial analysis, business law, and computer software.',
      'Led student event organizing committees and inter-college commerce symposiums.',
      'Graduated with First Class distinction in Commerce with Computer Applications.'
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Tamil Nadu Global Startup Summit',
    organizer: 'StartupTN at CODISSIA',
    location: 'Coimbatore',
    date: '2026',
    description: 'Engaged with prominent founders, venture capitalists, ecosystem leaders, and government policymakers to gain insights on emerging deep-tech startups.',
    tag: 'Global Summit',
    icon: 'Globe'
  },
  {
    id: 'ach-2',
    title: 'Startup Thiruvizha',
    organizer: 'StartupTN Regional Ecosystem',
    location: 'Madurai',
    date: 'Sep 2024',
    description: 'Gained direct hands-on exposure to diverse startup business models, grassroots entrepreneurship journeys, and rural innovation showcases.',
    tag: 'Flagship Event',
    icon: 'Sparkles'
  },
  {
    id: 'ach-3',
    title: 'Startup Conclave',
    organizer: 'VET',
    location: 'Erode',
    date: '2024 - 2025',
    description: 'Deepened understanding of emerging innovation trends, venture growth strategies, and institutional startup incubator support systems.',
    tag: 'Conclave Delegate',
    icon: 'Award'
  },
  {
    id: 'ach-4',
    title: 'NEP 2020 Online Quiz Competition',
    organizer: 'KIOT-IIC & iStart MXincubator Foundation',
    location: 'Online',
    date: '2024',
    description: 'Participated and earned recognition for comprehensive knowledge in National Education Policy 2020 innovation and entrepreneurship thrust areas.',
    tag: 'National Quiz',
    icon: 'Trophy'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'StartupTN Founder & Mentor Meetup',
    category: 'Internship',
    image: '/assets/images/white-silk.png',
    date: 'Feb 2026',
    description: 'Coordinating founder evaluation and mentor matching sessions at StartupTN Coimbatore hub.',
    location: 'Coimbatore'
  },
  {
    id: 'gal-2',
    title: 'Tamil Nadu Global Startup Summit CODISSIA',
    category: 'Summits',
    image: '/assets/images/road-assist.png',
    date: '2026',
    description: 'Interacting with ecosystem builders and venture leaders at the CODISSIA trade complex.',
    location: 'Coimbatore'
  },
  {
    id: 'gal-3',
    title: 'Startup Thiruvizha Grassroots Expo',
    category: 'Events',
    image: '/assets/images/white-silk.png',
    date: 'Sep 2024',
    description: 'Exploring grassroots innovation stalls and rural entrepreneurship showcases in Madurai.',
    location: 'Madurai'
  },
  {
    id: 'gal-4',
    title: 'Salem Silk Cluster Field Research',
    category: 'Mentoring Sessions',
    image: '/assets/images/white-silk.png',
    date: '2025',
    description: 'Primary data collection and artisan interviews for White Silk Rejuvenation project.',
    location: 'Salem'
  },
  {
    id: 'gal-5',
    title: 'Startup Conclave VET Interactive Session',
    category: 'Startup Meetups',
    image: '/assets/images/road-assist.png',
    date: '2024',
    description: 'Attending expert panel discussions on scalable venture models and seed funding.',
    location: 'Erode'
  },
  {
    id: 'gal-6',
    title: 'NPTEL & HP Professional Certification Award',
    category: 'Certificates',
    image: '/assets/images/white-silk.png',
    date: '2024',
    description: 'Receiving academic recognition for excellence in change management and social entrepreneurship.',
    location: 'Knowledge Institute of Technology'
  }
];

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Education', href: '#education' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];
