export const COMPANY = {
  name: 'Codeo Soft Solutions',
  tagline: 'Building the Digital Future Together',
  subtitle: 'IT Solutions & Digital Transformation',
  website: 'https://codeosoftsolutions.com/',
  websiteDisplay: 'codeosoftsolutions.com',
  email: 'codeosoftsolutions@gmail.com',
  phoneDisplay: '+91 92475 42054',
  phoneHref: 'tel:+919247542054',
  whatsappHref: 'https://wa.me/919247542054',
  instagramHandle: '@codeo_soft_solutions',
  instagramHref: 'https://www.instagram.com/codeo_soft_solutions/',
  address: '3rd Floor, 247A, Street Number 11, HMT Hills, Kukatpally, Hyderabad, Telangana, India',
  year: 2025,
};

export const MEDIA = {
  heroMidnight: '/src/assets/images/hero_midnight_tech_1798616126595.jpg',
  heroStudio: '/src/assets/images/hero_studio_1798615491301.jpg',
  customSoftware: '/src/assets/images/service_custom_software_1798615491019.jpg',
  webMobile: '/src/assets/images/service_web_mobile_1798615491956.jpg',
  whyChooseTeam: '/src/assets/images/why_choose_team_1798615492804.jpg',
  platformShowcase: '/src/assets/images/platform_showcase_1798616127633.jpg',
};

export const HERO_METRICS = [
  { value: '100+', label: 'Projects Delivered', detail: 'Across industries and scales' },
  { value: '9+', label: 'Clients & Partners', detail: '7+ active clients · 2 MOU partners' },
  { value: '5+', label: 'Years Experience', detail: 'Full-cycle software engineering' },
  { value: '24/7', label: 'Continuous Support', detail: 'Always-on monitoring & care' },
];

export const FOUNDERS = [
  {
    name: 'Deepthi Chowdary',
    initials: 'DC',
    role: 'Founder',
    bio: 'Leads Codeo Soft Solutions with a clear vision to make reliable, future-ready technology accessible to businesses — guiding client partnerships, product strategy, engineering standards, and training initiatives.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Tailored to Your Goals',
    description: 'Software that aligns precisely with your business vision and operational objectives.',
  },
  {
    number: '02',
    title: 'Agile & On-Time Delivery',
    description: 'Structured planning with agile execution — delivered cleanly on every project.',
  },
  {
    number: '03',
    title: 'Scalable Cloud Infrastructure',
    description: 'Secure, intelligent cloud solutions that grow alongside expanding user demand.',
  },
  {
    number: '04',
    title: 'Strategic IT Consulting',
    description: 'Expert guidance to optimize performance and accelerate digital transformation.',
  },
];

export const PURPOSE = {
  mission:
    'To empower businesses through smart technology solutions that drive efficiency, innovation, and long-term success. We simplify complex challenges with intelligent software that delivers measurable results for every client we serve.',
  vision:
    'To become a trusted global technology partner known for innovation, quality, and sustainable digital transformation — creating a future where every business, regardless of size, can harness the full potential of technology.',
};

export const SERVICE_FILTERS = [
  { id: 'all', label: 'All Services' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'strategy', label: 'Strategy & Cloud' },
  { id: 'delivery', label: 'Delivery & Support' },
];

