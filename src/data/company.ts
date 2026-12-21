export const ASSETS = {
  logo: '/src/assets/images/official/yaa_logo.png',
  heroArchitecture: '/src/assets/images/official/yaa_ai_visual.png',
  officialDigitalVisual: '/src/assets/images/official/yaa_feature_2514.png',
  productYaaConnectLogo: '/src/assets/images/official/yaa_frame_160.png',
  productDocMotezLogo: '/src/assets/images/official/yaa_frame_161.png',
  productYaaConnect: '/src/assets/images/product_yaa_connect_1797831903040.jpg',
  productDocMotez: '/src/assets/images/product_docmotez_1797831903349.jpg',
  teamGroup: '/src/assets/images/official/yaa_team_group.jpg',
  teamAnniversary: '/src/assets/images/official/yaa_team_anniversary.jpg',
  teamLunch: '/src/assets/images/official/yaa_team_lunch.jpg',
  teamOffice: '/src/assets/images/official/yaa_team_office.jpg',
  aboutStudio: '/src/assets/images/official/yaa_team_group.jpg',
  caseAiSystems: '/src/assets/images/case_ai_systems_1797831901626.jpg',
  caseCloudEnterprise: '/src/assets/images/case_cloud_enterprise_1797831903456.jpg',
} as const;

export interface ClientItem {
  id: string;
  name: string;
  sector: string;
  logo: string;
}

export const CLIENTS: ClientItem[] = [
  {id: 'polyhills', name: 'POLYhills', sector: 'Wires & Cables Manufacturing', logo: '/src/assets/images/clients/polyhills.png'},
  {id: 'lucas-tvs', name: 'Lucas TVS', sector: 'Automotive Electrical Systems', logo: '/src/assets/images/clients/lucas_tvs.png'},
  {id: 'gmk-salem', name: 'Government Mohan Kumaramangalam Medical College & Hospital - Salem', sector: 'Healthcare & Government', logo: '/src/assets/images/clients/gmk_medical_salem.png'},
  {id: 'tiruppur-corp', name: 'Tiruppur City Municipal Corporation', sector: 'Public Governance', logo: '/src/assets/images/clients/tiruppur_corp.png'},
  {id: 'aavin', name: 'Aavin', sector: 'Dairy & Cooperative Enterprise', logo: '/src/assets/images/clients/aavin.png'},
  {id: 'global-aviation', name: 'Global School of Aviation', sector: 'Aviation Education', logo: '/src/assets/images/clients/global_aviation.png'},
  {id: 'vijay', name: 'Vijay', sector: 'Business & Commercial', logo: '/src/assets/images/clients/vijay.png'},
  {id: 'sri-shanmugha', name: 'Sri Shanmugha Educational Institutions', sector: 'Higher Education', logo: '/src/assets/images/clients/sri_shanmugha.png'},
  {id: 'booz', name: 'BOOZ Store ’n’ Sip', sector: 'Retail & Hospitality', logo: '/src/assets/images/clients/booz.png'},
  {id: 'atithiseva', name: 'Atithiseva Airport Meet & Greet Assist', sector: 'Aviation & Hospitality Services', logo: '/src/assets/images/clients/atithiseva.png'},
];

