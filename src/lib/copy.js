// ONE file for every visible string on the page.
// Wording source: the operator's original site (portfolio-review portfolio.json and
// its section components), verbatim. Only obvious spelling typos are fixed, each marked TYPO FIX.
// Header words, h1, hero subline, proof labels and the two hero buttons come from the approved mock.
// Strings marked FUNCTIONAL are labels the page needs to work and are not operator wording yet.

export const WORDMARK = 'syed ahmed haider';

export const NAV_COPY = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

// Pages, shown after the section links.
export const PAGE_NAV = [
  { href: '/about/', label: 'About' },
  { href: '/writing/', label: 'Writing' },
];

export const HERO_COPY = {
  name: 'Syed Ahmed Haider',
  h1: 'Cloud and AI systems Engineer & Architect',
  subline: () =>
    'I am an experienced Full-Stack Software & Cloud Engineer and an Infrastructure Architect, doing agentic systems and platforms enablement.',
  email: 'Email me',
  resume: 'Download resume (PDF)',
  proofLabels: ['Shipped products and solutions', 'Years of experience', 'Apps daily users', 'Apps concurrent users'],
};

export const SECTION_TITLES = {
  work: 'My Projects',
  experience: 'Work History',
  skills: 'Skills',
  education: 'Education',
  certifications: 'Certifications',
  contact: "Let's Connect",
};

export const CONTACT_COPY = {
  heading: "Let's Connect",
  paragraph:
    "I'm open to talks, collaboration and questions on agentic AI, and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
  email: 'Email me',
  links: [
    { label: 'LinkedIn', key: 'linkedin' },
    { label: 'Github', key: 'github' },
  ],
};

export const EMAIL_SUBJECT = 'Hello from your site'; // FUNCTIONAL (kept from first attempt)