export const SERVICES = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software Development',
    shortDescription:
      'Tailored software solutions that align precisely with your business goals, turning complex ideas into reliable applications.',
    overview:
      'Off-the-shelf software breaks down when your workflows are your competitive advantage. We design, architect, and build custom applications that fit your exact operations, integrate cleanly with existing systems, and remain maintainable as your team grows.',
    category: 'engineering',
    categoryLabel: 'Engineering',
    featured: true,
    image: MEDIA.customSoftware,
    imageAlt:
      'Minimalist software architecture workspace with wireframe grid on laptop and engineering notebook',
    deliverables: [
      'System architecture and technical specification',
      'Full-stack application build with modular APIs',
      'Third-party ERP, CRM, and payment integrations',
      'Automated test coverage and deployment documentation',
    ],
    capabilities: ['API Design', 'Business Automation', 'Legacy Modernization', 'Database Modeling'],
    idealFor: 'Organizations replacing manual spreadsheets or outgrowing rigid SaaS tools',
  },
  {
    id: 'web-mobile',
    number: '02',
    title: 'Mobile & Web App Development',
    shortDescription:
      'Responsive, high-performance web and mobile applications crafted for user engagement and measurable business growth.',
    overview:
      'From responsive customer portals to cross-platform iOS and Android applications, we build digital products that load quickly, scale smoothly across screen sizes, and stay intuitive under heavy daily use.',
    category: 'engineering',
    categoryLabel: 'Engineering',
    featured: true,
    image: MEDIA.webMobile,
    imageAlt:
      'Sleek matte laptop beside a smartphone displaying clean geometric interface planes',
    deliverables: [
      'Responsive web application and design system',
      'iOS and Android mobile app engineering',
      'Authentication, role permissions, and offline-ready flows',
      'App store release readiness and performance tuning',
    ],
    capabilities: ['Web Platforms', 'Mobile Apps', 'UI Engineering', 'Accessibility'],
    idealFor: 'Startups launching new digital products and businesses expanding customer self-service',
  },
  {
    id: 'it-consulting',
    number: '03',
    title: 'IT Consulting & Digital Strategy',
    shortDescription:
      'Strategic technology consulting to optimize performance, reduce costs, and guide your digital transformation initiatives.',
    overview:
      'Make high-stakes technical decisions with clarity. We evaluate your current stack, identify operational bottlenecks, and deliver actionable execution plans aligned directly to your budget and business goals.',
    category: 'strategy',
    categoryLabel: 'Strategy & Cloud',
    deliverables: [
      'Technology stack and architecture assessment',
      'Digital transformation roadmap with clear milestones',
      'Vendor evaluation and integration feasibility reviews',
      'Security, scalability, and cost-optimization recommendations',
    ],
    capabilities: ['Architecture Audits', 'Technical Roadmaps', 'Stack Selection', 'Process Mapping'],
    idealFor: 'Leadership teams planning a major platform upgrade or new digital initiative',
  },
  {
    id: 'cloud-digital',
    number: '04',
    title: 'Cloud & Digital Solutions',
    shortDescription:
      'Secure cloud integration, automation, and scalable infrastructure built so your business operates smarter and faster.',
    overview:
      'Move beyond fragile hosting and manual releases. We modernize infrastructure, automate CI/CD deployments, and configure dependable cloud foundations so your applications stay fast, secure, and ready for growth.',
    category: 'strategy',
    categoryLabel: 'Strategy & Cloud',
    deliverables: [
      'Cloud architecture setup and environment isolation',
      'Seamless migration of applications and databases',
      'CI/CD release pipelines and backup automation',
      'Resource sizing and ongoing cloud cost controls',
    ],
    capabilities: ['Cloud Migration', 'DevOps Pipelines', 'Infrastructure Design', 'Data Security'],
    idealFor: 'Growing companies needing higher reliability, faster releases, and predictable scaling',
  },
  {
    id: 'project-management',
    number: '05',
    title: 'Project Management',
    shortDescription:
      'Structured planning and agile methodologies ensuring every project is delivered on time, within budget, to high standards.',
    overview:
      'Great engineering requires disciplined coordination. Our project managers align stakeholders, track scope and dependencies early, and keep every release moving smoothly on schedule without surprises.',
    category: 'delivery',
    categoryLabel: 'Delivery & Support',
    deliverables: [
      'Detailed project charter, timeline, and milestone plan',
      'Sprint planning, backlog prioritization, and status reporting',
      'Risk identification and cross-team dependency tracking',
      'Structured UAT sign-off and launch coordination',
    ],
    capabilities: ['Agile Delivery', 'Stakeholder Alignment', 'Risk Tracking', 'Release Planning'],
    idealFor: 'Teams managing complex software rollouts or multi-vendor digital initiatives',
  },
  {
    id: 'support-maintenance',
    number: '06',
    title: 'Continuous Technical Support',
    shortDescription:
      'Ongoing maintenance, 24/7 monitoring, and responsive support to keep your systems running reliably beyond deployment.',
    overview:
      'Shipping is the start of your software lifecycle, not the end. We stand behind every system we build with dependable maintenance, proactive updates, and rapid technical troubleshooting so your business stays uninterrupted.',
    category: 'delivery',
    categoryLabel: 'Delivery & Support',
    deliverables: [
      'Scheduled dependency, OS, and security updates',
      'Issue triage, root-cause fixes, and performance tuning',
      'Uptime checks, backup verification, and incident response',
      'Ongoing feature enhancements and usability refinements',
    ],
    capabilities: ['24/7 Monitoring', 'Security Patching', 'Bug Resolution', 'Performance Tuning'],
    idealFor: 'Businesses that need a long-term engineering partner to keep critical systems running',
  },
];