export interface AchievementItem {
  index: string;
  metric: string;
  title: string;
  detail: string;
  source: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    metric: '₹1.5 Cr+',
    title: 'Bootstrapped Growth Milestone',
    detail:
      'Started in 2019 with two laptops and ₹1 lakh seed capital after founder Eswaran Arumugam’s 9-year IT career in Chennai, organically scaling into a multi-crore software venture.',
    source: 'Reported in Times of India / IndiaTimes',
  },
  {
    index: '02',
    metric: '7 Products',
    title: 'Expanding Proprietary SaaS Portfolio',
    detail:
      'Built and launched dedicated platforms across healthcare, dental care, HRMS, sports bookings, clinical AI, horary AI, and dual-suite ERP: DocMotez, Yaa Connect, Doc DentQ, TurfyLock, AI Summary, Aarudam AI, and Yaa ERP.',
    source: 'Yaa Creations Product Ecosystem',
  },
  {
    index: '03',
    metric: '5+ Years',
    title: 'Anniversary & Engineering Team Growth',
    detail:
      'Celebrated our 5th Anniversary milestone with a growing full-stack, mobile, UI/UX, and AI engineering team based at our Rasipuram development centre in Tamil Nadu.',
    source: 'Yaa Creations Official Updates & LinkedIn',
  },
  {
    index: '04',
    metric: '3 Markets',
    title: 'Public, Enterprise & International Delivery',
    detail:
      'Serving government bodies, healthcare institutions, manufacturing leaders, educational campuses, and retail brands across India alongside active sales desks in Singapore and Canada.',
    source: 'yaacreations.com & LinkedIn',
  },
];

export const COMPANY = {
  name: 'Yaa Creations',
  tagline: "We don't just develop software. We engineer intelligent solutions that move businesses forward.",
  established: 2019,
  website: 'https://yaacreations.com',
  email: {
    info: 'info@yaacreations.com',
    sales: 'sales@yaacreations.com',
    hr: 'hr@yaacreations.com',
  },
  phones: {
    india: '+91 90801 85828',
    singapore: '+65 9380 1745',
    canada: '+1 819-678-3604',
  },
  offices: [
    {
      id: 'rasipuram',
      label: 'Development Centre',
      region: 'India · Rasipuram',
      address: '3rd Floor, Kendy Plaza, TVS Street, V. Nagar, Rasipuram, Namakkal – 637408, Tamil Nadu, India',
      phone: '+91 90801 85828',
      email: 'info@yaacreations.com',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=Kendy%20Plaza%20TVS%20Street%20Rasipuram%20Tamil%20Nadu%20637408&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'chennai',
      label: 'Registered Office',
      region: 'India · Chennai',
      address: 'No. 108, Marutham Paradise Apartment, Urapakkam, Chennai – 603210, Tamil Nadu, India',
      phone: '+91 90801 85828',
      email: 'info@yaacreations.com',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=Urapakkam%20Chennai%20603210%20Tamil%20Nadu&t=&z=14&ie=UTF8&iwloc=&output=embed',
    },
  ],
  internationalSales: [
    {
      region: 'Singapore',
      phone: '+65 9380 1745',
      email: 'sales@yaacreations.com',
      timezone: 'Asia/Singapore',
      note: 'Client consultation and enterprise delivery desk covering APAC.',
    },
    {
      region: 'Canada',
      phone: '+1 819-678-3604',
      email: 'sales@yaacreations.com',
      timezone: 'America/Toronto',
      note: 'North American consultation and custom software advisory desk.',
    },
  ],
  socials: [
    {label: 'LinkedIn', href: 'https://www.linkedin.com/company/yaa-creations/about/'},
    {label: 'Facebook', href: 'https://www.facebook.com/YaaCreations.2017'},
    {label: 'Instagram', href: 'https://www.instagram.com/yaacreations.2019/'},
  ],
} as const;

