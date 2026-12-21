import {ASSETS} from './company';

export type CaseStudyFilter =
  | 'All'
  | 'Healthcare'
  | 'Finance'
  | 'Retail'
  | 'Enterprise'
  | 'AI Solutions'
  | 'Web Applications'
  | 'Mobile Applications';

export const CASE_STUDY_FILTERS: CaseStudyFilter[] = [
  'All',
  'Healthcare',
  'Finance',
  'Retail',
  'Enterprise',
  'AI Solutions',
  'Web Applications',
  'Mobile Applications',
];

export interface CaseStudyItem {
  slug: string;
  index: string;
  title: string;
  industry: string;
  categories: CaseStudyFilter[];
  isSamplePlaceholder: true;
  clientDisplay: string;
  image?: string;
  diagramVariant: 'healthcare' | 'ai-workforce' | 'banking' | 'retail' | 'manufacturing' | 'enterprise';
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  technologies: string[];
  resultsNote: string;
  expectedOutcomeAreas: string[];
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'healthcare-teleconsultation-blueprint',
    index: '01',
    title: 'Multi-Clinic Teleconsultation & Clinical Workflow Platform',
    industry: 'Healthcare',
    categories: ['Healthcare', 'Web Applications', 'Mobile Applications'],
    isSamplePlaceholder: true,
    clientDisplay: 'Sample Reference Blueprint (Client details pending publication approval)',
    image: ASSETS.productDocMotez,
    diagramVariant: 'healthcare',
    summary:
      'Reference architecture illustrating how clinics unify appointment discovery, video consultations, e-prescriptions, pharmacy workflows, and patient billing.',
    challenge:
      'Growing clinics often operate with separate tools for phone-based booking, paper prescriptions, local pharmacy slips, and billing—creating long reception queues and fragmented patient follow-ups.',
    approach:
      'Map separate patient, physician, and administrative journeys first, then establish a unified clinical data layer shared across a web admin console and dedicated mobile applications.',
    solution:
      'An integrated digital care ecosystem featuring verified practitioner directories, AI-assisted slot scheduling, video/audio consultations, digital prescriptions with document upload, and connected billing.',
    technologies: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    resultsNote:
      'Placeholder: Verified client metrics will be inserted here upon formal approval. No fictional outcomes are reported.',
    expectedOutcomeAreas: [
      'Centralized appointment and medical record access across clinic roles',
      'Streamlined virtual consultation delivery without third-party meeting links',
      'Unified digital trail from prescription issuance to pharmacy dispatch',
    ],
  },
  {
    slug: 'workforce-attendance-ai-blueprint',
    index: '02',
    title: 'AI-Assisted Workforce Attendance & Payroll Automation',
    industry: 'Enterprise',
    categories: ['Enterprise', 'AI Solutions', 'Mobile Applications'],
    isSamplePlaceholder: true,
    clientDisplay: 'Sample Reference Blueprint (Client details pending publication approval)',
    image: ASSETS.caseAiSystems,
    diagramVariant: 'ai-workforce',
    summary:
      'Reference architecture demonstrating touch-free face recognition check-ins, geo-fenced mobile logging, shift evaluation, and automated payroll preparation.',
    challenge:
      'Organizations managing multi-shift and field teams face high monthly HR overhead reconciling manual attendance registers, exception approvals, and payroll calculations.',
    approach:
      'Couple biometric and location-verified capture events with a deterministic shift-rules engine, leaving edge cases in a transparent HR review queue before payroll locking.',
    solution:
      'An HRMS platform combining face-recognition check-ins, geo-fenced ESS mobile apps, automated leave workflows, policy acknowledgements, and payroll-ready export reporting.',
    technologies: ['Python', 'React', 'Flutter', 'Node.js', 'MySQL', 'Google Cloud'],
    resultsNote:
      'Placeholder: Verified client metrics will be inserted here upon formal approval. No fictional outcomes are reported.',
    expectedOutcomeAreas: [
      'Consistent attendance tracking across offices, shifts, and remote zones',
      'Traceable approval workflow between employees, managers, and HR payroll teams',
      'Reduced spreadsheet handoffs ahead of monthly payroll processing',
    ],
  },
  {
    slug: 'banking-document-automation-blueprint',
    index: '03',
    title: 'Intelligent Document Intake & Review Pipeline',
    industry: 'Finance',
    categories: ['Finance', 'AI Solutions', 'Enterprise'],
    isSamplePlaceholder: true,
    clientDisplay: 'Sample Reference Blueprint (Client details pending publication approval)',
    image: ASSETS.caseCloudEnterprise,
    diagramVariant: 'banking',
    summary:
      'Reference blueprint showing how banking and finance operations apply structured extraction, rule checks, and human-in-the-loop sign-off to onboarding documents.',
    challenge:
      'High-volume verification teams manually open PDFs, scans, and supporting packets to key fields into core tracking software—slowing review turnaround and inviting transcription errors.',
    approach:
      'Design a guarded extraction workflow pairing automated classification with explicit confidence thresholds, source highlighting, and mandatory human approval before writing finalized records.',
    solution:
      'A role-scoped web review console backed by Python document pipelines, audit trails, encrypted storage boundaries, and API integration into downstream systems.',
    technologies: ['Python', '.NET', 'React', 'PostgreSQL', 'Azure'],
    resultsNote:
      'Placeholder: Verified client metrics will be inserted here upon formal approval. No fictional outcomes are reported.',
    expectedOutcomeAreas: [
      'Structured extraction accelerating routine verification prep',
      'Clear audit trail showing original source snippets and reviewer decisions',
      'Controlled RBAC governance aligned with financial review expectations',
    ],
  },
  {
    slug: 'retail-omnichannel-commerce-blueprint',
    index: '04',
    title: 'Multi-Outlet Retail Catalog & Order Operations Web Platform',
    industry: 'Retail',
    categories: ['Retail', 'Web Applications', 'Mobile Applications'],
    isSamplePlaceholder: true,
    clientDisplay: 'Sample Reference Blueprint (Client details pending publication approval)',
    diagramVariant: 'retail',
    summary:
      'Reference blueprint uniting online storefronts, inventory visibility across branches, and responsive mobile ordering into a single maintainable platform.',
    challenge:
      'Retail operators juggling separate online catalogs and store-level stock trackers encounter mismatched availability, manual order routing, and slow mobile browsing experiences.',
    approach:
      'Consolidate product taxonomy, pricing tiers, and branch inventory inside one central API layer feeding both customer-facing web apps and store staff tools.',
    solution:
      'A fast, accessible React storefront with responsive checkout workflows, centralized order dispatch dashboard, and cross-platform companion app for store operations.',
    technologies: ['React', 'React Native', 'Node.js', 'MongoDB', 'AWS'],
    resultsNote:
      'Placeholder: Verified client metrics will be inserted here upon formal approval. No fictional outcomes are reported.',
    expectedOutcomeAreas: [
      'Single source of truth for SKUs, pricing, and branch inventory status',
      'Fast, mobile-friendly customer browsing and order confirmation flows',
      'Streamlined dispatch visibility across multi-location retail teams',
    ],
  },
  {
    slug: 'manufacturing-mes-visibility-blueprint',
    index: '05',
    title: 'Production Floor Tracking & Shift Operations Portal',
    industry: 'Manufacturing',
    categories: ['Enterprise', 'Web Applications'],
    isSamplePlaceholder: true,
    clientDisplay: 'Sample Reference Blueprint (Client details pending publication approval)',
    diagramVariant: 'manufacturing',
    summary:
      'Reference blueprint digitizing shift handovers, quality inspection checklists, and equipment maintenance logs across manufacturing units.',
    challenge:
      'Paper logbooks and delayed end-of-week spreadsheets obscure recurring line bottlenecks, maintenance needs, and shift handover gaps until after output targets slip.',
    approach:
      'Replace static paper forms with structured tablet-ready input workflows tied to role permissions, unit identifiers, and consolidated leadership dashboards.',
    solution:
      'A modular operations web portal capturing shift checklists, inspection outcomes, downtime tags, and preventive maintenance schedules with structured reporting exports.',
    technologies: ['Angular', '.NET', 'C#', 'MySQL', 'Azure'],
    resultsNote:
      'Placeholder: Verified client metrics will be inserted here upon formal approval. No fictional outcomes are reported.',
    expectedOutcomeAreas: [
      'Structured shift handover records replacing informal paper notes',
      'Earlier visibility into recurring quality or equipment maintenance logs',
      'Consistent reporting across multiple factory shifts and units',
    ],
  },
  {
    slug: 'enterprise-legacy-modernization-blueprint',
    index: '06',
    title: 'Phased Enterprise Core Application Modernization',
    industry: 'Enterprise',
    categories: ['Enterprise', 'Finance', 'Web Applications'],
    isSamplePlaceholder: true,
    clientDisplay: 'Sample Reference Blueprint (Client details pending publication approval)',
    image: ASSETS.officialDigitalVisual,
    diagramVariant: 'enterprise',
    summary:
      'Reference blueprint demonstrating how aging internal desktop or monolithic apps transition incrementally to cloud-ready web architecture without downtime.',
    challenge:
      'Long-standing enterprise software holding critical domain rules becomes difficult to maintain, hard to integrate with newer partner APIs, and frustrating for modern teams.',
    approach:
      'Introduce an API façade around existing databases first, migrate high-friction user workflows module by module, and verify parity through parallel staging runs.',
    solution:
      'A modern web architecture delivered in predictable stages with documented APIs, upgraded authentication controls, automated build pipelines, and long-term support coverage.',
    technologies: ['Java', '.NET', 'React', 'PostgreSQL', 'AWS'],
    resultsNote:
      'Placeholder: Verified client metrics will be inserted here upon formal approval. No fictional outcomes are reported.',
    expectedOutcomeAreas: [
      'Reduced operational disruption via phased, reversible module rollouts',
      'Browser-accessible workflows replacing constrained legacy installs',
      'Clear technical documentation improving long-term team maintainability',
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