export const FLAGSHIP_PRODUCT = {
  name: 'Codeo Smart Platform',
  eyebrow: 'Flagship Product',
  headline: 'A unified platform built for modern teams to collaborate, track, and scale.',
  description:
    'Engineered by Codeo Soft Solutions to bring departments together, automate progress visibility, and grow effortlessly from a 5-person startup to an enterprise operation.',
  image: MEDIA.platformShowcase,
  imageAlt: 'Laptop displaying clean abstract blue and teal modular dashboard panels',
  features: [
    {
      number: '01',
      title: 'Real-time Team Collaboration',
      description:
        'Seamless communication and coordination across departments in real time without workflow friction.',
    },
    {
      number: '02',
      title: 'Smart Project Tracking',
      description:
        'Intelligent workflow management with automated progress tracking and actionable delivery insights.',
    },
    {
      number: '03',
      title: 'Scalable Architecture',
      description:
        'Built to grow with your business — from an agile 5-person startup to a multi-team enterprise.',
    },
  ],
  metrics: [
    { value: '99.9%', label: 'Live System Uptime' },
    { value: '94%', label: 'Team Collaboration Score' },
    { value: '97%', label: 'On-Time Delivery Rate' },
    { value: '98%', label: 'Client Satisfaction' },
  ],
};

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand Business Goals Deeply',
    description:
      'We begin by listening — understanding your vision, challenges, and objectives before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Plan Strategically, Execute Efficiently',
    description:
      'A structured roadmap aligned with your goals, delivered with agile precision and zero compromise.',
  },
  {
    number: '03',
    title: 'Transparent Communication',
    description:
      'You are never in the dark. Regular updates and open dialogue keep your team in control at every step.',
  },
  {
    number: '04',
    title: 'On Time, Uncompromised Quality',
    description:
      'Deadlines are respected and engineering quality is non-negotiable across every single release.',
  },
  {
    number: '05',
    title: 'Continuous Support & Improvement',
    description:
      'Our relationship grows beyond deployment — acting as your long-term technology partner.',
  },
];

export const STAGE_PROFILES = [
  {
    id: 'startup',
    label: 'Startups',
    headline: 'Move from validated concept to scalable product without technical debt.',
    summary:
      'Turn early product ideas into focused, launch-ready web and mobile software designed to iterate rapidly as customer feedback rolls in.',
    recommendedServices: [
      'Mobile & Web App Development',
      'Custom Software Development',
      'Cloud & Digital Solutions',
    ],
    deliveryFocus: [
      'Prioritized MVP scope focused on core user value',
      'Flexible architecture ready for future feature expansion',
      'Fast iterative releases with clear milestone reviews',
    ],
    cadence: 'Weekly sprint demos and rapid release cycles',
  },
  {
    id: 'small-business',
    label: 'Small Businesses',
    headline: 'Streamline daily operations and build stronger digital customer experiences.',
    summary:
      'Replace fragmented spreadsheets and manual follow-ups with reliable custom tools, modern customer portals, and dependable ongoing support.',
    recommendedServices: [
      'Custom Software Development',
      'IT Consulting & Digital Strategy',
      'Continuous Technical Support',
    ],
    deliveryFocus: [
      'Workflow automation that removes repetitive admin work',
      'Seamless integration with accounting, CRM, and payment tools',
      'Practical rollout training and responsive post-launch support',
    ],
    cadence: 'Bi-weekly milestone updates with hands-on onboarding',
  },
  {
    id: 'enterprise',
    label: 'Enterprises',
    headline: 'Modernize mission-critical platforms with disciplined governance and scale.',
    summary:
      'Partner with senior engineers and project leaders to execute complex integrations, cloud migrations, and long-term platform evolution safely.',
    recommendedServices: [
      'Cloud & Digital Solutions',
      'Project Management',
      'IT Consulting & Digital Strategy',
    ],
    deliveryFocus: [
      'Architecture modernization with minimal operational disruption',
      'Structured governance, documentation, and stakeholder reporting',
      'Long-term technical maintenance and capacity planning',
    ],
    cadence: 'Formal release governance with executive progress reviews',
  },
];

