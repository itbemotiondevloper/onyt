export interface IndustryChallengeCard {
  num: string;
  today: string;
  withSystem: string;
}

export interface IndustryOperationNode {
  num: string;
  title: string;
  description: string;
}

export interface IndustrySegment {
  num: string;
  title: string;
  description: string;
}

export interface IndustryToolkitItem {
  orderLabel: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
}

export interface IndustryProcessStage {
  num: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface IndustryFAQItem {
  question: string;
  answer: string;
}

export interface IndustryDetailData {
  slug: string;
  name: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubcopy: string;
  pipelineLabel: string;
  pipelineNodes: string[];

  // 01: Challenges (Scroll-Flip Cards: Today -> With the Right System)
  challengesTitle: string;
  challengesSubtitle: string;
  challenges: IndustryChallengeCard[];

  // 02: Operations Map (Where it all connects)
  operationsTitle: string;
  operationsSubtitle: string;
  operations: IndustryOperationNode[];

  // 03: Customer Segments
  segmentsTitle: string;
  segmentsSubtitle: string;
  segments: IndustrySegment[];

  // 04: Toolkit
  toolkitTitle: string;
  toolkitSubtitle: string;
  toolkit: IndustryToolkitItem[];

  // 05: Process
  processTitle: string;
  processStages: IndustryProcessStage[];

  // 06: FAQs
  faqTitle: string;
  faqSubtitle: string;
  faqs: IndustryFAQItem[];

