export interface ServiceMetric {
  value: string;
  label: string;
}

export interface ServiceCapability {
  number: string;
  title: string;
  description: string;
  link?: string;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceProject {
  title: string;
  category: string;
  image: string;
  link?: string;
}

export interface ServiceDifferentiator {
  icon: 'lightning' | 'target' | 'diamond';
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetailData {
  slug: string;
  title: string;
  breadcrumb: string;
  subcopy: string;
  tags: string[];

  // Section 02 - Value / Overview
  valueHeadingWhite: string;
  valueHeadingOrange: string;
  valueParagraph: string;
  metrics: ServiceMetric[];

  // Section 03 - What We Do
  capabilitiesTitle: string;
  capabilities: ServiceCapability[];

  // Section 04 - Our Approach
  approachTitle: string;
  approachSteps: ServiceProcessStep[];

  // Section 05 - Selected Work
  workTitle: string;
  projects: ServiceProject[];

  // Section 06 - Why ONYT
  whyTitle: string;
  differentiators: ServiceDifferentiator[];

  // Section 07 - FAQ
  faqTitle: string;
  faqs: ServiceFAQ[];

  // Section 08 - Final CTA
  ctaTitleWhite: string;
  ctaTitleOrange: string;
  ctaSubcopy: string;
  ctaButtonText: string;
}

export const SERVICES_DETAIL_DATA: Record<string, ServiceDetailData> = {
  'performance-marketing': {
    slug: 'performance-marketing',
    title: 'PERFORMANCE MARKETING',
    breadcrumb: 'SERVICES / PERFORMANCE MARKETING',
    subcopy: 'Turn attention into measurable growth through data, creativity and continuous optimization.',
    tags: ['STRATEGY', 'CAMPAIGNS', 'OPTIMIZATION', 'GROWTH'],

    // Section 02 - Value
    valueHeadingWhite: 'GROWTH THAT',
    valueHeadingOrange: 'COMPOUNDS.',
    valueParagraph: 'We combine data, creativity and channel expertise to drive the right attention, the right actions and real business results.',
    metrics: [
      { value: '3.4×', label: 'HIGHER ROAS' },
      { value: '62%', label: 'LOWER CAC' },
      { value: '2.8×', label: 'REVENUE GROWTH' },
      { value: '150+', label: 'CAMPAIGNS RUN' },
    ],

    // Section 03 - What We Do
    capabilitiesTitle: 'WHAT WE DO.',
    capabilities: [
      {
        number: '01',
        title: 'Strategy & Planning',
        description: 'Data-led strategy to identify opportunities and scale with clarity.',
        link: '/contact',
      },
      {
        number: '02',
        title: 'Paid Media',
        description: 'Precision targeting across Meta, Google, TikTok, and LinkedIn to acquire high-LTV customers.',
        link: '/contact',
      },
      {
        number: '03',
        title: 'Creative Production',
        description: 'High-converting video, motion, and static creative engineered for immediate hook and retention.',
        link: '/contact',
      },
      {
        number: '04',
        title: 'Measurement & Optimization',
        description: 'Predictive attribution modeling, continuous A/B testing, and full-funnel conversion rate optimization.',
        link: '/contact',
      },
    ],

    // Section 04 - Our Approach
    approachTitle: 'OUR APPROACH.',
    approachSteps: [
      {
        number: '01',
        title: 'DISCOVER',
        description: 'Understand your goals, audience and market.',
      },
      {
        number: '02',
        title: 'BUILD',
        description: 'Craft strategy, creatives and campaigns.',
      },
      {
        number: '03',
        title: 'OPTIMIZE',
        description: 'Test, analyze and improve continuously.',
      },
      {
        number: '04',
        title: 'SCALE',
        description: 'Drive sustained and measurable growth.',
      },
    ],

    // Section 05 - Selected Work
    workTitle: 'SELECTED WORK.',
    projects: [
      {
        title: 'TechNova',
        category: 'Performance Marketing',
        image: '/svc-performance.jpg',
        link: '/contact',
      },
      {
        title: 'Livora',
        category: 'Growth Campaign',
        image: '/cs-photo.jpg',
        link: '/contact',
      },
      {
        title: 'Veyra',
        category: 'Acquisition & Scale',
        image: '/cta-digital-flow.jpg',
        link: '/contact',
      },
    ],

    // Section 06 - Why ONYT
    whyTitle: 'WHY ONYT.',
    differentiators: [
      {
        icon: 'lightning',
        title: 'MULTIDISCIPLINARY EDGE',
        description: 'Strategy, creative and performance under one roof.',
      },
      {
        icon: 'target',
        title: 'OUTCOME OBSESSED',
        description: 'We focus on real business impact, not vanity metrics.',
      },
      {
        icon: 'diamond',
        title: 'BUILT FOR SCALE',
        description: 'From first campaign to long-term growth, we stay with you.',
      },
    ],

    // Section 07 - FAQs
    faqTitle: 'FAQs.',
    faqs: [
      {
        question: 'How do you measure performance?',
        answer: 'We measure success through bottom-line business metrics: blended CAC, MER (Marketing Efficiency Ratio), ROAS, and customer lifetime value — rather than superficial impressions or clicks.',
      },
      {
        question: 'Which platforms do you work on?',
        answer: 'We manage full-funnel media across Meta (Instagram & Facebook), Google Ads (Search, YouTube & Performance Max), TikTok, LinkedIn, and programmatic native display networks.',
      },
      {
        question: 'Can you work with our in-house team?',
        answer: 'Yes. We collaborate seamlessly with internal marketing teams, founders, and creative directors via shared Slack channels and weekly synchronous sprint syncs.',
      },
    ],

    // Section 08 - Final CTA
    ctaTitleWhite: 'LET’S DRIVE',
    ctaTitleOrange: 'REAL GROWTH.',
    ctaSubcopy: 'Tell us your goals and let’s build a performance roadmap for your brand.',
    ctaButtonText: 'START A PROJECT',
  },

  'brand-identity': {
    slug: 'brand-identity',
    title: 'BRAND IDENTITY',
    breadcrumb: 'SERVICES / BRAND IDENTITY',
    subcopy: 'Distinctive visual identities, editorial typography, and kinetic design systems that separate category leaders from the noise.',
    tags: ['POSITIONING', 'TYPOGRAPHY', 'DESIGN SYSTEMS', 'ART DIRECTION'],

    valueHeadingWhite: 'IDENTITY THAT',
    valueHeadingOrange: 'ENDURES.',
    valueParagraph: 'We build cohesive brand systems that command premium pricing, communicate authority, and resonate across every digital touchpoint.',
    metrics: [
      { value: '100%', label: 'BESPOKE CRAFT' },
      { value: '4.2×', label: 'BRAND RECALL' },
      { value: '12+', label: 'GLOBAL AWARDS' },
      { value: '98%', label: 'CLIENT RETENTION' },
    ],

    capabilitiesTitle: 'WHAT WE DO.',
    capabilities: [
      {
        number: '01',
        title: 'Brand Positioning & Strategy',
        description: 'Clarifying your market whitespace, brand narrative, and distinct value proposition.',
        link: '/contact',
      },
      {
        number: '02',
        title: 'Visual Identity & Logos',
        description: 'Iconic marks, refined typographic lockups, and intentional color psychology.',
        link: '/contact',
      },
      {
        number: '03',
        title: 'Editorial Design Systems',
        description: 'Comprehensive guidelines, digital token libraries, and multi-platform asset kits.',
        link: '/contact',
      },
      {
        number: '04',
        title: 'Motion & Sonic Branding',
        description: 'Kinetic UI principles, video title sequences, and expressive sound signatures.',
        link: '/contact',
      },
    ],

    approachTitle: 'OUR APPROACH.',
    approachSteps: [
      {
        number: '01',
        title: 'DISCOVER',
        description: 'Uncover your core ethos, competitor landscapes, and audience psychology.',
      },
      {
        number: '02',
        title: 'DEFINE',
        description: 'Establish typographic hierarchy, color systems, and visual rules.',
      },
      {
        number: '03',
        title: 'DESIGN',
        description: 'Craft high-fidelity brand assets, guidelines, and responsive components.',
      },
      {
        number: '04',
        title: 'DEPLOY',
        description: 'Roll out across digital flagships, packaging, and marketing touchpoints.',
      },
    ],

    workTitle: 'SELECTED WORK.',
    projects: [
      {
        title: 'Aura Studio',
        category: 'Brand Identity',
        image: '/brand.jpg',
        link: '/contact',
      },
      {
        title: 'Kinetix Labs',
        category: 'Visual System',
        image: '/hero-digital-ecosystem.jpg',
        link: '/contact',
      },
      {
        title: 'Monolith Global',
        category: 'Editorial Flagship',
        image: '/story.jpg',
        link: '/contact',
      },
    ],

    whyTitle: 'WHY ONYT.',
    differentiators: [
      {
        icon: 'lightning',
        title: 'EDITORIAL TASTE',
        description: 'Craft that elevates commercial value without falling into clichés.',
      },
      {
        icon: 'target',
        title: 'DIGITAL-FIRST EXECUTION',
        description: 'Built to shine on 4K screens, mobile viewports, and kinetic interfaces.',
      },
      {
        icon: 'diamond',
        title: 'BUILT TO LAST',
        description: 'Enduring visual systems that stay relevant for decades, not seasons.',
      },
    ],

    faqTitle: 'FAQs.',
    faqs: [
      {
        question: 'What deliverables are included in a brand identity sprint?',
        answer: 'You receive primary and secondary logo marks, comprehensive typography systems, color tokens, brand guidelines document, digital asset packages, and production-ready component files.',
      },
      {
        question: 'How long does a brand identity project take?',
        answer: 'Our standard brand identity sprints run 4 to 8 weeks depending on scope, research depth, and collateral requirements.',
      },
      {
        question: 'Do you help with trademark and font licensing?',
        answer: 'Yes. We guide you through commercial font licensing rights and ensure all marks are unique and legally protected.',
      },
    ],

    ctaTitleWhite: 'LET’S SHAPE',
    ctaTitleOrange: 'YOUR IDENTITY.',
    ctaSubcopy: 'Define a distinctive visual presence that commands respect and drives market leadership.',
    ctaButtonText: 'START A PROJECT',
  },

  'digital-engineering': {
    slug: 'digital-engineering',
    title: 'DIGITAL ENGINEERING',
    breadcrumb: 'SERVICES / DIGITAL ENGINEERING',
    subcopy: 'Engineering sub-second web platforms, headless architectures, and interactive digital flagships built for scale.',
    tags: ['NEXT.JS 15', 'REACT 19', 'TYPESCRIPT', 'PERFORMANCE'],

    valueHeadingWhite: 'ENGINEERING THAT',
    valueHeadingOrange: 'PERFORMS.',
    valueParagraph: 'We craft lightning-fast digital flagships with sub-second page loads, uncompromising security, and bespoke interactive physics.',
    metrics: [
      { value: '180ms', label: 'GLOBAL TTFB' },
      { value: '99.9%', label: 'UPTIME SLA' },
      { value: '100/100', label: 'LIGHTHOUSE CORE' },
      { value: '0.0s', label: 'LAYOUT SHIFT' },
    ],

    capabilitiesTitle: 'WHAT WE DO.',
    capabilities: [
      {
        number: '01',
        title: 'Headless Next.js Architecture',
        description: 'Next.js 15 App Router platforms with React Server Components and edge caching.',
        link: '/contact',
      },
      {
        number: '02',
        title: 'Kinetic UI & WebGL',
        description: 'Fluid 60fps micro-interactions, GSAP ScrollTrigger timelines, and shader effects.',
        link: '/contact',
      },
      {
        number: '03',
        title: 'API & CMS Integration',
        description: 'Sanity, Strapi, Shopify Storefront API, and custom Firebase serverless backends.',
        link: '/contact',
      },
      {
        number: '04',
        title: 'Technical SEO & Edge Speed',
        description: 'Strict schema markup, dynamic Open Graph generators, and global CDN delivery.',
        link: '/contact',
      },
    ],

    approachTitle: 'OUR APPROACH.',
    approachSteps: [
      {
        number: '01',
        title: 'ARCHITECT',
        description: 'Audit tech requirements, define schemas, and establish component contracts.',
      },
      {
        number: '02',
        title: 'ENGINEER',
        description: 'Build modular React systems with strict TypeScript and clean Tailwind tokens.',
      },
      {
        number: '03',
        title: 'OPTIMIZE',
        description: 'Fine-tune Core Web Vitals, tree-shake bundles, and benchmark edge latency.',
      },
      {
        number: '04',
        title: 'DEPLOY',
        description: 'Automate zero-downtime CI/CD pipelines to Vercel and AWS infrastructure.',
      },
    ],

    workTitle: 'SELECTED WORK.',
    projects: [
      {
        title: 'Apex Cloud Engine',
        category: 'Next.js 15 Platform',
        image: '/svc-dev.jpg',
        link: '/contact',
      },
      {
        title: 'Quantum Commerce',
        category: 'Headless Storefront',
        image: '/hero-workspace.jpg',
        link: '/contact',
      },
      {
        title: 'Neural Matrix',
        category: 'WebGL Ecosystem',
        image: '/hero-device.jpg',
        link: '/contact',
      },
    ],

    whyTitle: 'WHY ONYT.',
    differentiators: [
      {
        icon: 'lightning',
        title: 'CLEAN ARCHITECTURE',
        description: 'No template bloat or sluggish plugins. Pure, bespoke engineering.',
      },
      {
        icon: 'target',
        title: 'ACCELERATED SPEED',
        description: 'Engineered for 99+ Google Lighthouse scores across mobile and desktop.',
      },
      {
        icon: 'diamond',
        title: 'FUTURE READY',
        description: 'Scalable infrastructure prepared for millions of concurrent users.',
      },
    ],

    faqTitle: 'FAQs.',
    faqs: [
      {
        question: 'What tech stack do you recommend for enterprise web flagships?',
        answer: 'We build primarily with Next.js 15, TypeScript, Tailwind CSS, GSAP for kinetic physics, and headless CMS platforms like Sanity or Supabase.',
      },
      {
        question: 'How do you guarantee sub-second page performance?',
        answer: 'We leverage Server Components, automated image optimization, critical CSS inlining, edge routing, and bundle auditing to keep JS payloads minimal.',
      },
      {
        question: 'Do you offer ongoing technical maintenance and SLA support?',
        answer: 'Yes. We offer quarterly engineering retainer partnerships that include continuous dependency upgrades, security monitoring, and new feature velocity.',
      },
    ],

    ctaTitleWhite: 'LET’S BUILD',
    ctaTitleOrange: 'THE FUTURE.',
    ctaSubcopy: 'Turn your digital presence into an unfair competitive advantage with custom engineering.',
    ctaButtonText: 'START A PROJECT',
  },

  'website-development': {
    slug: 'website-development',
    title: 'WEBSITE DEVELOPMENT',
    breadcrumb: 'SERVICES / WEBSITE DEVELOPMENT',
    subcopy: 'More than just design and code — we build fast, responsive, user-focused websites that attract, engage and convert.',
    tags: ['NEXT.JS', 'UI/UX CRAFT', 'CONVERSION', 'RESPONSIVE'],

    valueHeadingWhite: 'WEBSITES THAT',
    valueHeadingOrange: 'CONVERT.',
    valueParagraph: 'Your website shapes perception, builds trust and creates opportunities. We design and develop websites around your business goals.',
    metrics: [
      { value: '3.8×', label: 'QUALIFIED LEADS' },
      { value: '100%', label: 'CUSTOM CODE' },
      { value: '2.4×', label: 'LONGER SESSION' },
      { value: '99/100', label: 'LIGHTHOUSE SPEED' },
    ],

    capabilitiesTitle: 'WHAT WE DO.',
    capabilities: [
      {
        number: '01',
        title: 'Corporate Flagships',
        description: 'Authoritative web experiences engineered for category leaders and enterprise trust.',
        link: '/contact',
      },
      {
        number: '02',
        title: 'B2B Lead Generation',
        description: 'Frictionless conversion pathways and interactive product tours that close deals.',
        link: '/contact',
      },
      {
        number: '03',
        title: 'Modern E-Commerce',
        description: 'Headless storefronts built for fast checkout, custom product builders, and high AOV.',
        link: '/contact',
      },
      {
        number: '04',
        title: 'Custom Web Apps',
        description: 'Full-stack client portals, internal dashboards, and interactive calculators.',
        link: '/contact',
      },
    ],

    approachTitle: 'OUR APPROACH.',
    approachSteps: [
      {
        number: '01',
        title: 'DISCOVER',
        description: 'Deep dive into your customer journeys and conversion goals.',
      },
      {
        number: '02',
        title: 'STRUCTURE',
        description: 'Engineer clear information architecture and interactive wireframes.',
      },
      {
        number: '03',
        title: 'DESIGN & BUILD',
        description: 'Develop responsive, pixel-perfect Next.js components with fluid animations.',
      },
      {
        number: '04',
        title: 'LAUNCH & SCALE',
        description: 'Thorough QA testing, technical SEO check, and seamless cloud deployment.',
      },
    ],

    workTitle: 'SELECTED WORK.',
    projects: [
      {
        title: 'Omni Digital',
        category: 'Corporate Flagship',
        image: '/svc-web.jpg',
        link: '/contact',
      },
      {
        title: 'Verve Goods',
        category: 'E-Commerce Platform',
        image: '/cs-photo.jpg',
        link: '/contact',
      },
      {
        title: 'Strata Cloud',
        category: 'B2B Portal',
        image: '/svc-content.jpg',
        link: '/contact',
      },
    ],

    whyTitle: 'WHY ONYT.',
    differentiators: [
      {
        icon: 'lightning',
        title: 'CONVERSION FOCUS',
        description: 'Every layout decision is engineered to turn visitors into qualified inquiries.',
      },
      {
        icon: 'target',
        title: 'ZERO NO-CODE TEMPLATES',
        description: 'Bespoke hand-crafted code with complete freedom from rigid builder limits.',
      },
      {
        icon: 'diamond',
        title: 'FULL OWNERSHIP',
        description: '100% clean repository ownership with no recurring agency lock-in fees.',
      },
    ],

    faqTitle: 'FAQs.',
    faqs: [
      {
        question: 'What types of websites does ONYT develop?',
        answer: 'We develop custom corporate websites, B2B lead generation portals, e-commerce storefronts, and bespoke web platforms built on modern frameworks like Next.js.',
      },
      {
        question: 'Can you redesign our existing website?',
        answer: 'Yes. We frequently audit and rebuild existing legacy websites to modernize brand perception, improve Core Web Vitals, and significantly boost conversion rates.',
      },
      {
        question: 'Will our website be mobile-responsive and SEO-ready?',
        answer: 'Every website we build is engineered with a mobile-first philosophy, structured semantic markup, fast loading speeds, and search-friendly architecture.',
      },
    ],

    ctaTitleWhite: 'LET’S BUILD',
    ctaTitleOrange: 'YOUR FLAGSHIP.',
    ctaSubcopy: 'Tell us about your business goals and let’s engineer a website that accelerates growth.',
    ctaButtonText: 'START A PROJECT',
  },
};

// Aliases for related slugs
SERVICES_DETAIL_DATA['custom-technology-development'] = {
  ...SERVICES_DETAIL_DATA['digital-engineering'],
  slug: 'custom-technology-development',
  title: 'CUSTOM TECHNOLOGY',
  breadcrumb: 'SERVICES / CUSTOM TECHNOLOGY',
};

SERVICES_DETAIL_DATA['search-engine-optimization'] = {
  ...SERVICES_DETAIL_DATA['performance-marketing'],
  slug: 'search-engine-optimization',
  title: 'SEO & ORGANIC GROWTH',
  breadcrumb: 'SERVICES / SEO & ORGANIC GROWTH',
  subcopy: 'Dominate organic search results and generative AI search with semantic content architecture and technical authority.',
  tags: ['TECHNICAL SEO', 'CONTENT CLUSTERS', 'AI SEARCH', 'AUTHORITY'],
  valueHeadingWhite: 'SEARCH THAT',
  valueHeadingOrange: 'DOMINATES.',
  valueParagraph: 'We build durable organic acquisition engines that rank for high-intent queries and convert search traffic into recurring revenue.',
  metrics: [
    { value: '+318%', label: 'ORGANIC TRAFFIC' },
    { value: '#1', label: 'KEYWORD POSITIONS' },
    { value: '4.8×', label: 'ORGANIC REVENUE' },
    { value: '100%', label: 'WHITE-HAT SEO' },
  ],
  ctaTitleWhite: 'LET’S DOMINATE',
  ctaTitleOrange: 'ORGANIC SEARCH.',
  ctaSubcopy: 'Capture high-intent market demand and turn search into your most profitable acquisition channel.',
};

SERVICES_DETAIL_DATA['content-strategy-creation'] = {
  ...SERVICES_DETAIL_DATA['brand-identity'],
  slug: 'content-strategy-creation',
  title: 'CONTENT STRATEGY',
  breadcrumb: 'SERVICES / CONTENT STRATEGY',
  subcopy: 'Strategic storytelling, editorial long-form, and high-velocity creative content that commands audience attention.',
  tags: ['STORYTELLING', 'VIDEO PRODUCTION', 'EDITORIAL', 'REPURPOSING'],
  valueHeadingWhite: 'CONTENT THAT',
  valueHeadingOrange: 'CAPTIVATES.',
  valueParagraph: 'We produce authoritative editorial narratives and multi-format creative assets that build deep brand affinity and trust.',
  metrics: [
    { value: '12M+', label: 'TOTAL VIEWS' },
    { value: '3.2×', label: 'ENGAGEMENT LIFT' },
    { value: '85%', label: 'RETENTION RATE' },
    { value: '500+', label: 'ASSETS PRODUCED' },
  ],
  ctaTitleWhite: 'LET’S CREATE',
  ctaTitleOrange: 'GREAT STORIES.',
  ctaSubcopy: 'Build an editorial content engine that transforms your brand into a media powerhouse.',
};

export function getServiceDetailData(slug?: string): ServiceDetailData {
  if (slug && SERVICES_DETAIL_DATA[slug]) {
    return SERVICES_DETAIL_DATA[slug];
  }
  // Default to performance-marketing matching the approved reference image
  return SERVICES_DETAIL_DATA['performance-marketing'];
}