export const CLIENT_FILTERS = [
  { id: 'all', label: 'All Partners (9)' },
  { id: 'active', label: 'Active Clients (7)' },
  { id: 'mou', label: 'MOU Partners (2)' },
];

export const CLIENTS = [
  {
    id: 'imsa',
    number: '01',
    initials: 'IM',
    name: 'IMSA',
    fullName: 'Indian Memory Sports Academy',
    lead: 'Dr. P. Srinivas Kumar',
    type: 'active',
    typeLabel: 'Active Client',
    featured: true,
    sector: 'Education & Sports',
    summary:
      'A valued long-standing strategic partner working with Codeo Soft Solutions for comprehensive digital services spanning web development, IT consulting, and tailored software solutions that power operational efficiency and digital presence.',
    services: ['Web Development', 'IT Consulting', 'Custom Software'],
    highlights: [
      'End-to-end digital presence and responsive web platform',
      'Tailored administrative software supporting academy operations',
      'Ongoing technology consulting and continuous platform support',
    ],
  },
  {
    id: 'cmax',
    number: '02',
    initials: 'CM',
    name: 'CMax',
    fullName: 'CMax',
    type: 'active',
    typeLabel: 'Active Client',
    sector: 'Enterprise Growth',
    summary:
      'Delivering scalable digital solutions and strategic technology support to help CMax achieve its business goals and accelerate sustainable growth.',
    services: ['Digital Solutions', 'Technical Support', 'IT Consulting'],
    highlights: [
      'Scalable architecture tailored for rapid expansion',
      'Strategic technology planning and execution support',
      'Responsive ongoing technical maintenance',
    ],
  },
  {
    id: 'urban-wright',
    number: '03',
    initials: 'UW',
    name: 'Urban Wright',
    fullName: 'Urban Wright',
    type: 'active',
    typeLabel: 'Active Client',
    sector: 'Real Estate & Development',
    summary:
      'Partnering with Urban Wright to craft refined digital experiences that reflect their brand vision and drive meaningful engagement with their audience.',
    services: ['Web Development', 'UI Engineering', 'Digital Experience'],
    highlights: [
      'Refined brand-aligned responsive web presence',
      'Performance-tuned pages engineered for audience engagement',
      'Clean content presentation tailored to real estate buyers',
    ],
  },
  {
    id: 'luxora-harvest',
    number: '04',
    initials: 'LH',
    name: 'Luxora Harvest',
    fullName: 'Luxora Harvest',
    type: 'active',
    typeLabel: 'Active Client',
    sector: 'Agri-Exports & Luxury Commerce',
    summary:
      'Supporting Luxora Harvest with premium digital solutions that align with their identity — blending luxury brand positioning with high-performance technology delivery.',
    services: ['Web Development', 'Digital Strategy', 'Brand Positioning'],
    highlights: [
      'High-performance showcase blending luxury visual craft with speed',
      'Scalable web architecture supporting international export presence',
      'Mobile-optimized customer journey across devices',
    ],
  },
  {
    id: 'echosia',
    number: '05',
    initials: 'EC',
    name: 'Echosia',
    fullName: 'Echosia',
    type: 'active',
    typeLabel: 'Active Client',
    sector: 'Digital Brand & Identity',
    summary:
      'Designed and developed a modern, responsive website for Echosia focused on brand identity, clean user experience, and dependable performance.',
    services: ['Web Development', 'Responsive Design', 'Performance Optimization'],
    highlights: [
      'Custom responsive design elevating overall digital identity',
      'Fast load times and intuitive cross-device navigation',
      'Structured layout built for clear storytelling',
    ],
  },
  {
    id: 'henrics',
    number: '06',
    initials: 'HT',
    name: 'Henrics Technologies',
    fullName: 'Henrics Technologies',
    type: 'active',
    typeLabel: 'Active Client',
    sector: 'Technology Infrastructure',
    summary:
      'Collaborating with Henrics Technologies on advanced technology solutions — building the digital infrastructure and software systems that power their service offerings.',
    services: ['Custom Software', 'Digital Infrastructure', 'Cloud Solutions'],
    highlights: [
      'Dependable backend systems supporting core service workflows',
      'Modernized digital infrastructure built for reliability',
      'Collaborative engineering partnership focused on scale',
    ],
  },
  {
    id: 'utkarasha',
    number: '07',
    initials: 'UT',
    name: 'Utkarasha',
    fullName: 'Utkarasha',
    type: 'active',
    typeLabel: 'Active Client',
    sector: 'Impact & Digital Strategy',
    summary:
      'Empowering Utkarasha with purpose-driven digital solutions — from web development to strategic consulting — helping them achieve their mission with clarity and impact.',
    services: ['Web Development', 'IT Consulting', 'Digital Solutions'],
    highlights: [
      'Purpose-driven digital platform designed for clarity and reach',
      'Strategic consulting guiding technology priorities',
      'Maintainable setup supporting ongoing growth',
    ],
  },
  {
    id: 'tritech',
    number: '08',
    initials: 'TR',
    name: 'Tritech',
    fullName: 'Tritech',
    type: 'mou',
    typeLabel: 'MOU Partner',
    sector: 'Joint Technology Delivery',
    summary:
      'A strategic Memorandum of Understanding with Tritech establishing a framework for collaborative technology initiatives, joint delivery of digital solutions, and mutual growth across shared markets and verticals.',
    services: ['Joint Delivery', 'Technology Collaboration', 'Digital Solutions'],
    highlights: [
      'Formal strategic MOU framework for joint engineering initiatives',
      'Combined delivery capabilities across shared technology verticals',
      'Long-term commitment to collaborative innovation',
    ],
  },
  {
    id: 'kissan-parivar',
    number: '09',
    initials: 'KP',
    name: 'Kissan Parivar',
    fullName: 'Kissan Parivar',
    type: 'mou',
    typeLabel: 'MOU Partner',
    sector: 'Agriculture & Rural Innovation',
    summary:
      'A formal partnership with Kissan Parivar committed to leveraging technology for agricultural and rural development — bringing accessible digital innovation to grassroots communities.',
    services: ['Agri-Tech Strategy', 'Accessible Platforms', 'Rural Innovation'],
    highlights: [
      'Formal MOU advancing technology for agricultural communities',
      'Focus on accessible, practical digital tools for rural impact',
      'Collaborative roadmap supporting sustainable growth',
    ],
  },
];