// Projects, in the original order. gitUrl set = open source entry that links to GitHub.
export const PROJECTS = [
  {
    title: 'Foundry',
    tags: ['Open Systems', 'Cloud'],
    image: 'foundry.svg',
    region: 'Open Source',
    subtitle: 'Autonomous Agentic Coding Control Plane',
    description: [
      'Persistent orchestration and control-plane for long-running agentic coding pipelines.',
      'Coordinates autonomous AI agents across multi-day lifecycles to prevent context loss.',
      'Deterministic validation, isolated git worktrees, and distributed state machine orchestration.',
    ],
    href: 'https://github.com/syedahmedhaidershah/foundry',
    page: '/projects/foundry/',
    duration: '2025-Present',
  },
  {
    title: 'EdgeKit',
    subtitle: 'Bring your systems to the edge, accessible from anywhere',
    description: [
      'I use it to connect my systems to the edge securely, so I can reach them from anywhere, and Foundry itself runs on it.',
      'Only I and the people I choose can reach them.',
    ],
    tags: ['Cloud'],
    image: 'edgekit-mark.png',
    plate: true,
    region: 'Bifrost5',
    href: 'https://bifrost5.com/edgekit/',
    page: '/projects/edgekit/',
    status: 'bifrost5.com/edgekit',
    duration: '2026',
  },
  {
    title: 'Marketing Studio',
    subtitle: 'From one idea to a whole campaign, approved by you',
    description: [
      'Share an idea and get films, posts and copy for every channel, ready to approve.',
      'Each step shows its price first, and nothing is spent without your yes.',
      'Every film is checked before you watch it, so you only see cuts that are ready.',
    ],
    tags: ['Web'],
    image: 'ms-film-poster.jpg',
    video: 'ms-film-hero.mp4',
    region: 'Bifrost5',
    href: 'https://bifrost5.com/marketing-studio/',
    page: '/projects/marketing-studio/',
    status: 'bifrost5.com/marketing-studio',
    duration: '2026',
  },
  {
    title: 'Cortex',
    subtitle: 'Agents and workflows that react to change as it happens',
    description: [
      'Connects agents and platforms, so a change reaches the work it affects while that work is still running.',
      'Agents working near a change hear about it. The rest are left alone.',
    ],
    tags: ['Cloud'],
    image: 'cortex.svg',
    region: 'Bifrost5',
    href: 'https://bifrost5.com/cortex/',
    page: '/projects/cortex/',
    status: 'Coming soon',
    duration: '2026',
  },
  {
    title: 'MCP Local Ollama',
    tags: ['Open Systems'],
    image: 'mcp-ollama.svg',
    region: 'Open Source',
    subtitle: 'Phi-4-mini Inference Bridge',
    description: [
      'Model Context Protocol (MCP) server running Phi-4-mini via local Ollama inference.',
      'Reduces cloud LLM API costs while preserving developer privacy in local IDE workflows.',
      'Optimized JSON-RPC protocol implementation for rapid local agent execution.',
    ],
    href: 'https://github.com/syedahmedhaidershah/mcp-local-ollama',
    duration: '2026',
  },
  {
    title: 'Screen Mind',
    tags: ['Open Systems'],
    image: 'screen-mind.svg',
    region: 'Open Source',
    subtitle: 'Desktop Eye Strain & Screen Wellness',
    description: [
      'Cross-platform desktop application built with Tauri v2, Rust, and React.',
      'Automates the 20-20-20 eye strain rule with configurable work sessions and break reminders.',
      'Tracks session break adherence, screen time duration, and daily mood and energy check-ins.',
    ],
    href: 'https://github.com/syedahmedhaidershah/screen-mind',
    duration: '2025',
  },
  {
    title: 'Dutch State-Exams',
    tags: ['Web', 'Cloud'],
    image: 'digitest.nl.jpeg',
    region: 'Voorburg, Netherlands',
    subtitle: 'Remote Assessment & Proctoring Platform',
    description: [
      'A SaaS Remote Assessment platform, used for K-12 State examination during Covid-19 in Netherlands.',
      'Raised USD 500,000 in 2020.',
      'G-Workplace collaborated for enhancements, Testing.', // TYPO FIX: enhnacements
      'High Fault tolerance, Remote Proctoring and Disaster recovery was maintained for hundreds of students.',
    ],
    duration: '2019-2021',
  },
  {
    title: 'Largest EU Football Community',
    tags: ['Web', 'Cloud', 'Data'],
    image: '433.jpeg',
    region: 'Randstad, Netherlands',
    subtitle: 'Super-App & Stadium IoT Infrastructure',
    description: [
      'A Fan-Engagement Super App for the largest football Community in Europe.',
      'Tailor made content was pushed to 50,000 Active Concurrent and 1.5M+ users daily during FIFA 2022.',
      'Sensors and Analytics Products are available online for monitoring player performance.',
      'The app was platform was distributed across 25 microservices on AWS & GCP.', // TYPO FIX: accross
    ],
    duration: '2021-2023',
  },
  {
    title: 'Huge Coffee & Ventures Giant',
    tags: ['Cloud'],
    image: 'starbucks.jpeg',
    region: 'Seattle, United States',
    subtitle: 'Sites & Multi-Region Cloud Infrastructure',
    description: [
      'Solutions and Infrastructure for sites/ventures of a Global Coffee giant with 500M+ Daily Active users and 6.5M+ Active concurrent users.',
      'Infrastructure was spread across multi-region Kubernetes clusters.',
      'Used Open-source technologies allowing full-text search across 1000s of products & blogs in milliseconds.',
    ],
    duration: '2023-2024',
  },
  {
    title: 'Computer Vision Platform',
    tags: ['Cloud', 'Data', 'Web'],
    image: 'vidan.jpeg',
    region: 'Texas, United States',
    subtitle: 'Video Intelligence & Worker Safety Analytics',
    description: [
      'Enhances productivity by identifying patterns and increased energy hours of Workforce.',
      'Integrations with 3rd Party systems and APIs for data enrichment and cleaning.',
      'Irregularity detection for field & instruments saving millions of customers machinery.',
      'Quality Control & Safety for Employees and workforce.',
    ],
    duration: '2021-2022',
  },
  {
    title: 'Personal Computing Pioneer',
    tags: ['Cloud', 'Data', 'Web'],
    image: 'microsoft.jpeg',
    region: 'Washington, United States',
    subtitle: 'Public Blogs & Scale Platforms (80s OS Pioneer)',
    description: [
      'Maintained infrastructure and solutions for a pioneer in Personal Computing OS from 80s.',
      'Highly available and scalable infrastructure for 1000s of daily users.',
      'Setup CI/CD pipelines and Automations',
      'Engaged in DevOps, Architecture and SysAdmin tasks for ensuring high availability and performance of systems.', // TYPO FIX: Archtiecture
    ],
    duration: '2023-2024',
  },
];