export const CREDIBILITY_ITEMS = [
  {
    index: '01',
    value: 'Since 2019',
    label: 'Bootstrapped in Rasipuram, Tamil Nadu with registered offices in Chennai.',
  },
  {
    index: '02',
    value: '₹1.5 Cr+',
    label: 'Organic revenue milestone reported publicly by Times of India / IndiaTimes.',
  },
  {
    index: '03',
    value: '7 Products',
    label: 'DocMotez, Yaa Connect, Doc DentQ, TurfyLock, AI Summary, Aarudam AI & Yaa ERP.',
  },
  {
    index: '04',
    value: '3 Markets',
    label: 'Active client delivery across India, Singapore, and Canada.',
  },
] as const;

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  recommendedServices: Array<{label: string; slug: string}>;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary:
      'Digital clinical workflows, patient access portals, teleconsultation ecosystems, and pharmacy administration software designed for clinics, hospitals, and diagnostic providers.',
    challenges: [
      'Fragmented patient records spread across paper files and disconnected clinic tools.',
      'High administrative overhead in appointment scheduling, reminders, and follow-up tracking.',
      'Limited remote care capabilities for patients outside clinic operating hours.',
    ],
    solutions: [
      'Video and audio teleconsultation platforms with secure doctor-patient messaging.',
      'Electronic prescription modules, longitudinal medical histories, and integrated billing.',
      'AI-assisted scheduling and automated reminder workflows built around clinical availability.',
    ],
    outcomes: [
      'Unified patient records accessible securely across care teams and branches.',
      'Streamlined clinic queues with reduced manual reception coordination.',
      'Foundation for scalable virtual and hybrid care delivery (exemplified by DocMotez).',
    ],
    recommendedServices: [
      {label: 'Custom Software Development', slug: 'custom-software-development'},
      {label: 'Mobile App Development', slug: 'mobile-app-development'},
      {label: 'AI & Machine Learning', slug: 'ai-machine-learning'},
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    summary:
      'Accurate, auditable financial workflows covering internal operations, automated reconciliation, reporting dashboards, and customer-facing web applications.',
    challenges: [
      'Manual spreadsheet-heavy reporting cycles slowing leadership visibility.',
      'Disconnected ERP, billing, and compliance systems introducing data discrepancies.',
      'Increasing expectation for fast, transparent self-service digital interfaces.',
    ],
    solutions: [
      'Automated document extraction and workflow approval engines with audit trails.',
      'Role-based executive reporting portals with real-time ledger integration.',
      'Secure API layers connecting payment processors, accounting suites, and CRM tools.',
    ],
    outcomes: [
      'Consistent, traceable records across approvals and financial reviews.',
      'Reduced manual copy-paste work between operational tools.',
      'Maintainable architectures ready for evolving regulatory requirements.',
    ],
    recommendedServices: [
      {label: 'Agentic AI Solutions', slug: 'agentic-ai-solutions'},
      {label: 'Web Application Development', slug: 'web-application-development'},
      {label: 'Digital Transformation', slug: 'digital-transformation'},
    ],
  },
  {
    id: 'banking',
    name: 'Banking',
    summary:
      'Enterprise-grade customer onboarding interfaces, internal back-office modernization, document routing systems, and secure support platforms tailored to banking operations.',
    challenges: [
      'Legacy internal applications that resist integration with modern digital channels.',
      'Multi-step verification and customer documentation workflows creating processing bottlenecks.',
      'Strict expectations around access control, reliability, and long-term maintainability.',
    ],
    solutions: [
      'Phased legacy modernization preserving core business rules while upgrading user layers.',
      'Intelligent document intake and classification pipelines with human-in-the-loop verification.',
      'Granular role-based access control (RBAC) across internal consoles and audit logs.',
    ],
    outcomes: [
      'Clearer operational visibility for branch and central processing teams.',
      'Reduced modernization risk through incremental API-first rollout strategies.',
      'Consistent engineering governance and ongoing technical maintenance.',
    ],
    recommendedServices: [
      {label: 'Custom Software Development', slug: 'custom-software-development'},
      {label: 'Digital Transformation', slug: 'digital-transformation'},
      {label: 'Maintenance & Support', slug: 'maintenance-support'},
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    summary:
      'Connected storefront web applications, mobile shopping experiences, inventory visibility tools, and multi-outlet workforce management for growing retail networks.',
    challenges: [
      'Disconnect between online ordering channels and physical store inventory.',
      'Multi-shift store staffing, attendance, and payroll coordination across locations.',
      'Slow checkout or clunky mobile browsing experiences lowering conversion.',
    ],
    solutions: [
      'Responsive e-commerce and order-management platforms tailored to business catalogs.',
      'Cross-platform mobile apps for customer loyalty, ordering, and branch staff.',
      'Integrated workforce attendance and shift management powered by platforms like Yaa Connect.',
    ],
    outcomes: [
      'Consistent product, pricing, and inventory view across channels.',
      'Faster, cleaner customer journeys on desktop and mobile devices.',
      'Simpler HR and shift administration across distributed store teams.',
    ],
    recommendedServices: [
      {label: 'Web Application Development', slug: 'web-application-development'},
      {label: 'Mobile App Development', slug: 'mobile-app-development'},
      {label: 'UI/UX Design', slug: 'ui-ux-design'},
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    summary:
      'Operational software connecting production planning, shift attendance, quality tracking, supplier workflows, and plant-floor reporting dashboards.',
    challenges: [
      'Delayed visibility into shift attendance, output logs, and maintenance schedules.',
      'Paper-based checklists and disconnected spreadsheets across plant departments.',
      'Difficulty coordinating distributed teams across factory floors and head offices.',
    ],
    solutions: [
      'Custom workflow applications digitizing inspection, dispatch, and inventory tracking.',
      'Shift scheduling, biometric/face-recognition attendance, and payroll integrations.',
      'Management analytics consolidating plant data into actionable operational views.',
    ],
    outcomes: [
      'Centralized operational tracking replacing manual logbooks.',
      'More reliable shift compliance and timely HR payroll preparation.',
      'Scalable modular platforms that expand smoothly across new units.',
    ],
    recommendedServices: [
      {label: 'Custom Software Development', slug: 'custom-software-development'},
      {label: 'Digital Transformation', slug: 'digital-transformation'},
      {label: 'Staff Augmentation', slug: 'staff-augmentation'},
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Businesses',
    summary:
      'Tailored internal tools, AI copilot integrations, cross-departmental platforms, and dedicated engineering capacity for multi-team organizations.',
    challenges: [
      'Off-the-shelf software forcing rigid workarounds instead of matching company workflows.',
      'Data silos preventing accurate cross-department reporting and decision-making.',
      'Backlogs of modernization and AI initiatives outpacing internal engineering capacity.',
    ],
    solutions: [
      'End-to-end architecture and engineering of unified internal business systems.',
      'Agentic AI workflows connecting knowledge bases, tickets, and operational APIs.',
      'Flexible staff augmentation embedding experienced engineers into existing delivery squads.',
    ],
    outcomes: [
      'Software designed explicitly around internal policies and operating structures.',
      'Clear ownership, clean documentation, and predictable sprint communication.',
      'Long-term technical continuity from discovery through post-launch support.',
    ],
    recommendedServices: [
      {label: 'Agentic AI Solutions', slug: 'agentic-ai-solutions'},
      {label: 'Staff Augmentation', slug: 'staff-augmentation'},
      {label: 'Maintenance & Support', slug: 'maintenance-support'},
    ],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Business-first technology approach',
    description:
      'Every architecture decision starts with the operational bottleneck, revenue goal, or team workflow—never with technology for its own sake.',
  },
  {
    index: '02',
    title: 'Customized solutions',
    description:
      'We engineer systems tailored to your exact approval flows, data structures, and market rules rather than squeezing teams into rigid templates.',
  },
  {
    index: '03',
    title: 'Skilled development team',
    description:
      'Our engineers, designers, and AI practitioners collaborate across full-stack web, mobile, cloud infrastructure, and applied intelligence.',
  },
  {
    index: '04',
    title: 'AI-driven innovation',
    description:
      'From computer vision attendance in Yaa Connect to workflow automation and agentic AI assistants, we embed practical intelligence where it adds measurable clarity.',
  },
  {
    index: '05',
    title: 'Scalable architecture',
    description:
      'Modular codebases, clean API boundaries, and cloud-ready data models let your platform evolve across new teams, regions, and transaction volumes.',
  },
  {
    index: '06',
    title: 'Transparent communication',
    description:
      'Direct collaboration across India, Singapore, and Canada time zones with structured sprint updates, documented decisions, and clear milestones.',
  },
  {
    index: '07',
    title: 'Long-term technical support',
    description:
      'Product delivery does not end at launch. We provide structured monitoring, security updates, performance tuning, and iterative feature enhancements.',
  },
];

export interface TechGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Accessible, responsive web interfaces engineered for clarity and speed.',
    items: ['React', 'Angular', 'JavaScript'],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    description: 'Reliable server architectures, integration pipelines, and domain logic.',
    items: ['.NET', 'Node.js', 'Python', 'Java', 'PHP', 'C#'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    description: 'Cross-platform iOS and Android applications built for daily operational use.',
    items: ['React Native', 'Flutter'],
  },
  {
    id: 'cloud',
    label: 'Cloud Platforms',
    description: 'Scalable deployment environments across major public cloud ecosystems.',
    items: ['AWS', 'Azure', 'Google Cloud'],
  },
  {
    id: 'data',
    label: 'Databases',
    description: 'Structured relational and document stores selected for each workload.',
    items: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
];

export const COMPANY_TIMELINE = [
  {
    year: '2019',
    title: 'Foundation in Tamil Nadu',
    summary:
      'Yaa Creations is founded by Eswaran Arumugam to help businesses turn operational challenges into practical, affordable, and scalable custom software.',
  },
  {
    year: '2020–2021',
    title: 'Core Engineering & Web/Mobile Expansion',
    summary:
      'Expanded full-stack web, mobile application, and UI/UX design capabilities while building structured engineering practices at the Rasipuram development centre.',
  },
  {
    year: '2022–2023',
    title: 'Proprietary Product Ecosystem',
    summary:
      'Broadened focus from client services into dedicated software products—advancing Yaa Connect HRMS and DocMotez digital healthcare solutions.',
  },
  {
    year: '2024–Present',
    title: 'AI, Agentic Systems & International Reach',
    summary:
      'Delivering AI & ML engineering, agentic workflow solutions, and ongoing technology partnerships across India, Singapore, and Canada.',
  },
];

export const LEADERSHIP = [
  {
    name: 'Eswaran Arumugam',
    role: 'Founder & Chief Executive Officer',
    bio: 'Founded Yaa Creations in 2019 with the vision of building reliable, growth-focused custom software and intelligent digital products for businesses across India and global markets.',
    photoNote: 'Official executive portrait placeholder — replace with approved photograph.',
  },
  {
    name: 'Mohanraj Kamalakannan',
    role: 'Chief Operating Officer',
    bio: 'Oversees operational execution, delivery governance, and engineering team alignment across custom client engagements and product roadmaps.',
    photoNote: 'Official executive portrait placeholder — replace with approved photograph.',
  },
];

export const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    quote:
      'Approved client feedback slot. Replace with a verified quotation describing the initial operational challenge, collaboration experience with Yaa Creations, and measurable outcome after launch.',
    name: 'Client Representative Name',
    designation: 'Role / Designation',
    company: 'Approved Client Organization',
    region: 'India / Singapore / Canada',
  },
  {
    id: 'slot-2',
    quote:
      'Approved client feedback slot. Include direct commentary on software quality, communication transparency, or long-term maintenance support once cleared for public publication.',
    name: 'Client Representative Name',
    designation: 'Role / Designation',
    company: 'Approved Client Organization',
    region: 'Healthcare / Enterprise',
  },
  {
    id: 'slot-3',
    quote:
      'Approved client feedback slot. Reserve for a confirmed AI, HRMS (Yaa Connect), or DocMotez deployment testimonial accompanied by an approved company mark where permitted.',
    name: 'Client Representative Name',
    designation: 'Role / Designation',
    company: 'Approved Client Organization',
    region: 'Finance / Retail / Manufacturing',
  },
];