export const CLIENT_STATS = [
  { value: '9+', label: 'Clients & Partners' },
  { value: '7+', label: 'Active Clients' },
  { value: '2', label: 'MOU Partners' },
  { value: '5+', label: 'Industries Served' },
];

export const TRAINING_PROGRAMS = [
  {
    id: 'cybersecurity',
    number: '01',
    title: 'Cybersecurity',
    format: 'Hands-On Practical Training',
    audience: 'Students · Graduates · IT Professionals',
    shortDescription:
      'Build practical defensive and offensive security skills covering network protection, web vulnerabilities, and real-world threat assessment.',
    overview:
      'Learn how modern organizations protect digital systems against evolving threats. Our mentor-led Cybersecurity track emphasizes lab-driven exercises so learners move from core networking and security fundamentals to practical vulnerability analysis and safe remediation.',
    modules: [
      'Security fundamentals, networking protocols, and Linux essentials',
      'Web application security and common vulnerability classes (OWASP)',
      'Vulnerability assessment, threat modeling, and penetration testing basics',
      'Incident response workflows, access controls, and defensive hardening',
    ],
    outcomes: ['Security Labs', 'Threat Analysis', 'Web App Defense', 'Best Practices'],
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    format: 'Project-Based Full-Stack Track',
    audience: 'Beginners · Aspiring Developers · Career Switchers',
    shortDescription:
      'Master modern HTML, CSS, JavaScript, responsive UI engineering, backend APIs, and live deployment through real production projects.',
    overview:
      'Go beyond passive tutorials by designing, coding, and shipping working web applications. Guided by active engineers at Codeo Soft Solutions, learners build portfolio-ready websites and dynamic apps using clean, industry-standard practices.',
    modules: [
      'Core HTML5, modern CSS, responsive layouts, and accessibility',
      'JavaScript fundamentals, DOM mastery, and interactive UI logic',
      'Frontend frameworks, REST API integration, and database basics',
      'Version control (Git), performance optimization, and live hosting',
    ],
    outcomes: ['Responsive UI', 'JavaScript Apps', 'API Integration', 'Live Deployment'],
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    format: 'Strategy & Campaign Workshop',
    audience: 'Students · Entrepreneurs · Marketing Teams',
    shortDescription:
      'Learn search engine optimization, social media growth, content strategy, paid campaigns, and performance analytics for measurable reach.',
    overview:
      'Understand how modern brands attract, engage, and convert customers online. This practical program pairs proven digital marketing frameworks with live campaign planning so participants leave ready to grow real businesses.',
    modules: [
      'Search engine optimization (SEO): on-page, technical, and keyword research',
      'Social media strategy, content calendars, and brand storytelling',
      'Search & social paid advertising fundamentals and audience targeting',
      'Analytics tracking, conversion funnels, and campaign reporting',
    ],
    outcomes: ['SEO Strategy', 'Social Growth', 'Paid Campaigns', 'Analytics'],
  },
];