export const EXPERIENCE_ROWS = [
  { position: 'Senior Software Engineer', company: 'Agoda Services Co. Ltd.', duration: 'March 2025 - Present', description: ['Engineering Microservices and APIs to make the Agoda Flight systems, platforms and services great.', 'Building agentic systems, workflows, platforms and integrations.', 'Driving adoption for measurable benefits.'] },
  { position: 'Software Engineer - Systems & Backend', company: '10Up Inc.', duration: 'Aug 2023 - Aug 2024', description: 'Engineering Node.js Microservices supporting 500M+ DAU and up to 6M concurrent users. Architecting cloud solutions and managing CloudOps/DevOps tasks, including Kubernetes provisioning and backend deployments for enhanced visibility and fault tolerance.' },
  { position: 'Lead Software Engineer - Backend', company: 'CloudPrimero (433 Football x CP)', duration: 'May 2022 - Aug 2023', description: 'Led backend and cloud architecture for 433 Home of Football Super App, scaling infrastructure for 1.5M+ daily users and 50k concurrent users. Managed a team of 11 engineers across 6 squads, optimized API performance by up to 50x, and utilized AWS tools for enhanced visibility.' },
  { position: 'Team Lead Software Engineer, Architect', company: 'Liquid Technologies', duration: 'Sep 2021 - May 2022', description: 'Engineered solutions and managed a team of 5 engineers. Designed architecture and infrastructure solutions while improving strategies and processes, and collaborated on DevOps and CI/CD efforts.' },
  { position: 'Lead Software Engineer, Architect', company: 'Digitest.nl', duration: 'Sep 2019 - Sep 2021', description: 'Served as Lead Engineer and Solution Architect, heading a team of 25+. Developed high-performance APIs with sub-millisecond response times and improved response times by up to 35x. Automated CI/CD pipelines and implemented a refined UI/UX.' },
  { position: 'Senior Software Engineer', company: 'Pulsate Technologies', duration: 'May 2018 - Sep 2019', description: 'Engineered scalable solutions for clients, supporting thousands of users. Developed an automated device discovery system, reducing deployment time from 2 hours to 5 minutes.' },
  { position: 'Senior Software Engineer - IoT & Cloud', company: 'Integraject', duration: 'Jul 2015 - May 2018', description: 'Built full-stack web solutions for multiple clients in IoT and cloud domains, contributing to scalable software engineering efforts.' },
];