  // 07: Next Industry
  nextIndustry: {
    title: string;
    subtitle: string;
    href: string;
  };
}

export const INDUSTRY_DETAILS_MAP: Record<string, IndustryDetailData> = {
  'saas-technology': {
    slug: 'saas-technology',
    name: 'Startups & SaaS',
    heroTitleLine1: 'Startups & SaaS.',
    heroTitleLine2: 'From idea to scale.',
    heroSubcopy:
      'Technical leadership, product engineering and growth systems for founders building software products.',
    pipelineLabel: 'JOINED UP, LIVE',
    pipelineNodes: ['IDEA', 'PROTOTYPE', 'LAUNCH', 'GROWTH', 'SCALE'],

    challengesTitle: 'Sound familiar?',
    challengesSubtitle: 'Where this sector gets stuck, and what changes.',
    challenges: [
      {
        num: '01',
        today: 'We have an idea and no technical co-founder.',
        withSystem: 'A senior technical lead and, if needed, a team to build it.',
      },
      {
        num: '02',
        today: 'Our prototype works, but we doubt it will survive real users.',
        withSystem: 'A review and hardening plan that turns a prototype into a reliable product.',
      },
      {
        num: '03',
        today: 'We need engineers now, but hiring takes months.',
        withSystem: 'Dedicated developers or an extended team, working in your tools.',
      },
    ],

    operationsTitle: 'Where it all connects.',
    operationsSubtitle: 'The stages of a product that technology can support.',
    operations: [
      {
        num: '01',
        title: 'Idea',
        description: 'Shaping the problem, the users and the smallest version worth building.',
      },
      {
        num: '02',
        title: 'Prototype',
        description: 'Fast, clickable versions to test the idea with real people before heavy investment.',
      },
      {
        num: '03',
        title: 'Launch',
        description: 'A reliable first release with the foundations, such as security, backups and monitoring, in place.',
      },
      {
        num: '04',
        title: 'Growth',
        description: 'New features, integrations and analytics, shipped in steady, tested stages.',
      },
      {
        num: '05',
        title: 'Scale',
        description: 'Performance, reliability and a team that grows with demand.',
      },
    ],

    segmentsTitle: 'Different stages, different needs.',
    segmentsSubtitle: 'One sector, four stages of a product.',
    segments: [
      {
        num: '01',
        title: 'Idea to prototype',
        description: 'Validating product-market fit quickly with lean architectures and clickable MVPs.',
      },
      {
        num: '02',
        title: 'Early traction',
        description: 'Hardening onboarding, analytics, and conversion funnels for your first 1,000 paying users.',
      },
      {
        num: '03',
        title: 'Growing product',
        description: 'Shipping integrations, role permissions, and performance marketing loops without tech debt.',
      },
      {
        num: '04',
        title: 'Established products needing capacity',
        description: 'Embedded senior engineers and growth leads extending your core team immediately.',
      },
    ],

    toolkitTitle: 'The toolkit for it.',
    toolkitSubtitle: 'The service areas that usually fit, in the order we would reach for them.',
    toolkit: [
      {
        orderLabel: 'USUALLY FIRST (START HERE)',
        title: 'Digital Engineering',
        tagline: 'Senior judgement, right-sized.',
        description: 'Architecture, Next.js product builds, and technical leadership from Day 0.',
        href: '/services/digital-engineering',
      },
      {
        orderLabel: 'THEN',
        title: 'Performance Marketing',
        tagline: 'Demand that compounds.',
        description: 'Full-funnel B2B/SaaS acquisition, landing pages, and blended CAC attribution.',
        href: '/services/performance-marketing',
      },
      {
        orderLabel: 'THEN',
        title: 'Brand Identity',
        tagline: 'Category authority.',
        description: 'Distinctive visual systems and design tokens that command enterprise trust.',
        href: '/services/brand-identity',
      },
    ],

    processTitle: 'A process you can follow.',
    processStages: [
      {
        num: '01',
        title: 'Discover',
        description: 'We map your users, product bottlenecks, and technical constraints before writing code.',
        deliverables: ['Architecture Audit', 'User Flow Map', 'MVP Scope Spec'],
      },
      {
        num: '02',
        title: 'Plan',
        description: 'We define the data model, design system, and sprint roadmap with clear milestones.',
        deliverables: ['Design Tokens', 'API Contracts', 'Sprint Schedule'],
      },
      {
        num: '03',
        title: 'Build',
        description: 'Weekly production releases with clean TypeScript, automated tests, and live previews.',
        deliverables: ['Production Code', 'Telemetry & Analytics', 'QA Verification'],
      },
      {
        num: '04',
        title: 'Evolve',
        description: 'Continuous CRO experiments, feature iterations, and scaling infrastructure as demand grows.',
        deliverables: ['CRO Experiments', 'Performance Tuning', 'Ongoing Velocity'],
      },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers for this sector.',
    faqs: [
      {
        question: 'Do you build MVPs?',
        answer: 'Yes. We scope and ship lean, production-ready MVPs in focused 4–8 week sprints so you can test with real users without accumulating throwaway code.',
      },
      {
        question: 'Can you review a prototype we built with AI tools or in-house?',
        answer: 'Yes. We audit existing prototypes for security, database scaling, and UX bottlenecks, then harden them into reliable production platforms.',
      },
      {
        question: 'When does a startup need senior technical leadership?',
        answer: 'Before major architectural decisions, hiring your first engineering team, or migrating off an early prototype.',
      },
      {
        question: 'Can you work alongside our existing developers?',
        answer: 'Yes. We integrate directly into your GitHub, Linear, and Slack workflows as an embedded extension of your team.',
      },
      {
        question: 'Who owns the code and intellectual property?',
        answer: 'You do — 100% of the repository, design files, cloud accounts, and IP belong to you from day one.',
      },
      {
        question: 'How do we get started?',
        answer: 'Book a discovery call. We review your current stage, share an honest technical recommendation, and outline a clear first sprint.',
      },
    ],

    nextIndustry: {
      title: 'E-Commerce & D2C',
      subtitle: 'From browsing to repeat orders.',
      href: '/industries/e-commerce',
    },
  },

  'e-commerce': {
    slug: 'e-commerce',
    name: 'E-Commerce & D2C',
    heroTitleLine1: 'E-Commerce & D2C.',
    heroTitleLine2: 'From browsing to repeat orders.',
    heroSubcopy:
      'High-converting storefronts, performance marketing engines, and retention systems built for consumer brands.',
    pipelineLabel: 'JOINED UP, LIVE',
    pipelineNodes: ['DISCOVERY', 'PRODUCT PAGE', 'CHECKOUT', 'FULFILMENT', 'RETENTION'],

    challengesTitle: 'Sound familiar?',
    challengesSubtitle: 'Where this sector gets stuck, and what changes.',
    challenges: [
      {
        num: '01',
        today: 'Our store looks fine, but visitors leave without buying.',
        withSystem: 'Streamlined product pages, faster mobile checkout, and drop-off telemetry.',
      },
      {
        num: '02',
        today: 'Ad spend is rising while our ROAS keeps shrinking.',
        withSystem: 'Creative testing loops paired with high-converting landing experiences.',
      },
      {
        num: '03',
        today: 'Orders, stock, and accounting live in disconnected tools.',
        withSystem: 'Unified inventory, GST billing, shipping, and CRM synced automatically.',
      },
    ],

    operationsTitle: 'Where it all connects.',
    operationsSubtitle: 'The stages of commerce that digital systems can support.',
    operations: [
      { num: '01', title: 'Discovery', description: 'Paid social, search, and organic content bringing high-intent shoppers in.' },
      { num: '02', title: 'Product Page', description: 'Fast, persuasive PDPs with clear variants, social proof, and zero layout shift.' },
      { num: '03', title: 'Checkout', description: 'One-tap mobile checkout with UPI, cards, COD verification, and upsells.' },
      { num: '04', title: 'Fulfilment', description: 'Automated inventory sync, shipping labels, and real-time order tracking.' },
      { num: '05', title: 'Retention', description: 'WhatsApp, email, and loyalty flows turning first-time buyers into repeat customers.' },
    ],

    segmentsTitle: 'Different stages, different needs.',
    segmentsSubtitle: 'One sector, four stages of retail growth.',
    segments: [
      { num: '01', title: 'New D2C launches', description: 'Brand identity, Shopify or custom storefront, and launch campaigns ready to sell.' },
      { num: '02', title: 'Scaling consumer brands', description: 'CRO experiments, AOV boosters, and full-funnel Meta & Google scaling.' },
      { num: '03', title: 'Omnichannel & multi-warehouse', description: 'ERP, POS, and marketplace inventory synced cleanly in real time.' },
      { num: '04', title: 'Custom B2B & marketplaces', description: 'Tiered wholesale pricing, multi-vendor payouts, and custom ordering portals.' },
    ],

    toolkitTitle: 'The toolkit for it.',
    toolkitSubtitle: 'The service areas that usually fit, in the order we would reach for them.',
    toolkit: [
      {
        orderLabel: 'USUALLY FIRST (START HERE)',
        title: 'Website Development',
        tagline: 'Online stores built to sell.',
        description: 'Shopify Plus or custom Next.js storefronts engineered for speed and conversion.',
        href: '/services/website-development',
      },
      {
        orderLabel: 'THEN',
        title: 'Performance Marketing',
        tagline: 'Profitable customer acquisition.',
        description: 'Creative-led paid media and CRO loops that scale ROAS sustainably.',
        href: '/services/performance-marketing',
      },
      {
        orderLabel: 'THEN',
        title: 'Brand Identity',
        tagline: 'Memorable unboxing & recall.',
        description: 'Packaging, visual identity, and campaign art direction that commands loyalty.',
        href: '/services/brand-identity',
      },
    ],

    processTitle: 'A process you can follow.',
    processStages: [
      { num: '01', title: 'Discover', description: 'Audit funnel drop-offs, unit economics, and customer buying behaviour.', deliverables: ['Funnel Audit', 'Cohort Analysis', 'UX Benchmark'] },
      { num: '02', title: 'Plan', description: 'Design high-converting PDPs, checkout flows, and creative testing matrices.', deliverables: ['Storefront Wireframes', 'Tracking Plan', 'Media Roadmap'] },
      { num: '03', title: 'Build', description: 'Ship sub-second storefront updates, payment integrations, and ad creatives.', deliverables: ['Live Storefront', 'Server-Side Pixel', 'Launch Creatives'] },
      { num: '04', title: 'Evolve', description: 'Weekly A/B tests on AOV, checkout completion, and retention cohorts.', deliverables: ['CRO Iterations', 'ROAS Scaling', 'Retention Flows'] },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers for this sector.',
    faqs: [
      { question: 'Shopify or custom-coded: which is right for us?', answer: 'For most D2C brands, Shopify Plus gives the fastest path to market. When you need custom configurators, B2B rules, or multi-vendor logic, we build custom headless storefronts.' },
      { question: 'Can you improve conversion without rebuilding our whole site?', answer: 'Yes. We frequently run targeted CRO sprints on product pages, cart drawers, and checkout flows for immediate revenue lift.' },
      { question: 'Do you handle Indian payment gateways, UPI, and GST?', answer: 'Yes — Razorpay, Cashfree, Shiprocket, GST invoicing, and COD verification are standard in our builds.' },
      { question: 'Can you connect our ERP or warehouse inventory?', answer: 'Yes. We integrate stores directly with Zoho, Tally, Unicommerce, and custom inventory systems.' },
      { question: 'How do you measure marketing success?', answer: 'We track blended MER, contribution margin, CAC, and 60/90-day LTV — not vanity impressions.' },
      { question: 'How fast can we launch?', answer: 'Focused storefront and campaign sprints typically go live within 4–6 weeks.' },
    ],

    nextIndustry: {
      title: 'Healthcare & Clinics',
      subtitle: 'From appointment to follow-up.',
      href: '/industries/healthcare',
    },
  },

  'healthcare': {
    slug: 'healthcare',
    name: 'Healthcare & Clinics',
    heroTitleLine1: 'Healthcare & Clinics.',
    heroTitleLine2: 'From appointment to follow-up.',
    heroSubcopy:
      'Patient-first booking platforms, secure clinical portals, and local visibility systems built for modern healthcare providers.',
    pipelineLabel: 'JOINED UP, LIVE',
    pipelineNodes: ['APPOINTMENTS', 'CHECK-IN', 'CARE', 'BILLING', 'FOLLOW-UP'],

    challengesTitle: 'Sound familiar?',
    challengesSubtitle: 'Where this sector gets stuck, and what changes.',
    challenges: [
      { num: '01', today: 'Patients still call the front desk just to book or reschedule.', withSystem: 'Real-time online slot booking with automated WhatsApp & SMS reminders.' },
      { num: '02', today: 'Patient records, lab reports, and billing live in separate registers.', withSystem: 'Unified patient profiles with secure role-based access and instant report sharing.' },
      { num: '03', today: 'Local patients cannot find our specialists on search or maps.', withSystem: 'High-trust medical web flagships with local SEO and doctor directory architecture.' },
    ],

    operationsTitle: 'Where it all connects.',
    operationsSubtitle: 'The stages of care that technology can support.',
    operations: [
      { num: '01', title: 'Appointments', description: 'Frictionless online scheduling by doctor, specialty, and location.' },
      { num: '02', title: 'Check-in', description: 'Digital intake forms and queue status before the patient even arrives.' },
      { num: '03', title: 'Care', description: 'Clean clinical dashboards with history, prescriptions, and lab attachments.' },
      { num: '04', title: 'Billing', description: 'Transparent invoicing, insurance workflows, and digital receipts.' },
      { num: '05', title: 'Follow-up', description: 'Automated post-visit care instructions, report alerts, and recall reminders.' },
    ],

    segmentsTitle: 'Different practices, different needs.',
    segmentsSubtitle: 'One sector, four types of care providers.',
    segments: [
      { num: '01', title: 'Clinics & independent practices', description: 'Credible web presence, online booking, and automated patient reminders.' },
      { num: '02', title: 'Diagnostic centres & labs', description: 'Home-collection scheduling and secure online report portals.' },
      { num: '03', title: 'Hospitals & nursing homes', description: 'Multi-department directories, emergency routing, and HIS integrations.' },
      { num: '04', title: 'Specialty & wellness practices', description: 'Teleconsultation flows, recurring care plans, and patient education hubs.' },
    ],

    toolkitTitle: 'The toolkit for it.',
    toolkitSubtitle: 'The service areas that usually fit, in the order we would reach for them.',
    toolkit: [
      { orderLabel: 'USUALLY FIRST (START HERE)', title: 'Website Development', tagline: 'Trust-first patient portals.', description: 'Accessible, fast medical websites with integrated appointment booking.', href: '/services/website-development' },
      { orderLabel: 'THEN', title: 'Digital Engineering', tagline: 'Secure clinical workflows.', description: 'Custom patient portals, lab integrations, and encrypted data pipelines.', href: '/services/digital-engineering' },
      { orderLabel: 'THEN', title: 'SEO & Organic Growth', tagline: 'Local patient discovery.', description: 'Structured medical schema and local search visibility across specialties.', href: '/services/search-engine-optimization' },
    ],

    processTitle: 'A process you can follow.',
    processStages: [
      { num: '01', title: 'Discover', description: 'Map patient journeys, front-desk bottlenecks, and data privacy requirements.', deliverables: ['Patient Flow Audit', 'Compliance Checklist', 'System Spec'] },
      { num: '02', title: 'Plan', description: 'Design accessible booking UX, doctor directories, and integration schemas.', deliverables: ['Accessible UI Kit', 'Booking Architecture', 'Integration Plan'] },
      { num: '03', title: 'Build', description: 'Engineer encrypted web apps, reminder automations, and HIS/lab connectors.', deliverables: ['Patient Portal', 'Booking Engine', 'Security Hardening'] },
      { num: '04', title: 'Evolve', description: 'Expand local search presence, teleconsultation, and patient retention.', deliverables: ['Local SEO Growth', 'Analytics Telemetry', 'Ongoing Support'] },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers for this sector.',
    faqs: [
      { question: 'Can patients book appointments online by doctor and location?', answer: 'Yes. We build real-time slot selection with automated confirmations and rescheduling.' },
      { question: 'How do you protect sensitive patient data?', answer: 'We enforce strict encryption in transit and at rest, role-based access controls, and regular security audits.' },
      { question: 'Can you integrate with our existing lab or billing software?', answer: 'Yes. We build API bridges to sync patient records, lab PDFs, and billing statuses.' },
      { question: 'Can we migrate from paper registers or spreadsheets?', answer: 'Yes. We structure clean data imports and train your front-desk staff on the new workflow.' },
      { question: 'Will our clinics rank on Google for local treatments?', answer: 'Every build includes medical structured data, fast mobile performance, and location-specific SEO architecture.' },
      { question: 'How do we get started?', answer: 'Schedule a short discovery call so we can review your clinic workflow and recommend a phased rollout.' },
    ],

    nextIndustry: {
      title: 'Real Estate & PropTech',
      subtitle: 'From discovery to closing.',
      href: '/industries/real-estate',
    },
  },

  'real-estate': {
    slug: 'real-estate',
    name: 'Real Estate & PropTech',
    heroTitleLine1: 'Real Estate & PropTech.',
    heroTitleLine2: 'From discovery to closing.',
    heroSubcopy:
      'Interactive property showcases, high-intent lead engines, and CRM-connected portals for developers and brokerages.',
    pipelineLabel: 'JOINED UP, LIVE',
    pipelineNodes: ['DISCOVERY', 'VIRTUAL TOUR', 'QUALIFICATION', 'SITE VISIT', 'CLOSING'],

    challengesTitle: 'Sound familiar?',
    challengesSubtitle: 'Where this sector gets stuck, and what changes.',
    challenges: [
      { num: '01', today: 'Paid campaigns bring hundreds of unqualified leads that waste sales time.', withSystem: 'Intent-filtered landing experiences with smart budget/unit pre-qualification.' },
      { num: '02', today: 'Brochures and floor plans look dated and fail to justify premium pricing.', withSystem: 'Interactive unit explorers, virtual walkthroughs, and editorial brand flagships.' },
      { num: '03', today: 'Inquiries get lost between portals, WhatsApp, and sales spreadsheets.', withSystem: 'Instant CRM routing with automated site-visit scheduling and follow-up.' },
    ],

    operationsTitle: 'Where it all connects.',
    operationsSubtitle: 'The stages of property sales that technology can support.',
    operations: [
      { num: '01', title: 'Discovery', description: 'Targeted search and social campaigns capturing active property buyers.' },
      { num: '02', title: 'Virtual Tour', description: 'Immersive floor plans, neighbourhood maps, and amenity storytelling.' },
      { num: '03', title: 'Qualification', description: 'Interactive unit & EMI calculators capturing verified buyer intent.' },
      { num: '04', title: 'Site Visit', description: 'Instant calendar booking synced directly to your sales team.' },
      { num: '05', title: 'Closing', description: 'CRM attribution tracking every rupee of ad spend to booked units.' },
    ],

    segmentsTitle: 'Different portfolios, different needs.',
    segmentsSubtitle: 'One sector, four property models.',
    segments: [
      { num: '01', title: 'Luxury residential developers', description: 'Editorial project flagships that command authority and HNI trust.' },
      { num: '02', title: 'Commercial & coworking spaces', description: 'Floor-plate availability, B2B lead routing, and tour scheduling.' },
      { num: '03', title: 'PropTech platforms', description: 'Scalable listing engines, map search, and agent dashboards.' },
      { num: '04', title: 'Multi-project brokerages', description: 'Unified search portals with automated CRM and WhatsApp lead sync.' },
    ],

    toolkitTitle: 'The toolkit for it.',
    toolkitSubtitle: 'The service areas that usually fit, in the order we would reach for them.',
    toolkit: [
      { orderLabel: 'USUALLY FIRST (START HERE)', title: 'Brand Identity', tagline: 'Flagship positioning.', description: 'Distinctive project branding and architectural visual language.', href: '/services/brand-identity' },
      { orderLabel: 'THEN', title: 'Website Development', tagline: 'Interactive property showcases.', description: 'Fast, mobile-first project sites with unit selectors and CRM sync.', href: '/services/website-development' },
      { orderLabel: 'THEN', title: 'Performance Marketing', tagline: 'Qualified site visits.', description: 'Meta & Google campaigns engineered for cost-per-site-visit, not raw clicks.', href: '/services/performance-marketing' },
    ],

    processTitle: 'A process you can follow.',
    processStages: [
      { num: '01', title: 'Discover', description: 'Audit buyer personas, micro-market competition, and CRM leakages.', deliverables: ['Buyer Audit', 'Channel Mix', 'CRM Mapping'] },
      { num: '02', title: 'Plan', description: 'Architect interactive floor-plan UX and qualification funnels.', deliverables: ['Project Wireframes', 'Lead Scoring Rules', 'Creative Brief'] },
      { num: '03', title: 'Build', description: 'Launch flagship microsites, CRM webhooks, and targeted campaigns.', deliverables: ['Flagship Site', 'CRM Integration', 'Ad Suite'] },
      { num: '04', title: 'Evolve', description: 'Optimise campaigns toward verified site visits and closed inventory.', deliverables: ['Cost-Per-Visit CRO', 'Creative Refresh', 'Attribution Reports'] },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers for this sector.',
    faqs: [
      { question: 'Can you integrate directly with Salesforce, Zoho, or Sell.Do?', answer: 'Yes. Every lead form and WhatsApp flow syncs in real time with your CRM.' },
      { question: 'How do you filter out junk or low-intent leads?', answer: 'We use multi-step intent qualifiers, OTP verification, and creative messaging tailored to your ticket size.' },
      { question: 'Can you build interactive floor plan and unit availability views?', answer: 'Yes. Buyers can filter by tower, configuration, facing, and view live availability.' },
      { question: 'How quickly can a new project launch go live?', answer: 'Project microsites and launch campaigns typically go live in 3–5 weeks.' },
      { question: 'Do you handle both brand identity and performance ads for a project?', answer: 'Yes — keeping naming, visuals, landing pages, and ad creatives under one roof ensures higher conversion.' },
      { question: 'How do we get started?', answer: 'Share your upcoming project brief and timeline, and we will map out the launch sprint.' },
    ],

    nextIndustry: {
      title: 'Manufacturing & B2B',
      subtitle: 'From inquiry to contract.',
      href: '/industries/manufacturing',
    },
  },

  'manufacturing': {
    slug: 'manufacturing',
    name: 'Manufacturing & B2B',
    heroTitleLine1: 'Manufacturing & B2B.',
    heroTitleLine2: 'From inquiry to contract.',
    heroSubcopy:
      'Enterprise digital flagships, searchable product catalogues, and technical lead pipelines for industrial leaders.',
    pipelineLabel: 'JOINED UP, LIVE',
    pipelineNodes: ['CATALOGUE', 'SPECIFICATION', 'RFQ', 'DEALER PORTAL', 'FULFILMENT'],

    challengesTitle: 'Sound familiar?',
    challengesSubtitle: 'Where this sector gets stuck, and what changes.',
    challenges: [
      { num: '01', today: 'Our products are world-class, but our website looks 10 years behind.', withSystem: 'An authoritative digital flagship that builds instant trust with global buyers.' },
      { num: '02', today: 'Engineers have to dig through static PDFs just to find a part spec.', withSystem: 'Searchable, filterable technical catalogues with instant RFQ and CAD downloads.' },
      { num: '03', today: 'Dealer orders and quotes still run over manual phone calls and emails.', withSystem: 'Self-serve B2B dealer portals with live pricing, stock, and order tracking.' },
    ],

    operationsTitle: 'Where it all connects.',
    operationsSubtitle: 'The stages of B2B commerce that technology can support.',
    operations: [
      { num: '01', title: 'Catalogue', description: 'Structured, filterable SKUs and technical specifications indexed for search.' },
      { num: '02', title: 'Specification', description: 'Downloadable datasheets, compliance certs, and tolerance tables.' },
      { num: '03', title: 'RFQ', description: 'Smart quote builders capturing volume, region, and custom requirements.' },
      { num: '04', title: 'Dealer Portal', description: 'Role-based distributor ordering, credit limits, and invoice history.' },
      { num: '05', title: 'Fulfilment', description: 'ERP integration syncing production schedules and dispatch tracking.' },
    ],

    segmentsTitle: 'Different operations, different needs.',
    segmentsSubtitle: 'One sector, four industrial models.',
    segments: [
      { num: '01', title: 'OEM & component manufacturers', description: 'Technical catalogues, spec search, and global export lead generation.' },
      { num: '02', title: 'Industrial machinery & equipment', description: 'Authority brand flagships, configurators, and enterprise RFQ pipelines.' },
      { num: '03', title: 'Distributor & dealer networks', description: 'B2B ordering portals with tiered pricing and automated ERP sync.' },
      { num: '04', title: 'Export-focused enterprises', description: 'Multi-region SEO and international buyer acquisition systems.' },
    ],

    toolkitTitle: 'The toolkit for it.',
    toolkitSubtitle: 'The service areas that usually fit, in the order we would reach for them.',
    toolkit: [
      { orderLabel: 'USUALLY FIRST (START HERE)', title: 'Website Development', tagline: 'Industrial digital flagships.', description: 'Fast, structured B2B websites with searchable catalogues and RFQ flows.', href: '/services/website-development' },
      { orderLabel: 'THEN', title: 'Digital Engineering', tagline: 'Dealer & ERP portals.', description: 'Custom B2B ordering systems integrated with SAP, Tally, or Zoho.', href: '/services/digital-engineering' },
      { orderLabel: 'THEN', title: 'SEO & Organic Growth', tagline: 'Global buyer discovery.', description: 'Technical part-number and category SEO capturing international procurement.', href: '/services/search-engine-optimization' },
    ],

    processTitle: 'A process you can follow.',
    processStages: [
      { num: '01', title: 'Discover', description: 'Audit your product hierarchy, buyer procurement flow, and ERP setup.', deliverables: ['Catalogue Taxonomy', 'Buyer Journey Map', 'ERP Spec'] },
      { num: '02', title: 'Plan', description: 'Design searchable spec tables, RFQ builders, and dealer workflows.', deliverables: ['Information Architecture', 'Portal Wireframes', 'SEO Schema'] },
      { num: '03', title: 'Build', description: 'Ship high-speed Next.js flagships, dealer portals, and CRM pipelines.', deliverables: ['Production Flagship', 'RFQ Engine', 'ERP Connector'] },
      { num: '04', title: 'Evolve', description: 'Scale organic international inquiries and automate distributor onboarding.', deliverables: ['Global SEO Scale', 'Portal Enhancements', 'Conversion Telemetry'] },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers for this sector.',
    faqs: [
      { question: 'Can you turn thousands of PDF specs into a searchable web catalogue?', answer: 'Yes. We structure your product attributes into fast, filterable web pages that also rank on Google.' },
      { question: 'Can our dealers log in to place repeat bulk orders?', answer: 'Yes. We build role-based B2B portals with custom price lists, MOQs, and invoice history.' },
      { question: 'Can you connect with SAP, Tally, or Zoho Inventory?', answer: 'Yes. We build reliable API bridges to sync stock, orders, and dispatch updates.' },
      { question: 'How do you help us win international export inquiries?', answer: 'Through technical SEO for part/category queries, LinkedIn/Google B2B demand, and credible enterprise design.' },
      { question: 'How long does a B2B flagship rebuild take?', answer: 'Most corporate flagships and catalogues ship in 6–8 weeks.' },
      { question: 'How do we get started?', answer: 'Share your current catalogue and goals, and we will map out a clear modernisation plan.' },
    ],

    nextIndustry: {
      title: 'Education & EdTech',
      subtitle: 'From interest to enrolment.',
      href: '/industries/education',
    },
  },

  'education': {
    slug: 'education',
    name: 'Education & EdTech',
    heroTitleLine1: 'Education & EdTech.',
    heroTitleLine2: 'From interest to enrolment.',
    heroSubcopy:
      'High-converting course platforms, student enrolment funnels, and learning portals built for modern institutions.',
    pipelineLabel: 'JOINED UP, LIVE',
    pipelineNodes: ['DISCOVERY', 'CURRICULUM', 'COUNSELLING', 'ENROLMENT', 'LEARNING'],

    challengesTitle: 'Sound familiar?',
    challengesSubtitle: 'Where this sector gets stuck, and what changes.',
    challenges: [
      { num: '01', today: 'Prospective students browse courses but drop off before applying.', withSystem: 'Clear curriculum pages, outcome proof, and frictionless multi-step applications.' },
      { num: '02', today: 'Acquisition costs during admission season keep climbing.', withSystem: 'Targeted intent funnels and organic search authority that lower cost per enrolment.' },
      { num: '03', today: 'LMS, fee payments, and student communications feel fragmented.', withSystem: 'Unified student portals connecting admissions, payments, and learning.' },
    ],

    operationsTitle: 'Where it all connects.',
    operationsSubtitle: 'The stages of student growth that technology can support.',
    operations: [
      { num: '01', title: 'Discovery', description: 'Search and social campaigns reaching students and parents at decision time.' },
      { num: '02', title: 'Curriculum', description: 'Interactive syllabus, faculty, and placement outcome showcases.' },
      { num: '03', title: 'Counselling', description: 'Instant callback and demo-class scheduling routed to admissions.' },
      { num: '04', title: 'Enrolment', description: 'Smooth online applications, document uploads, and fee checkout.' },
      { num: '05', title: 'Learning', description: 'Reliable student portals, progress tracking, and alumni networks.' },
    ],

    segmentsTitle: 'Different institutions, different needs.',
    segmentsSubtitle: 'One sector, four education models.',
    segments: [
      { num: '01', title: 'EdTech & cohort platforms', description: 'High-converting course landing pages and custom learning apps.' },
      { num: '02', title: 'Universities & colleges', description: 'Fast, accessible program directories and streamlined admissions.' },
      { num: '03', title: 'K-12 & international schools', description: 'Parent-friendly digital flagships, virtual tours, and inquiry routing.' },
      { num: '04', title: 'Upskilling & certification brands', description: 'Full-funnel performance marketing and automated enrolment pipelines.' },
    ],

    toolkitTitle: 'The toolkit for it.',
    toolkitSubtitle: 'The service areas that usually fit, in the order we would reach for them.',
    toolkit: [
      { orderLabel: 'USUALLY FIRST (START HERE)', title: 'Website Development', tagline: 'Enrolment-first platforms.', description: 'Fast program directories and high-converting application flows.', href: '/services/website-development' },
      { orderLabel: 'THEN', title: 'Performance Marketing', tagline: 'Lower cost per enrolment.', description: 'Full-funnel Meta & Google campaigns tuned for verified applications.', href: '/services/performance-marketing' },
      { orderLabel: 'THEN', title: 'Digital Engineering', tagline: 'Custom LMS & portals.', description: 'Scalable student dashboards, live cohorts, and payment integrations.', href: '/services/digital-engineering' },
    ],

    processTitle: 'A process you can follow.',
    processStages: [
      { num: '01', title: 'Discover', description: 'Audit student drop-offs, admission funnels, and search demand.', deliverables: ['Enrolment Audit', 'Search Intent Map', 'UX Review'] },
      { num: '02', title: 'Plan', description: 'Design clear program pages, application steps, and CRM routing.', deliverables: ['Course Architecture', 'Application UX', 'Media Plan'] },
      { num: '03', title: 'Build', description: 'Ship fast web platforms, fee gateways, and admission campaigns.', deliverables: ['Live Platform', 'CRM Integration', 'Campaign Launch'] },
      { num: '04', title: 'Evolve', description: 'Optimise application completion and scale organic program rankings.', deliverables: ['Funnel CRO', 'SEO Growth', 'Cohort Telemetry'] },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers for this sector.',
    faqs: [
      { question: 'Can you integrate with LeadSquared, NoPaperForms, or custom CRMs?', answer: 'Yes. Inquiries and partial applications sync directly with your admissions CRM.' },
      { question: 'Can students pay fees and upload documents online?', answer: 'Yes. We build secure multi-step application forms with Razorpay/Stripe and document verification.' },
      { question: 'How do you lower our cost per admission?', answer: 'By pairing intent-focused landing pages with high-converting creative tests and technical SEO.' },
      { question: 'Can you build custom LMS or student dashboard features?', answer: 'Yes. We engineer custom Next.js portals for video cohorts, assignments, and certificates.' },
      { question: 'Will our program pages rank on Google?', answer: 'Yes — we implement Course schema markup, clean URL structures, and fast Core Web Vitals.' },
      { question: 'How do we get started?', answer: 'Book a quick call to share your upcoming admission cycle and goals.' },
    ],

    nextIndustry: {
      title: 'Startups & SaaS',
      subtitle: 'From idea to scale.',
      href: '/industries/saas-technology',
    },
  },
};