export const CAREER_VALUES = [
  {
    number: '01',
    title: 'Innovation',
    description: 'We push boundaries and embrace practical new technologies every day.',
  },
  {
    number: '02',
    title: 'Collaboration',
    description: 'Great ideas flourish in a culture of openness, respect, and teamwork.',
  },
  {
    number: '03',
    title: 'Excellence',
    description: 'We hold ourselves to high standards in everything we engineer and ship.',
  },
  {
    number: '04',
    title: 'Growth',
    description: 'Your career development is as important to us as every project milestone.',
  },
];

export const CAREER_FILTER_TABS = [
  { id: 'all', label: 'All Openings' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'business', label: 'Business' },
];

export const JOB_OPENINGS = [
  {
    id: 'xml-developer',
    number: '01',
    title: 'XML Developer',
    department: 'engineering',
    departmentLabel: 'Engineering',
    type: 'Full-Time',
    location: 'On-site · Hyderabad',
    summary:
      'We are looking for an XML Developer skilled in HTML, CSS, JavaScript, and modern XML frameworks to build responsive, high-performance structured applications.',
    responsibilities: [
      'Develop, transform, and maintain XML-driven web and enterprise applications',
      'Build clean, responsive interfaces using HTML, CSS, and JavaScript',
      'Collaborate closely with designers, QA, and backend teams on delivery milestones',
      'Optimize structured data processing, validation, and rendering performance',
    ],
    requirements: [
      'Strong foundation in HTML, CSS, JavaScript, and XML standards (XSLT, XPath, Schema)',
      'Attention to detail in structured data accuracy and browser compatibility',
      'Clear communication skills and a collaborative team mindset',
      'Eagerness to learn modern frameworks and engineering workflows',
    ],
  },
  {
    id: 'business-development-executive',
    number: '02',
    title: 'Business Development Executive',
    department: 'business',
    departmentLabel: 'Business',
    type: 'Full-Time',
    location: 'On-site · Hyderabad',
    summary:
      'Drive growth through lead generation, client acquisition, and relationship management — introducing our custom software, web, and digital solutions to growing businesses.',
    responsibilities: [
      'Identify and qualify new business opportunities across target industries',
      'Build and nurture lasting relationships with prospective and active clients',
      'Present Codeo Soft Solutions web, software, WordPress, and training offerings',
      'Coordinate discovery calls and proposals alongside the technical leadership team',
    ],
    requirements: [
      'Experience in lead generation, client acquisition, and account management',
      'Strong written and verbal communication with confident presentation skills',
      'Understanding of web development, digital marketing, or IT service sales',
      'Self-motivated, organized approach to pipeline tracking and follow-ups',
    ],
  },
];

export const CAREER_PERKS = [
  {
    number: '01',
    title: 'Flexible Work',
    description: 'Supportive work arrangements designed around focus, balance, and productivity.',
  },
  {
    number: '02',
    title: 'Learning & Growth',
    description: 'Access to courses, certifications, hands-on mentorship, and continuous upskilling.',
  },
  {
    number: '03',
    title: 'Meaningful Work',
    description: 'Contribute to live client software that streamlines real businesses and communities.',
  },
  {
    number: '04',
    title: 'Collaborative Culture',
    description: 'A team that shares knowledge openly, supports each other, and celebrates wins together.',
  },
  {
    number: '05',
    title: 'Modern Technologies',
    description: 'Work with contemporary tools and engineering frameworks across diverse projects.',
  },
  {
    number: '06',
    title: 'Multi-Industry Exposure',
    description: 'Gain practical experience delivering solutions across varied markets and domains.',
  },
];