export const SKILL_GROUPS = [
  { group: 'Agentic AI and Control Systems', items: [
    { name: 'Agent Orchestration', icon: null },
    { name: 'Model Context Protocol (MCP)', icon: null },
    { name: 'Autonomous Coding Control Planes', icon: null },
    { name: 'Local LLM Inference (Ollama)', icon: null },
    { name: 'Multi-Agent Architectures', icon: null },
    { name: 'Persistent State for Long-Lived Workflows', icon: null },
    { name: 'Deterministic Verification & Sandboxing', icon: null },
  ] },
  { group: 'Programming Languages and Frameworks', items: [
    { name: 'Node.js', icon: 'nodejs-original.svg' },
    { name: 'Nest.js', icon: 'nestjs-original.svg' },
    { name: 'Angular 2+', icon: 'angular-original.svg' },
    { name: 'React', icon: 'react-original.svg' },
    { name: 'Javascript', icon: 'javascript-original.svg' },
    { name: 'TypeScript', icon: 'typescript-original.svg' },
    { name: 'Python', icon: 'python-original.svg' },
    { name: 'RxJS', icon: null },
  ] },
  { group: 'Databases', items: [
    { name: 'MongoDB', icon: 'mongodb-original.svg' },
    { name: 'MS SQL', icon: 'azuresqldatabase-original.svg' },
    { name: 'MySQL', icon: 'mysql-original.svg' },
    { name: 'Redis', icon: 'redis-original.svg' },
    { name: 'PostgreSQL', icon: 'postgresql-original.svg' },
    { name: 'Galera', icon: null },
    { name: 'Sentinel', icon: null },
    { name: 'Redis-TS', icon: null },
    { name: 'AWS RDS', icon: null },
    { name: 'AWS DynamoDB', icon: 'dynamodb-original.svg' },
  ] },
  { group: 'Cloud and Infrastructure', items: [
    { name: 'AWS', icon: 'amazonwebservices-original-wordmark.svg' },
    { name: 'AWS EC2', icon: null },
    { name: 'AWS EKS', icon: null },
    { name: 'AWS ECR', icon: null },
    { name: 'AWS Fargate', icon: null },
    { name: 'AWS CloudWatch', icon: null },
    { name: 'AWS CloudFront', icon: null },
    { name: 'AWS API Gateway', icon: null },
    { name: 'AWS WAF', icon: null },
    { name: 'AWS ALB / NLB', icon: null },
    { name: 'AWS EC2 Auto-scaling', icon: null },
    { name: 'AWS SQS', icon: null },
    { name: 'AWS Lambda', icon: null },
    { name: 'AWS SDK', icon: null },
    { name: 'AWS CLI', icon: null },
    { name: 'AWS S3', icon: null },
    { name: 'AWS Route53', icon: null },
    { name: 'AWS SNS', icon: null },
    { name: 'AWS SES', icon: null },
    { name: 'AWS X-Ray', icon: null },
    { name: 'AWS CloudFormation', icon: null },
    { name: 'Terraform', icon: 'terraform-original.svg' },
    { name: 'Docker', icon: 'docker-original.svg' },
    { name: 'Kubernetes', icon: 'kubernetes-original.svg' },
    { name: 'Prometheus', icon: 'prometheus-original.svg' },
    { name: 'Grafana', icon: 'grafana-original.svg' },
    { name: 'Nginx', icon: 'nginx-original.svg' },
  ] },
  { group: 'DevOps and CI/CD', items: [
    { name: 'CI/CD', icon: null },
    { name: 'Ansible', icon: 'ansible-original.svg' },
    { name: 'Github', icon: null },
    { name: 'Gitlab', icon: 'gitlab-original.svg' },
    { name: 'Bitbucket', icon: 'bitbucket-original.svg' },
  ] },
  { group: 'Monitoring and Logging', items: [
    { name: 'Graylog', icon: null },
    { name: 'Datadog', icon: null },
    { name: 'Zabbix', icon: null },
  ] },
  { group: 'Architecture and Design', items: [
    { name: 'Infrastructure Design', icon: null },
    { name: 'Systems Engineering', icon: null },
    { name: 'Microservices', icon: null },
    { name: 'Data Warehousing', icon: null },
    { name: 'Cloud Architecture', icon: null },
    { name: 'Solution Architecture', icon: null },
    { name: 'Distributed Computing', icon: null },
    { name: 'SE Principles', icon: null },
  ] },
];

export const EDUCATION_ROWS = [
  { degree: 'Bachelor of Engineering', major: 'Computer Systems Engineering (Electrical)', institute: 'Usman Institute of Technology', duration: '2015-2023' },
];

export const CERTIFICATION_ROWS = [
  { name: 'Scala Essential Training', organization: 'Linkedin (NASBA), RockTheJVM', issueDate: 'March 2025' },
  { name: 'Amazon Web Services: Data Analytics', organization: 'Linkedin (NASBA)', issueDate: 'Sep 2024' },
  { name: 'Azure Bicep & DevOps for Infra as Code: Beginner to Ninja', organization: 'Udemy', issueDate: 'Aug 2023' },
];

// FUNCTIONAL labels (not operator wording, pending)
export const UI_COPY = {
  skip: 'Skip to content', // from the approved mock
  mainNav: 'Main navigation',
  newTab: '(opens in new tab)',
  toLight: 'Switch to light theme',
  toDark: 'Switch to dark theme',
  footerEmail: 'Email',
  footerGithub: 'Github',
  footerLinkedin: 'LinkedIn',
  backToTop: 'Back to top',
};

// Carried over from the first attempt, not operator wording, pending.
export const NOT_FOUND_COPY = {
  title: 'This page does not exist',
  text: 'The link may be old. Everything lives on the home page.',
  home: 'Back to home',
};

// Project filter tabs and card status lines (original site wording).
export const FILTERS = ['All', 'Open Systems', 'Cloud', 'Web', 'Data'];
export const CARD_COPY = {
  openSource: 'Open Source',
  nda: 'NDA / Confidential Source Code',
  ip: 'IP Protected',
  filterLabel: 'Project filter', // FUNCTIONAL
};

// Dot field band. Labels are the spec's proof labels (HERO_COPY.proofLabels[2], [3]).
export const DOT_COPY = {
  ariaLabel: 'Dot field, each dot stands for 250,000 users', // FUNCTIONAL
  legend: '1 dot = 250,000 users', 
};
