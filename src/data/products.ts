import {ASSETS} from './company';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  url?: string;
  logo?: string;
  logoAlt?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  diagramVariant?: 'healthcare' | 'ai-workforce' | 'banking' | 'retail' | 'manufacturing' | 'enterprise' | 'agentic' | 'custom-sw' | 'ai-ops' | 'web-arch' | 'transform';
  overview: string;
  features: Array<{title: string; detail: string}>;
  benefits: string[];
  platforms: string;
  featuredTier: 'flagship' | 'suite';
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'docmotez',
    name: 'DocMotez',
    category: 'Digital Healthcare & Teleconsultation',
    tagline: 'Connected clinical care bringing patients, doctors, prescriptions, pharmacy, and billing into one ecosystem.',
    url: 'https://docmotez.com/',
    logo: ASSETS.productDocMotezLogo,
    logoAlt: 'DocMotez official logo',
    image: ASSETS.productDocMotez,
    imageAlt: 'Illustrative studio showcase of DocMotez clinical management and appointment platform on desktop and tablet',
    imageCaption: 'Illustrative product showcase — official DocMotez screenshots available upon request.',
    overview:
      'DocMotez is a digital healthcare and clinical management platform designed to streamline both patient care and clinic administration. With dedicated Patient and Doctor applications, it connects appointment discovery, virtual video consultations, electronic prescriptions, medical histories, pharmacy tracking, and billing.',
    features: [
      {
        title: 'Video & Audio Teleconsultation',
        detail: 'Enables remote face-to-face virtual consultations alongside private, secure messaging between doctors and patients.',
      },
      {
        title: 'AI-Powered Appointment Scheduling',
        detail: 'Lets patients discover verified doctors, book physical or virtual slots quickly, and receive automated appointment reminders.',
      },
      {
        title: 'E-Prescriptions & Health Records',
        detail: 'Digital prescription creation with file uploads and structured longitudinal medical history access.',
      },
      {
        title: 'Pharmacy & Billing Modules',
        detail: 'Integrated pharmacy workflow tracking and patient invoicing simplifying day-to-day clinic administration.',
      },
      {
        title: 'DocMotez Patient App',
        detail: 'Mobile health hub for booking consultations, viewing past records, receiving medication reminders, and remote follow-ups.',
      },
      {
        title: 'DocMotez Doctor App',
        detail: 'Focused practitioner interface for managing patient queues, conducting video visits, and issuing digital prescriptions.',
      },
    ],
    benefits: [
      'Extends clinic reach through reliable virtual and hybrid care delivery.',
      'Minimizes missed appointments with structured scheduling and automated reminders.',
      'Brings consultations, prescriptions, pharmacy, and billing under one operational platform.',
    ],
    platforms: 'Web platform · Patient App · Doctor App',
    featuredTier: 'flagship',
  },
  {
    id: 'yaa-connect',
    name: 'Yaa Connect HRMS',
    category: 'Workforce & HR Automation',
    tagline: 'AI-powered HR management, attendance verification, and payroll automation in one unified platform.',
    url: 'https://yaaconnect.com/',
    logo: ASSETS.productYaaConnectLogo,
    logoAlt: 'Yaa Connect HRMS official logo',
    image: ASSETS.productYaaConnect,
    imageAlt: 'Illustrative studio showcase of Yaa Connect HRMS analytics dashboard on a matte aluminum laptop',
    imageCaption: 'Illustrative product showcase — official Yaa Connect screenshots available upon request.',
    overview:
      'Yaa Connect streamlines everyday human resource operations for growing and enterprise teams. By uniting biometric face-recognition attendance, geo-fencing, leave management, shift scheduling, and automated payroll calculations, it removes manual HR spreadsheets and strengthens workforce visibility.',
    features: [
      {
        title: 'Face Recognition & AI Attendance',
        detail: 'Touch-free biometric check-ins with rule-based evaluation of shift timings, late arrivals, early departures, and work hours.',
      },
      {
        title: 'Geo-Fencing Attendance',
        detail: 'Location-aware attendance logging tailored to remote, branch, and field staff working within approved zones.',
      },
      {
        title: 'Automated Payroll Processing',
        detail: 'Links attendance records, leaves, allowances, deductions, and bonuses directly to digital payslip generation.',
      },
      {
        title: 'Core HR & Bulk Operations',
        detail: 'Centralized employee database with department hierarchies, role-based access control, bulk upload, and audit-ready export.',
      },
      {
        title: 'Employee Self-Service (ESS) App',
        detail: 'Mobile access empowering staff to track attendance, apply for leave, check balances, and download payslips independently.',
      },
      {
        title: 'HR Copilot, Compliance & Reports',
        detail: 'AI-assisted operational queries, policy acknowledgement tracking, performance reviews, and workforce analytics.',
      },
    ],
    benefits: [
      'Connects attendance directly to payroll preparation without manual reconciliation.',
      'Supports distributed offices, factories, and field teams from a single web and mobile system.',
      'Reduces routine HR inquiry load through Employee Self-Service workflows.',
    ],
    platforms: 'Web platform · Mobile ESS App',
    featuredTier: 'flagship',
  },
  {
    id: 'doc-dentq',
    name: 'Doc DentQ',
    category: 'Dental Clinic Management',
    tagline: 'Cloud-based dental practice management with tooth-wise X-ray imaging, treatment packages, smart billing, and pharmacy control.',
    url: 'https://docdentq.docmotez.com/',
    diagramVariant: 'healthcare',
    overview:
      'Part of the DocMotez healthcare ecosystem, Doc DentQ digitizes day-to-day dental clinic operations for dentists, receptionists, nurses, pharmacists, and patients—combining imaging, scheduling, treatment packages, and WhatsApp-ready billing in one secure cloud portal.',
    features: [
      {
        title: 'Tooth-Wise X-Rays & Imaging',
        detail: 'Upload, organize, and review close-up dental radiographs mapped directly to individual teeth across treatment stages.',
      },
      {
        title: 'Appointment & Queue Tracking',
        detail: 'Real-time booking calendars, past/upcoming visit logs, automated reminders, and video teleconsultation support.',
      },
      {
        title: 'Family Profiles & Clinical History',
        detail: 'Centralized patient records linking family members under unified accounts with role-based staff access control.',
      },
      {
        title: 'Treatment Packages, Billing & Pharmacy',
        detail: 'Build customized dental packages, generate WhatsApp-ready invoices, write digital prescriptions, and manage clinic pharmacy stock.',
      },
    ],
    benefits: [
      'Unifies imaging, prescriptions, billing, and follow-ups inside a single dental chart.',
      'Protects sensitive patient records with cloud encryption and strict role-based portals.',
    ],
    platforms: 'Web portal · Mobile Companion Apps',
    featuredTier: 'suite',
  },
  {
    id: 'turfylock',
    name: 'TurfyLock',
    category: 'Sports Venue & Turf Booking',
    tagline: 'Instant multi-sport turf and ground discovery, live slot reservation, and secure online payments.',
    url: 'https://turfylock.com/',
    diagramVariant: 'retail',
    overview:
      'TurfyLock connects players, clubs, and sports venues across India for cricket, football, badminton, basketball, and tennis. Athletes discover verified facilities with transparent pricing, view live slot availability, and lock bookings online without manual phone calls.',
    features: [
      {
        title: 'Real-Time Slot Availability',
        detail: 'Live turf and court schedules allowing instant reservations without double booking or back-and-forth phone calls.',
      },
      {
        title: 'Multi-Sport Discovery & Pricing',
        detail: 'Location-based search with verified venue photographs, transparent hourly rates, and sport-specific filtering.',
      },
      {
        title: 'Secure Online Payments',
        detail: 'Integrated digital payment checkout supporting smooth booking confirmation and cancellation/refund workflows.',
      },
      {
        title: 'History, Favorites & Reminders',
        detail: 'Bookmark preferred arenas, track upcoming match reservations, and receive automated slot reminders on mobile.',
      },
    ],
    benefits: [
      'Eliminates manual register management and double-booked game slots for venue owners.',
      'Delivers fast, mobile-first discovery and booking across Android and iOS.',
    ],
    platforms: 'Web platform · Android · iOS',
    featuredTier: 'suite',
  },
  {
    id: 'ai-summary',
    name: 'AI Summary',
    category: 'Clinical AI Automation',
    tagline: 'AI discharge summary workflow turning structured inpatient clinical notes into clear, clinician-reviewed summaries.',
    diagramVariant: 'agentic',
    overview:
      'AI Summary assists hospital care teams in drafting clear, structured patient discharge summaries from clinical notes, diagnoses, lab observations, and medication schedules—designed around clinician review and final sign-off before release.',
    features: [
      {
        title: 'Structured Discharge Drafting',
        detail: 'Organizes admission details, hospital course, investigations, procedures, and follow-up advice into standardized clinical sections.',
      },
      {
        title: 'Medication & Instruction Clarity',
        detail: 'Presents prescribed regimens, warnings, and review schedules in clean, patient-readable formatting.',
      },
      {
        title: 'Human-in-the-Loop Sign-Off',
        detail: 'Keeps attending physicians in full control with side-by-side editing and approval prior to finalizing any record.',
      },
      {
        title: 'Hospital Workflow Integration',
        detail: 'Engineered to integrate cleanly with existing clinic management platforms and electronic record systems.',
      },
    ],
    benefits: [
      'Reduces repetitive manual drafting workload during peak hospital discharge hours.',
      'Improves formatting consistency across departments while retaining physician accountability.',
    ],
    platforms: 'Healthcare AI Workflow · Request Private Demo',
    featuredTier: 'suite',
  },
  {
    id: 'aarudam-ai',
    name: 'Aarudam AI',
    category: 'Consumer AI & Cultural Intelligence',
    tagline: 'AI-powered astrology platform combining traditional horary and Vedic principles with multilingual guidance.',
    url: 'https://aarudamai.com/',
    diagramVariant: 'ai-ops',
    overview:
      'Aarudam AI brings traditional astrological and Siddhar/horary interpretation systems together with modern artificial intelligence—providing structured chart calculations, personalized interpretations, and multilingual question-based guidance.',
    features: [
      {
        title: 'AI-Powered Chart Interpretations',
        detail: 'Automates birth chart evaluation, numerology calculations, and structured daily or life-pattern summaries.',
      },
      {
        title: 'Instant Question Guidance',
        detail: 'Lets users submit personal questions and receive grounded interpretations inspired by traditional Arudam methods.',
      },
      {
        title: 'Multilingual Accessibility',
        detail: 'Designed to serve regional and global audiences across multiple languages effortlessly.',
      },
      {
        title: 'Web & Mobile Experience',
        detail: 'Accessible interface enabling returning users to revisit saved reports and personalized insights anytime.',
      },
    ],
    benefits: [
      'Bridges domain-specific traditional knowledge bases with responsive AI generation.',
      'Demonstrates Yaa Creations consumer AI product engineering and multilingual UX.',
    ],
    platforms: 'Web platform · Mobile App',
    featuredTier: 'suite',
  },
];

