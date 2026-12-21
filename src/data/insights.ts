export type InsightCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Agentic AI'
  | 'Business Automation'
  | 'Software Development'
  | 'Digital Transformation'
  | 'Healthcare Technology'
  | 'Enterprise Technology';

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Artificial Intelligence',
  'Agentic AI',
  'Business Automation',
  'Software Development',
  'Digital Transformation',
  'Healthcare Technology',
  'Enterprise Technology',
];

export interface InsightArticle {
  slug: string;
  category: Exclude<InsightCategory, 'All'>;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readingTime: string;
  seoTitle: string;
  seoDescription: string;
  diagramVariant: 'agentic' | 'custom-sw' | 'ai-ops' | 'healthcare' | 'web-arch' | 'transform';
  sections: Array<{heading: string; paragraphs: string[]; bullets?: string[]}>;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'architecting-agentic-ai-workflows-for-operations',
    category: 'Agentic AI',
    title: 'Architecting Agentic AI Workflows That Businesses Can Actually Audit',
    excerpt:
      'A practical guide to separating deterministic business rules from model reasoning, scoping tool permissions, and keeping humans in control of sensitive actions.',
    author: 'Yaa Creations Engineering Desk',
    authorRole: 'AI & Systems Architecture',
    publishedDate: 'November 18, 2026',
    readingTime: '6 min read',
    seoTitle: 'Architecting Auditable Agentic AI Workflows | Yaa Creations',
    seoDescription:
      'Learn how engineering teams build reliable, auditable Agentic AI workflows with safe tool scoping, human approval checkpoints, and clear operational logs.',
    diagramVariant: 'agentic',
    sections: [
      {
        heading: 'Why conversational demos stall in production',
        paragraphs: [
          'Most early AI initiatives stop at a chat window layered over documentation. While helpful for quick lookups, real business operations rarely conclude with a paragraph of text. They require structured verification, updating downstream records, routing exceptions, and leaving an audit trail another colleague can inspect months later.',
          'Agentic AI addresses that gap when built with discipline—meaning the language model coordinates reasoning and synthesis inside clear architectural boundaries rather than replacing deterministic code.',
        ],
      },
      {
        heading: 'Three architectural rules for accountable agents',
        paragraphs: [
          'When designing multi-step agentic pipelines for finance, healthcare, or enterprise operations, three structural choices consistently prevent brittle failures:',
        ],
        bullets: [
          'Keep deterministic logic in code: Calculations, date checks, permissions, and schema validations belong in reliable server-side functions, never inside prompt instructions alone.',
          'Scope every tool tightly: Separate read-only retrieval tools from state-changing write actions. Route high-impact updates through explicit human approval queues.',
          'Log inputs, sources, and proposed actions: Every step should record which source records informed the output so reviewers can verify decisions in seconds.',
        ],
      },
      {
        heading: 'Start with assisted mode before full autonomy',
        paragraphs: [
          'The safest deployment path introduces agentic workflows alongside existing staff in an assisted draft state. Teams review prepared classifications, summaries, or ticket updates, capturing real edge cases before selectively automating narrow, well-understood tasks.',
        ],
      },
    ],
  },
  {
    slug: 'custom-software-vs-off-the-shelf-decision-framework',
    category: 'Software Development',
    title: 'Custom Software vs. Off-the-Shelf: A Practical Decision Framework',
    excerpt:
      'When commercial SaaS platforms are the smartest choice—and the concrete operational signals that justify investing in tailor-made engineering.',
    author: 'Yaa Creations Engineering Desk',
    authorRole: 'Product Strategy',
    publishedDate: 'October 29, 2026',
    readingTime: '5 min read',
    seoTitle: 'Custom Software vs Off-the-Shelf Software | Yaa Creations',
    seoDescription:
      'An objective framework for deciding between off-the-shelf SaaS tools and custom software development based on workflow uniqueness, integration, and scale.',
    diagramVariant: 'custom-sw',
    sections: [
      {
        heading: 'Buy for commodity workflows, build for differentiation',
        paragraphs: [
          'Not every operational need calls for custom code. Standard email hosting, basic accounting ledgers, or generic project boards are well served by mature commercial SaaS platforms.',
          'The friction starts when core workflows—the exact way a clinic schedules specialists, a manufacturer sequences inspections, or a growing enterprise handles multi-branch approvals—are forced into rigid external templates.',
        ],
      },
      {
        heading: 'Signs your team has outgrown stitched-together tools',
        paragraphs: [
          'Before commissioning custom software, evaluate whether your current stack exhibits at least two of the following patterns:',
        ],
        bullets: [
          'Staff export CSV files weekly simply to reconcile data between two paid applications.',
          'Per-seat licensing costs climb steeply while teams only use a fraction of bundled features.',
          'Unique regulatory, regional, or client-facing workflow rules rely on fragile manual workarounds.',
          'You want to embed proprietary AI or automation directly into the user experience.',
        ],
      },
      {
        heading: 'Plan phased delivery around immediate bottlenecks',
        paragraphs: [
          'Custom development delivers the strongest return when broken into focused phases—digitizing the highest-friction workflow first while designing API boundaries that let you connect or retire adjacent tools gracefully over time.',
        ],
      },
    ],
  },
  {
    slug: 'practical-ai-adoption-for-mid-market-enterprises',
    category: 'Artificial Intelligence',
    title: 'Practical AI Adoption for Growing & Mid-Market Organizations',
    excerpt:
      'How operations leaders identify high-confidence automation opportunities using existing business data without over-engineering infrastructure.',
    author: 'Yaa Creations Engineering Desk',
    authorRole: 'AI Consulting',
    publishedDate: 'October 11, 2026',
    readingTime: '5 min read',
    seoTitle: 'Practical AI Adoption Guide for Enterprises | Yaa Creations',
    seoDescription:
      'A grounded roadmap for mid-market teams adopting artificial intelligence across document workflows, customer inquiries, and internal operations.',
    diagramVariant: 'ai-ops',
    sections: [
      {
        heading: 'Solve narrow, high-frequency bottlenecks first',
        paragraphs: [
          'Successful AI adoption rarely begins with a sweeping company-wide overhaul. Instead, teams pick one recurring operational workflow—such as extracting data from inbound forms, categorizing support messages, or summarizing shift anomalies—where staff spend measurable hours each week.',
        ],
      },
      {
        heading: 'Data readiness beats model complexity',
        paragraphs: [
          'Even the most capable foundation models struggle when source documents are inconsistently named, duplicated across folders, or disconnected from unique customer IDs. Investing a few weeks in clean ingestion, validation rules, and access boundaries produces far more dependable outcomes than tuning complex custom architectures prematurely.',
        ],
      },
      {
        heading: 'Measure operational adoption, not novelty',
        paragraphs: [
          'Define plain operational criteria before launch: Did the workflow cut manual lookup steps? Do staff trust and use the review interface daily? Are edge cases escalated cleanly without losing context? Clear answers tell you when to expand.',
        ],
      },
    ],
  },
  {
    slug: 'modernizing-healthcare-patient-access-platforms',
    category: 'Healthcare Technology',
    title: 'Modernizing Patient Access: Connecting Booking, Care, and Records',
    excerpt:
      'Lessons from digital clinical ecosystems on bridging teleconsultation, e-prescriptions, pharmacy management, and patient follow-ups cleanly.',
    author: 'Yaa Creations Engineering Desk',
    authorRole: 'Healthcare Systems',
    publishedDate: 'September 24, 2026',
    readingTime: '6 min read',
    seoTitle: 'Modernizing Healthcare Patient Access Platforms | Yaa Creations',
    seoDescription:
      'Explore how clinics unify scheduling, teleconsultation, digital prescriptions, and billing into accessible healthcare software platforms.',
    diagramVariant: 'healthcare',
    sections: [
      {
        heading: 'The hidden cost of disconnected clinic software',
        paragraphs: [
          'Patients often experience friction before a consultation even begins—calling multiple times to check doctor availability, repeating medical histories at reception, or juggling separate links for remote video appointments and prescriptions.',
          'For practitioners and administrators, switching between disconnected scheduling calendars, prescription pads, and billing tools increases cognitive load and leads to missed follow-ups.',
        ],
      },
      {
        heading: 'Designing around both patient ease and clinical speed',
        paragraphs: [
          'Effective healthcare platforms like DocMotez separate concerns cleanly while keeping one shared record underneath:',
        ],
        bullets: [
          'Patient-first mobile discovery, clear slot booking, automated reminders, and accessible history views.',
          'Practitioner-focused queues, rapid video/audio visit entry, structured e-prescriptions, and file uploads.',
          'Administrative clarity linking pharmacy workflows and invoicing directly to completed visits.',
        ],
      },
    ],
  },
  {
    slug: 'designing-resilient-web-and-mobile-architectures',
    category: 'Enterprise Technology',
    title: 'Designing Resilient Web & Mobile Architectures for Distributed Teams',
    excerpt:
      'Architectural choices across API boundaries, database modeling, and cross-platform mobile stacks that keep multi-region products maintainable.',
    author: 'Yaa Creations Engineering Desk',
    authorRole: 'Full-Stack Engineering',
    publishedDate: 'September 05, 2026',
    readingTime: '5 min read',
    seoTitle: 'Resilient Web & Mobile Architecture Guide | Yaa Creations',
    seoDescription:
      'Practical principles for structuring maintainable web and cross-platform mobile applications serving distributed users and multi-branch enterprises.',
    diagramVariant: 'web-arch',
    sections: [
      {
        heading: 'Shared contracts keep web and mobile aligned',
        paragraphs: [
          'When organizations ship a web management console alongside iOS and Android apps, drift between client expectations and backend responses quickly slows releases. Defining versioned, well-validated API contracts upfront lets React/Angular web teams and React Native/Flutter mobile teams move in parallel safely.',
        ],
      },
      {
        heading: 'Build for real network and timezone conditions',
        paragraphs: [
          'Teams operating across India, Singapore, Canada, or remote field zones encounter differing timezones, device sizes, and fluctuating cellular connectivity. Storing timestamps strictly in UTC while rendering localized slots, caching read-heavy views responsibly, and optimizing payload sizes protects day-to-day reliability.',
        ],
      },
    ],
  },
  {
    slug: 'digital-transformation-without-operational-disruption',
    category: 'Digital Transformation',
    title: 'Digital Transformation Without Disrupting Daily Operations',
    excerpt:
      'How phased legacy modernization, parallel verification, and clear team onboarding let growing companies upgrade safely.',
    author: 'Yaa Creations Engineering Desk',
    authorRole: 'Advisory & Delivery',
    publishedDate: 'August 19, 2026',
    readingTime: '4 min read',
    seoTitle: 'Low-Risk Digital Transformation Strategy | Yaa Creations',
    seoDescription:
      'Discover how businesses execute phased digital transformation and legacy software modernization while protecting daily operations.',
    diagramVariant: 'transform',
    sections: [
      {
        heading: 'Avoid "big bang" cutovers',
        paragraphs: [
          'Replacing every internal spreadsheet, ERP connector, and user portal on a single weekend introduces unnecessary risk. Organizations achieve far smoother outcomes by modernizing one bounded domain—such as attendance tracking, customer onboarding, or dispatch reporting—while keeping neighboring systems operational.',
        ],
      },
      {
        heading: 'Invest equally in documentation and staff enablement',
        paragraphs: [
          'Technology only transforms a business when frontline teams adopt it confidently. Concise onboarding sessions, clear screen language, and documented fallback processes turn cautious pilots into durable operational habits.',
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
