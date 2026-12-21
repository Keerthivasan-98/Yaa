export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroIntro: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  capabilities: string[];
  problemsSolved: string[];
  process: Array<{step: string; title: string; detail: string}>;
  technologies: string[];
  relatedCaseStudySlugs: string[];
  faqs: Array<{question: string; answer: string}>;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'custom-software-development',
    index: '01',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    summary:
      'Tailor-made software platforms engineered around your exact business rules, approval hierarchies, and integration landscape.',
    seoTitle: 'Custom Software Development Company | Yaa Creations',
    seoDescription:
      'Partner with Yaa Creations for scalable custom software development tailored to your workflows, integrations, and long-term business goals.',
    heroHeadline: 'Software architected strictly around how your business operates.',
    heroIntro:
      'When off-the-shelf software forces costly workarounds, we design and build dependable custom applications that unify data, teams, and customer workflows.',
    overview:
      'Our custom software practice covers full-lifecycle engineering—from technical discovery and domain modeling to modular API development, testing, deployment, and post-launch evolution. Every system is documented, maintainable, and built for real operational longevity.',
    challenges: [
      'Critical workflows scattered across disconnected spreadsheets, emails, and manual approvals.',
      'Rigid SaaS subscriptions that restrict custom pricing, reporting, or regional compliance logic.',
      'Growing maintenance risk from aging internal software lacking documentation or automated checks.',
    ],
    solutions: [
      'Domain-driven system architecture designed for your current workflows and future expansion.',
      'API-first backend platforms connecting existing ERPs, payment providers, and third-party tools.',
      'Granular role-based access control, audit histories, and structured operational reporting.',
    ],
    capabilities: [
      'End-to-End Product Architecture',
      'Enterprise Workflow Automation',
      'API & Third-Party Integration',
      'Database Design & Optimization',
      'Legacy System Re-Engineering',
      'Multi-Tenant SaaS Foundations',
    ],
    problemsSolved: [
      'Eliminating redundant manual data entry across teams',
      'Unifying multi-branch operational visibility in one platform',
      'Replacing fragile spreadsheets with auditable workflows',
    ],
    process: [
      {step: '01', title: 'Discovery & Workflow Mapping', detail: 'Stakeholder workshops, requirement prioritization, and technical feasibility review.'},
      {step: '02', title: 'Architecture & UX Blueprint', detail: 'Data models, API contracts, security boundaries, and clickable interface prototypes.'},
      {step: '03', title: 'Iterative Engineering', detail: 'Sprint-based delivery with working review builds, automated testing, and code reviews.'},
      {step: '04', title: 'Deployment & Support', detail: 'Controlled rollout, team onboarding, documentation handover, and continuous maintenance.'},
    ],
    technologies: ['.NET', 'Node.js', 'Python', 'Java', 'C#', 'React', 'PostgreSQL', 'MySQL', 'AWS', 'Azure'],
    relatedCaseStudySlugs: ['enterprise-legacy-modernization-blueprint', 'manufacturing-mes-visibility-blueprint'],
    faqs: [
      {
        question: 'How do you scope a custom software engagement?',
        answer: 'We start with a consultation to understand business objectives, user roles, integrations, and timeline. From there we map out clear functional milestones and an architecture plan before development begins.',
      },
      {
        question: 'Can custom software integrate with our existing ERP or accounting tools?',
        answer: 'Yes. We design clean REST API layers and integration adapters to synchronize data reliably with existing enterprise systems without disrupting daily operations.',
      },
      {
        question: 'Who owns the source code after delivery?',
        answer: 'Client engagements are structured so that your organization retains full rights to custom application code and documentation as agreed in the project contract.',
      },
    ],
  },
  {
    slug: 'ai-machine-learning',
    index: '02',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & Machine Learning',
    summary:
      'Applied machine learning, computer vision, and intelligent automation embedded directly into operational business software.',
    seoTitle: 'AI & Machine Learning Development Services | Yaa Creations',
    seoDescription:
      'Build practical AI and machine learning solutions including document intelligence, computer vision, forecasting, and workflow automation with Yaa Creations.',
    heroHeadline: 'Practical intelligence engineered for everyday operational decisions.',
    heroIntro:
      'We help businesses move beyond experiments by embedding reliable machine learning, computer vision, and natural-language capabilities directly into production software.',
    overview:
      'From face-recognition attendance pipelines in Yaa Connect HRMS to intelligent scheduling and document extraction, our AI engineering focuses on clear use cases, human-in-the-loop verification, and measurable workflow clarity.',
    challenges: [
      'High volumes of unstructured documents, forms, and inquiries processed manually.',
      'Disconnected operational data that hides patterns in scheduling, demand, or exceptions.',
      'Uncertainty around separating reliable AI use cases from short-lived prototypes.',
    ],
    solutions: [
      'AI readiness assessments prioritizing practical ROI and data hygiene before model selection.',
      'Document processing, classification, and extraction pipelines with review queues.',
      'Computer vision and anomaly detection integrated seamlessly into web and mobile workflows.',
    ],
    capabilities: [
      'AI Strategy & Consulting',
      'Document Intelligence & OCR Pipelines',
      'Computer Vision Integrations',
      'Predictive Workflow Modeling',
      'Natural Language Processing',
      'Human-in-the-Loop Evaluation Design',
    ],
    problemsSolved: [
      'Reducing repetitive manual document review and data entry',
      'Detecting attendance, schedule, and operational anomalies earlier',
      'Turning unstructured records into searchable business insight',
    ],
    process: [
      {step: '01', title: 'Use-Case & Data Audit', detail: 'Evaluate problem fit, available data quality, privacy boundaries, and success criteria.'},
      {step: '02', title: 'Focused Proof of Concept', detail: 'Validate model behavior on representative sample data with clear accuracy checks.'},
      {step: '03', title: 'Production Integration', detail: 'Wrap AI pipelines inside resilient APIs, fallback handling, and reviewer interfaces.'},
      {step: '04', title: 'Monitoring & Refinement', detail: 'Track feedback loops, update prompts/models responsibly, and refine performance.'},
    ],
    technologies: ['Python', 'Node.js', 'PostgreSQL', 'MongoDB', 'AWS', 'Azure', 'Google Cloud', 'React'],
    relatedCaseStudySlugs: ['workforce-attendance-ai-blueprint', 'banking-document-automation-blueprint'],
    faqs: [
      {
        question: 'Do we need massive proprietary datasets before starting?',
        answer: 'Not always. Many practical document, routing, and copilot workflows begin with modern pretrained models combined with structured business rules and human review.',
      },
      {
        question: 'How do you handle data privacy for AI features?',
        answer: 'We design clear data-boundary rules, keep API credentials strictly server-side, limit data retention to what the workflow requires, and align architecture with client compliance policies.',
      },
    ],
  },
  {
    slug: 'agentic-ai-solutions',
    index: '03',
    title: 'Agentic AI Solutions',
    shortTitle: 'Agentic AI',
    summary:
      'Multi-step autonomous AI workflows equipped with safe tool integrations, approvals, and full operational auditability.',
    seoTitle: 'Agentic AI Development & AI Consulting | Yaa Creations',
    seoDescription:
      'Design and deploy accountable Agentic AI workflows that coordinate tools, automate multi-step operations, and keep humans in control.',
    heroHeadline: 'Accountable AI agents built to execute real multi-step workflows.',
    heroIntro:
      'Single-turn chat interfaces rarely solve complex operations. We build structured agentic workflows that reason over approved knowledge, interact with business tools, and escalate decisions to humans when needed.',
    overview:
      'Our Agentic AI engineering combines deterministic workflow orchestration, grounded knowledge retrieval, strict tool permissions, and clear audit logging—so automation accelerates operations without introducing uncontrolled risk.',
    challenges: [
      'Cross-system operational tasks requiring employees to jump between four or more internal tools.',
      'Basic chatbots that answer questions but cannot safely trigger updates or coordinate follow-ups.',
      'Lack of guardrails, citations, or human approval steps in early AI experiments.',
    ],
    solutions: [
      'Role-scoped AI copilots connected to approved company databases, ticketing, and HR/CRM APIs.',
      'Multi-step agent orchestration with explicit retry rules, validation, and approval checkpoints.',
      'Full action logs documenting sources consulted, actions proposed, and human sign-offs.',
    ],
    capabilities: [
      'Agentic Workflow Architecture',
      'AI Consulting & Governance Frameworks',
      'Enterprise Knowledge Retrieval (RAG)',
      'Tool-Use & API Orchestration',
      'Human-in-the-Loop Approval Flows',
      'AI Copilot Interface Design',
    ],
    problemsSolved: [
      'Shortening multi-step triage, onboarding, and reconciliation cycles',
      'Giving internal teams grounded, source-linked answers across scattered docs',
      'Maintaining strict accountability when automating operational tasks',
    ],
    process: [
      {step: '01', title: 'Workflow Decomposition', detail: 'Map repeatable human steps, decision thresholds, and required tool integrations.'},
      {step: '02', title: 'Guardrail & Permission Design', detail: 'Define read/write tool scopes, confidence checks, and human escalation rules.'},
      {step: '03', title: 'Agent Build & Evaluation', detail: 'Implement orchestration pipelines and test against structured real-world edge cases.'},
      {step: '04', title: 'Phased Rollout & Governance', detail: 'Launch in assisted mode first, capture team feedback, and expand carefully.'},
    ],
    technologies: ['Python', 'Node.js', 'React', 'PostgreSQL', 'MongoDB', 'Google Cloud', 'AWS', 'Azure'],
    relatedCaseStudySlugs: ['banking-document-automation-blueprint', 'workforce-attendance-ai-blueprint'],
    faqs: [
      {
        question: 'How is Agentic AI different from a standard chatbot?',
        answer: 'A chatbot responds to questions with text. An agentic system follows structured steps, gathers context across approved tools, prepares actions (such as drafts, tickets, or classifications), and requests human approval before executing sensitive changes.',
      },
      {
        question: 'Can you advise us before we commit to building an AI agent?',
        answer: 'Yes. Through our AI Consulting engagements, we evaluate where deterministic automation is better than an agent, estimate integration complexity, and lay out a realistic phased roadmap.',
      },
    ],
  },
  {
    slug: 'web-application-development',
    index: '04',
    title: 'Web Application Development',
    shortTitle: 'Web Applications',
    summary:
      'Responsive, secure, high-performance web applications and customer portals engineered for speed, accessibility, and clarity.',
    seoTitle: 'Web Application Development Services | Yaa Creations',
    seoDescription:
      'Build scalable, accessible, and secure web applications, SaaS platforms, and enterprise portals using React, Angular, Node.js, and .NET.',
    heroHeadline: 'Fast, resilient web platforms built for daily operational scale.',
    heroIntro:
      'From SaaS products to customer self-service portals and complex internal dashboards, we build modern web applications that remain responsive, maintainable, and intuitive across devices.',
    overview:
      'We pair clean component architectures with disciplined backend engineering, responsive layout craft, accessibility compliance, and technical SEO readiness—delivering web applications that serve both end users and internal operators.',
    challenges: [
      'Slow, outdated web portals causing friction for customers and support teams.',
      'Inconsistent desktop and mobile experiences that undermine user trust.',
      'Tightly coupled frontends making even minor updates expensive and fragile.',
    ],
    solutions: [
      'Modular React and Angular frontends backed by scalable Node.js, .NET, Java, Python, or PHP APIs.',
      'Accessible, keyboard-friendly interfaces optimized for Core Web Vitals and low layout shift.',
      'Structured authentication, session security, and automated build/deployment pipelines.',
    ],
    capabilities: [
      'Full-Stack SaaS Engineering',
      'Customer & Partner Portals',
      'Enterprise Admin Dashboards',
      'E-Commerce & Catalog Platforms',
      'API Design & Integration',
      'Performance & Accessibility Audits',
    ],
    problemsSolved: [
      'Improving self-service completion rates on mobile and desktop',
      'Consolidating disparate internal tools into one unified web console',
      'Establishing clean frontend architectures teams can extend quickly',
    ],
    process: [
      {step: '01', title: 'Information Architecture', detail: 'Structure user journeys, navigation hierarchy, permissions, and key screens.'},
      {step: '02', title: 'UI System & Prototyping', detail: 'Create reusable design tokens, responsive layouts, and accessible component specs.'},
      {step: '03', title: 'Full-Stack Development', detail: 'Develop frontend interfaces alongside validated backend APIs and database schemas.'},
      {step: '04', title: 'QA, SEO & Launch', detail: 'Cross-device testing, metadata verification, performance tuning, and production release.'},
    ],
    technologies: ['React', 'Angular', 'JavaScript', 'Node.js', '.NET', 'PHP', 'Java', 'PostgreSQL', 'MySQL'],
    relatedCaseStudySlugs: ['retail-omnichannel-commerce-blueprint', 'healthcare-teleconsultation-blueprint'],
    faqs: [
      {
        question: 'Which web frameworks do you specialize in?',
        answer: 'Our engineering teams actively deliver with React, Angular, Node.js, .NET, Python, Java, PHP, and C#, matching the stack to your organization’s operational needs and internal expertise.',
      },
      {
        question: 'Are your web applications SEO and accessibility ready?',
        answer: 'Yes. We build semantic HTML structures, unique page metadata, clean URLs, responsive layouts, keyboard navigation, and accessible contrast right into the foundation.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    index: '05',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    summary:
      'Cross-platform iOS and Android applications engineered for seamless field operations, healthcare access, and customer engagement.',
    seoTitle: 'Mobile App Development (iOS & Android) | Yaa Creations',
    seoDescription:
      'Create cross-platform iOS and Android applications with React Native and Flutter for customer service, workforce mobility, and healthcare.',
    heroHeadline: 'Reliable mobile experiences engineered for users on the move.',
    heroIntro:
      'We build responsive iOS and Android applications powering employee self-service, remote teleconsultation, customer ordering, and field data collection.',
    overview:
      'Using React Native and Flutter alongside dependable cloud APIs, we help organizations reach both Android and iOS users efficiently—without sacrificing smooth interactions, offline resilience, or security.',
    challenges: [
      'Field teams and patients struggling with clunky desktop-first web views on smartphones.',
      'Maintaining separate native codebases doubling update timelines and cost.',
      'Unreliable app performance on variable mobile network connections.',
    ],
    solutions: [
      'Unified React Native and Flutter codebases targeting iOS and Android with native feel.',
      'Integrated push notifications, biometric/face verification, geolocation, and secure file upload.',
      'Store-ready release engineering, crash awareness, and ongoing OS compatibility updates.',
    ],
    capabilities: [
      'Cross-Platform iOS & Android Apps',
      'Employee Self-Service (ESS) Apps',
      'Teleconsultation & Patient Apps',
      'Geo-Fencing & Field Operations',
      'Mobile UI/UX Prototyping',
      'App Store & Play Store Release Support',
    ],
    problemsSolved: [
      'Enabling instant access to HR, scheduling, and clinical workflows from phones',
      'Lowering maintenance overhead through shared cross-platform engineering',
      'Delivering dependable real-time notifications and secure mobile access',
    ],
    process: [
      {step: '01', title: 'Mobile Flow Strategy', detail: 'Prioritize thumb-friendly primary tasks, notifications, and offline scenarios.'},
      {step: '02', title: 'Interactive Prototyping', detail: 'Validate navigation ergonomics and visual hierarchy before engineering begins.'},
      {step: '03', title: 'Build & Device Testing', detail: 'Engineer API integrations and verify performance across screen sizes and OS versions.'},
      {step: '04', title: 'Store Submission & Care', detail: 'Support Play Store and App Store reviews, updates, and iterative enhancements.'},
    ],
    technologies: ['React Native', 'Flutter', 'Node.js', '.NET', 'MongoDB', 'PostgreSQL', 'AWS', 'Google Cloud'],
    relatedCaseStudySlugs: ['healthcare-teleconsultation-blueprint', 'workforce-attendance-ai-blueprint'],
    faqs: [
      {
        question: 'Should we choose React Native or Flutter?',
        answer: 'Both deliver strong iOS and Android apps from one codebase. We recommend React Native when sharing logic and skills with a React web team, and Flutter when unified high-precision rendering across platforms is the top priority.',
      },
      {
        question: 'Have you built published mobile apps for both patients and employees?',
        answer: 'Yes. Yaa Creations powers the Yaa Connect HRMS mobile app as well as the DocMotez Patient and Doctor mobile applications.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    index: '06',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    summary:
      'Editorial clarity, user-centered workflows, and scalable design systems crafted for complex digital products and B2B platforms.',
    seoTitle: 'UI/UX Design Services for Web & Mobile | Yaa Creations',
    seoDescription:
      'Transform complex business workflows into intuitive digital experiences with Yaa Creations UI/UX research, prototyping, and design systems.',
    heroHeadline: 'Clarity and precision for complex digital products.',
    heroIntro:
      'Strong design removes hesitation. We structure information, streamline multi-step workflows, and build cohesive design systems that help users complete critical tasks effortlessly.',
    overview:
      'Our UI/UX team collaborates directly with engineers from day one—ensuring every prototype respects real data states, edge cases, responsive breakpoints, and WCAG accessibility guidelines.',
    challenges: [
      'Cluttered screens that slow onboarding and drive avoidable support requests.',
      'Inconsistent visual patterns across web apps, dashboards, and mobile companions.',
      'Designs that look appealing in slides but fail under real data lengths and mobile viewports.',
    ],
    solutions: [
      'Task-focused wireframes and clickable prototypes validated against real user workflows.',
      'Modular design systems defining typography, spacing, contrast, and reusable components.',
      'Accessibility-conscious interfaces supporting keyboard navigation and legible hierarchy.',
    ],
    capabilities: [
      'UX Research & Journey Mapping',
      'Information Architecture',
      'Interactive Prototyping',
      'Design Systems & Tokens',
      'Dashboard & Workflow UX',
      'Usability & Accessibility Reviews',
    ],
    problemsSolved: [
      'Reducing user confusion inside data-dense operational software',
      'Accelerating frontend engineering through unified reusable components',
      'Aligning brand perception with modern international product standards',
    ],
    process: [
      {step: '01', title: 'Audit & User Discovery', detail: 'Review existing friction points, user roles, and primary task priorities.'},
      {step: '02', title: 'Flow & Wireframe Architecture', detail: 'Draft low-friction paths across core screens and edge states.'},
      {step: '03', title: 'Visual System & Prototype', detail: 'Apply restrained typography, spacing, contrast, and responsive component design.'},
      {step: '04', title: 'Engineering Handoff', detail: 'Pair directly with developers during implementation to protect visual precision.'},
    ],
    technologies: ['React', 'Angular', 'React Native', 'Flutter', 'JavaScript'],
    relatedCaseStudySlugs: ['healthcare-teleconsultation-blueprint', 'retail-omnichannel-commerce-blueprint'],
    faqs: [
      {
        question: 'Can you redesign an existing product without rebuilding the backend?',
        answer: 'Yes. We frequently audit live applications and introduce phased UI/UX improvements that integrate smoothly with existing APIs.',
      },
      {
        question: 'Do you consider accessibility in your designs?',
        answer: 'Yes. Contrast ratios, readable type scales, semantic hierarchy, visible focus indicators, and mobile touch targets are designed in from the start.',
      },
    ],
  },
  {
    slug: 'digital-transformation',
    index: '07',
    title: 'Digital Transformation',
    shortTitle: 'Digital Transformation',
    summary:
      'Strategic modernization connecting legacy workflows, cloud infrastructure, and intelligent automation without operational disruption.',
    seoTitle: 'Digital Transformation Services | Yaa Creations',
    seoDescription:
      'Modernize legacy workflows, migrate to cloud platforms, and connect operational systems with pragmatic digital transformation from Yaa Creations.',
    heroHeadline: 'Modernize core operations without halting the business.',
    heroIntro:
      'Lasting transformation happens through practical, sequenced steps—connecting silos, migrating critical tools to modern cloud infrastructure, and empowering teams with trustworthy digital workflows.',
    overview:
      'We work alongside leadership and operational teams to audit existing software ecosystems, prioritize high-impact modernization initiatives, and execute phased migrations that reduce operational risk.',
    challenges: [
      'Years of accumulated spreadsheets, manual handoffs, and disconnected legacy apps.',
      'Fear of downtime or staff disruption when replacing mission-critical systems.',
      'Unclear prioritization between cloud migration, automation, and custom tooling.',
    ],
    solutions: [
      'Pragmatic transformation roadmaps sequenced around business impact and team readiness.',
      'Incremental API bridging and phased module replacement protecting live operations.',
      'Cloud adoption across AWS, Azure, or Google Cloud with clear governance and backup discipline.',
    ],
    capabilities: [
      'Legacy System Assessment & Roadmapping',
      'Process Digitization & Automation',
      'Cloud Migration & Modernization',
      'Cross-System Integration Strategy',
      'Data Consolidation & Reporting',
      'Change Readiness & Team Onboarding',
    ],
    problemsSolved: [
      'Replacing paper and manual approvals with traceable digital pipelines',
      'Eliminating risky single-person knowledge silos inside aging software',
      'Building a modern cloud foundation ready for AI and multi-branch growth',
    ],
    process: [
      {step: '01', title: 'Operational Assessment', detail: 'Inventory existing systems, bottlenecks, manual dependencies, and costs.'},
      {step: '02', title: 'Phased Roadmap', detail: 'Sequence quick operational wins alongside long-term architectural upgrades.'},
      {step: '03', title: 'Controlled Execution', detail: 'Deliver modular upgrades with parallel verification and minimal downtime.'},
      {step: '04', title: 'Adoption & Enablement', detail: 'Train internal teams, document workflows, and track stabilization.'},
    ],
    technologies: ['AWS', 'Azure', 'Google Cloud', '.NET', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB'],
    relatedCaseStudySlugs: ['enterprise-legacy-modernization-blueprint', 'manufacturing-mes-visibility-blueprint'],
    faqs: [
      {
        question: 'Must we replace all legacy systems at once?',
        answer: 'Rarely. Phased modernization—wrapping or upgrading the highest-friction modules first—delivers value faster while lowering transition risk.',
      },
      {
        question: 'Which cloud providers do you support?',
        answer: 'We engineer and deploy solutions across AWS, Microsoft Azure, and Google Cloud depending on your team’s existing environment and compliance preferences.',
      },
    ],
  },
  {
    slug: 'staff-augmentation',
    index: '08',
    title: 'Staff Augmentation',
    shortTitle: 'Staff Augmentation',
    summary:
      'Flexible, vetted software engineering, UI/UX, and QA talent integrated directly into your internal delivery teams.',
    seoTitle: 'IT Staff Augmentation & Dedicated Developers | Yaa Creations',
    seoDescription:
      'Scale your engineering capacity flexibly with Yaa Creations staff augmentation across React, .NET, Node.js, Python, Flutter, and QA.',
    heroHeadline: 'Extend your engineering team with disciplined delivery talent.',
    heroIntro:
      'When critical product roadmaps outpace internal bandwidth, our engineers integrate smoothly into your sprints, repositories, and communication rituals.',
    overview:
      'Whether you need specialized frontend engineers, backend architects, mobile developers, or full-stack contributors, we offer transparent collaboration models aligned with India, Singapore, and Canada business hours.',
    challenges: [
      'Lengthy hiring cycles delaying urgent product launches or modernization milestones.',
      'Short-term spikes in development demand without justifying permanent headcount.',
      'Friction collaborating with disconnected external vendors lacking shared engineering standards.',
    ],
    solutions: [
      'Skill-matched engineers embedded directly inside your existing Slack, Jira, and Git workflows.',
      'Flexible engagement durations allowing teams to scale up or wind down cleanly.',
      'Structured handover practices ensuring institutional knowledge stays with your organization.',
    ],
    capabilities: [
      'Frontend & Full-Stack Engineers',
      'Backend & API Specialists',
      'Mobile Engineers (React Native / Flutter)',
      'AI & Python Developers',
      'UI/UX Designers',
      'Quality Assurance & Maintenance Support',
    ],
    problemsSolved: [
      'Accelerating stalled roadmaps without long recruitment delays',
      'Filling specialized skill gaps for cloud, mobile, or AI modules',
      'Maintaining steady velocity across distributed delivery schedules',
    ],
    process: [
      {step: '01', title: 'Role & Stack Alignment', detail: 'Clarify required skills, seniority, overlap hours, and sprint cadence.'},
      {step: '02', title: 'Candidate Matching', detail: 'Review shortlisted engineers matched to your technical stack and domain.'},
      {step: '03', title: 'Seamless Onboarding', detail: 'Integrate into repositories, tooling, coding standards, and stand-ups.'},
      {step: '04', title: 'Ongoing Governance', detail: 'Regular check-ins ensuring quality, velocity, and smooth scaling.'},
    ],
    technologies: ['React', 'Angular', '.NET', 'Node.js', 'Python', 'Java', 'PHP', 'C#', 'React Native', 'Flutter'],
    relatedCaseStudySlugs: ['enterprise-legacy-modernization-blueprint', 'retail-omnichannel-commerce-blueprint'],
    faqs: [
      {
        question: 'Can augmented engineers overlap with Singapore or Canada time zones?',
        answer: 'Yes. Our delivery centre coordinates scheduled overlap windows for teams operating across India, Singapore, and North America.',
      },
      {
        question: 'Do we manage the engineers directly inside our workflow?',
        answer: 'Yes. Augmented specialists participate directly in your daily stand-ups, pull requests, and sprint tracking, supported by our account leadership.',
      },
    ],
  },
  {
    slug: 'maintenance-support',
    index: '09',
    title: 'Maintenance & Support',
    shortTitle: 'Maintenance & Support',
    summary:
      'Proactive application monitoring, security patching, bug resolution, and performance tuning keeping critical systems dependable.',
    seoTitle: 'Software Maintenance & Technical Support Services | Yaa Creations',
    seoDescription:
      'Keep mission-critical web, mobile, and enterprise software secure and dependable with structured maintenance and support from Yaa Creations.',
    heroHeadline: 'Keep critical software dependable long after launch day.',
    heroIntro:
      'Software requires steady stewardship as dependencies age, user traffic grows, and business rules shift. We provide responsive technical maintenance so your internal teams can focus on growth.',
    overview:
      'Our maintenance and support engagements combine preventive updates, security patching, database optimization, bug triage, and continuous minor enhancements for both Yaa Creations-built and existing third-party applications.',
    challenges: [
      'Unresolved minor defects accumulating into larger downtime or support backlogs.',
      'Outdated framework packages and security vulnerabilities left unpatched.',
      'Loss of continuity after original project contractors move on.',
    ],
    solutions: [
      'Structured onboarding audit documenting hosting, codebase health, and priority risks.',
      'Scheduled dependency updates, security patches, and database backup verification.',
      'Clear ticketing, prioritization, and release cycles for fixes and small feature enhancements.',
    ],
    capabilities: [
      'Proactive Health & Uptime Monitoring',
      'Security Patching & Dependency Upgrades',
      'Bug Triage & Root-Cause Resolution',
      'Database & Query Optimization',
      'Minor Feature Enhancements',
      'Documentation & Knowledge Preservation',
    ],
    problemsSolved: [
      'Lowering unexpected downtime and emergency fire-fighting',
      'Extending the dependable lifespan of business-critical software',
      'Providing predictable technical continuity across releases',
    ],
    process: [
      {step: '01', title: 'Technical Handover Audit', detail: 'Assess repository health, deployment pipelines, backups, and open issues.'},
      {step: '02', title: 'Stabilization & Baseline', detail: 'Resolve critical bottlenecks and establish clean release and backup routines.'},
      {step: '03', title: 'Ongoing Support Operations', detail: 'Handle incident response, routine updates, and prioritized enhancement tickets.'},
      {step: '04', title: 'Quarterly Review', detail: 'Summarize system health, resolved work, and upcoming upgrade recommendations.'},
    ],
    technologies: ['React', 'Angular', '.NET', 'Node.js', 'Python', 'Java', 'PHP', 'AWS', 'Azure', 'MySQL', 'PostgreSQL', 'MongoDB'],
    relatedCaseStudySlugs: ['enterprise-legacy-modernization-blueprint', 'manufacturing-mes-visibility-blueprint'],
    faqs: [
      {
        question: 'Can you maintain software that another vendor originally built?',
        answer: 'Yes. We begin with a structured codebase and infrastructure audit to document architecture, verify backups, and plan a smooth transition.',
      },
      {
        question: 'Do support plans include small feature enhancements?',
        answer: 'Yes. Alongside security maintenance and bug fixes, support agreements can allocate monthly engineering capacity for iterative improvements.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