export interface ErpModuleGroup {
  title: string;
  items: Array<{name: string; detail: string}>;
}

export interface ErpSuite {
  id: 'client-management' | 'sale-management';
  label: string;
  subtitle: string;
  audience: string;
  groups: ErpModuleGroup[];
  reports?: {
    headline: string;
    note: string;
    categories: Array<{name: string; items: string[]}>;
  };
}

export const YAA_ERP_META = {
  id: 'yaa-erp',
  name: 'Yaa ERP',
  category: 'Enterprise Resource Planning · Dual-Suite Platform',
  tagline: 'Two specialized operational suites uniting lead-to-client billing, GST invoicing, inventory, procurement, and 52 built-in financial reports.',
  overview:
    'Yaa ERP is engineered by Yaa Creations as two purpose-built business suites—the Client Management Suite for service companies, agencies, SaaS teams, and B2B account managers, and the Sale Management Suite for retail, wholesale, and distribution businesses.',
};

export const YAA_ERP_SUITES: ErpSuite[] = [
  {
    id: 'client-management',
    label: '1. Client Management Suite',
    subtitle: 'End-to-end lead tracking, subscriptions, GST invoicing, WhatsApp PDF sharing, and role-scoped KPIs.',
    audience: 'Built for service companies, agencies, SaaS teams, and B2B account managers.',
    groups: [
      {
        title: 'Lead & Client Pipeline',
        items: [
          {
            name: 'Lead Capture & Tracking',
            detail: 'Track incoming prospects with source, status, priority, follow-up dates, feedback notes, and sub-organization/branch assignment.',
          },
          {
            name: 'One-Click Lead-to-Client Conversion',
            detail: 'Convert qualified leads directly into active Client Accounts without re-entering company, contact, or address details.',
          },
          {
            name: '360° Client Directory',
            detail: 'Manage corporate profiles with GSTIN, PAN, contact details, linked products/plans, and shared company & client document attachments.',
          },
        ],
      },
      {
        title: 'Client Billing, Subscriptions & Payments',
        items: [
          {
            name: 'Full Billing Lifecycle',
            detail: 'Create Quotations, convert to Proforma Invoices, and issue Tax Invoices with line-item discounts, CGST/SGST/IGST calculations, and rounding adjustments.',
          },
          {
            name: 'One-Click WhatsApp PDF Sharing',
            detail: 'Send Quotations, Proforma Invoices, and Invoices as PDF documents directly via WhatsApp.',
          },
          {
            name: 'Subscription & Plan Management',
            detail: 'Configure fixed, custom, or cycle-based plans (Monthly, Quarterly, Half-Yearly, Yearly) with automated GST calculation and renewal/expiry tracking.',
          },
          {
            name: 'Payment & TDS Tracking',
            detail: 'Record full or partial settlements with TDS/bank deduction support and downloadable payment receipts.',
          },
        ],
      },
      {
        title: 'Analytics & Team Visibility',
        items: [
          {
            name: 'Role-Scoped Dashboards',
            detail: 'Dedicated KPI views for Organization Admins, Sub-Organization Admins, Branch Admins, and operational staff.',
          },
          {
            name: 'Reports & Analytics',
            detail: 'Monitor revenue trends, product-wise revenue, lead conversion funnels, payment status breakdowns, and top clients with CSV export.',
          },
        ],
      },
    ],
  },
  {
    id: 'sale-management',
    label: '2. Sale Management Suite',
    subtitle: 'Complete GST billing, batch inventory, procurement, cash & banking, and 52 compliance-ready reports.',
    audience: 'Built for retail, wholesale, and distribution businesses.',
    groups: [
      {
        title: 'Inventory & Stock Control',
        items: [
          {
            name: 'Catalog Organization',
            detail: 'Structure products cleanly by Category, Subcategory, and Units with Excel bulk upload and AI-assisted product image support.',
          },
          {
            name: 'Advanced Item Pricing & Tracking',
            detail: 'Support HSN/SAC codes, MRP-based pricing, wholesale quantity tiers, batch numbers, manufacturing & expiry dates, and custom item fields.',
          },
          {
            name: 'Live Stock Monitoring',
            detail: 'Track on-hand stock quantities, batch balances, inward/outward stock movements, and negative-stock sale prevention controls.',
          },
        ],
      },
      {
        title: 'End-to-End Sales Hub',
        items: [
          {
            name: 'Document Conversion Workflow',
            detail: 'Seamlessly convert Estimates / Quotations → Proforma Invoices → Sales Orders → Delivery Challans → Sales Invoices.',
          },
          {
            name: 'Flexible GST Billing',
            detail: 'Toggle With/Without GST, Intra-State (CGST + SGST) vs. Inter-State (IGST), line-item & overall discounts, freight charges, and round-off.',
          },
          {
            name: 'Customer & Credit Management',
            detail: 'Track customer ledgers, credit limits, credit utilization, and available credit in real time during billing.',
          },
          {
            name: 'Sales Rep & Collections Tracking',
            detail: 'Assign sales representatives, record Payment-In receipts and Sales Returns, and manage overdue receivables and follow-ups under Collections.',
          },
          {
            name: 'Split & Multi-Mode Payments',
            detail: 'Accept single or split payments across Cash, Bank, and digital modes, and share invoices, orders, challans, receipts, and credit notes via WhatsApp PDF or print.',
          },
        ],
      },
      {
        title: 'Procurement, Expenses & Banking',
        items: [
          {
            name: 'Supplier & Purchase Flow',
            detail: 'Manage Suppliers, Purchase Requests, Purchase Bills (with split payments, freight, and supplier credits), Purchase Returns (Debit Notes), and Payment-Out.',
          },
          {
            name: 'Expense Management',
            detail: 'Categorize and track operating expenses and payment modes.',
          },
          {
            name: 'Cash & Bank Management',
            detail: 'Monitor Bank Accounts and Cash In-Hand counter inflows, outflows, and adjustment audit trails.',
          },
        ],
      },
    ],
    reports: {
      headline: '52 Built-In Reports across 7 Categories',
      note: 'All reports exportable to Excel/CSV and print-ready layouts.',
      categories: [
        {
          name: 'Transaction & Accounting',
          items: [
            'Bill-Wise Profit',
            'Day Book',
            'All Transactions',
            'Profit & Loss Statement',
            'Cashflow Statement',
            'Balance Sheet Overview',
          ],
        },
        {
          name: 'Inventory & Stock',
          items: [
            'Stock Summary & Valuation',
            'Low Stock Alerts',
            'Item Stock Movement',
            'Category-wise Stock',
            'Item Wise P&L',
          ],
        },
        {
          name: 'Sales & Collections',
          items: [
            'Sales Performance',
            'Customer Ledgers',
            'Aging Reports (0–30 / 31–60 / 61–90 / 90+ days)',
            'Sales Rep Collections',
            'Bank Statements',
          ],
        },
        {
          name: 'Purchase & Expense',
          items: [
            'Supplier Ledgers',
            'Purchase & Payment-Out Reports',
            'Expense Category & Voucher Reports',
          ],
        },
        {
          name: 'Tax & GST Compliance',
          items: [
            'HSN Summary',
            'GSTR-1 Slabs Summary',
            'GSTR-2 (Purchase ITC)',
            'GSTR-3B Net Liability',
            'GSTR-9 Annual Summary',
            'SAC & TDS/TCS Reports',
          ],
        },
      ],
    },
  },
];
