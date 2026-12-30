export interface ServiceProblemItem {
  num: string;
  problem: string;
  answer: string;
}

export interface ServiceBuildOption {
  num: string;
  title: string;
  tagline: string;
  noteLabel: string;
  noteText: string;
  included: string[];
}

export interface ServiceApproachIdea {
  num: string;
  title: string;
  description: string;
}

export interface ServiceCompareRow {
  num: string;
  criterion: string;
  col1: string;
  col2: string;
  col3: string;
}

export interface ServiceDeliverable {
  num: string;
  title: string;
  description: string;
}

export interface ServicePricingTier {
  num: string;
  name: string;
  recommended?: boolean;
  subtitle: string;
  description: string;
}

export interface ServiceProcessStage {
  num: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ServiceStandard {
  num: string;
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
  heroTitleLine1: string;
  heroTitleLine2: string;
  subcopy: string;
  tags: string[];

  // 01 Overview: Where it starts (Problems -> Answers)
  overviewTitle: string;
  overviewSubtitle: string;
  overviewIntro: string;
  problems: ServiceProblemItem[];

  // 02 What We Build (3 Detailed Options)
  buildTitle: string;
  buildSubtitle: string;
  builds: ServiceBuildOption[];

  // 03 Approach (3 Guiding Ideas)
  approachTitle: string;
  approachSubtitle: string;
  approachIdeas: ServiceApproachIdea[];

  // 04 Compare (Which fits you?)
  compareTitle: string;
  compareSubtitle: string;
  compareHeaders: [string, string, string];
  compareRows: ServiceCompareRow[];

  // 05 Deliverables (What you get)
  deliverablesTitle: string;
  deliverablesSubtitle: string;
  deliverables: ServiceDeliverable[];

  // 06 Pricing (Pricing that fits)
  pricingTitle: string;
  pricingSubtitle: string;
  pricingTiers: ServicePricingTier[];

  // 07 Process (Discover, Plan, Build, Evolve)
  processTitle: string;
  processStages: ServiceProcessStage[];

  // 08 Standards (Built in, not bolted on)
  standardsTitle: string;
  standardsSubtitle: string;
  standards: ServiceStandard[];

  // 09 FAQs
  faqTitle: string;
  faqSubtitle: string;
  faqs: ServiceFAQ[];

  // 10 Next Service
  nextService: {
    title: string;
    subtitle: string;
    href: string;
  };
}

const DEFAULT_PRICING: ServicePricingTier[] = [
  {
    num: '01',
    name: 'Focused',
    subtitle: 'A clear, well-defined first release',
    description: 'Ideal when you have a specific scope, tight timeline, and want a high-impact launch without bloat.',
  },
  {
    num: '02',
    name: 'Growth',
    recommended: true,
    subtitle: 'A complete product with room to grow',
    description: 'Our most common partnership — full strategy, design, build, analytics, and conversion foundations.',
  },
  {
    num: '03',
    name: 'Advanced',
    subtitle: 'Larger or more complex builds',
    description: 'Built for multi-region systems, custom integrations, marketplaces, or ongoing dedicated teams.',
  },
];

const DEFAULT_PROCESS: ServiceProcessStage[] = [
  {
    num: '01',
    title: 'Discover',
    description: 'We dig into your business goals, customer behaviour, and current bottlenecks before proposing a solution.',
    deliverables: ['Audit & Forensics', 'Goal Alignment', 'Scope Recommendation'],
  },
  {
    num: '02',
    title: 'Plan',
    description: 'We map the architecture, user journeys, messaging, and sprint milestones so there are zero surprises.',
    deliverables: ['System Architecture', 'UX Wireframes', 'Sprint Roadmap'],
  },
  {
    num: '03',
    title: 'Build',
    description: 'Weekly working releases you can test in real time, engineered for speed, clarity, and reliability.',
    deliverables: ['Production Build', 'Integrations & Tracking', 'QA Testing'],
  },
  {
    num: '04',
    title: 'Evolve',
    description: 'Post-launch measurement, conversion experiments, and steady improvements driven by real user data.',
    deliverables: ['Live Telemetry', 'CRO Iterations', 'Ongoing Support'],
  },
];

export const SERVICES_DETAIL_DATA: Record<string, ServiceDetailData> = {
  'website-development': {
    slug: 'website-development',
    title: 'Website & Web App Development',
    breadcrumb: 'SERVICES / WEBSITE DEVELOPMENT',
    heroTitleLine1: 'Websites and web apps.',
    heroTitleLine2: 'Made to work for you.',
    subcopy:
      'From fast corporate flagships and e-commerce stores to custom web applications, we engineer digital experiences around your customers and your real business rules.',
    tags: ['NEXT.JS', 'SHOPIFY', 'UI/UX CRAFT', 'CONVERSION'],

    overviewTitle: 'Where it starts.',
    overviewSubtitle: 'The problems we meet, and how we answer them.',
    overviewIntro:
      'A website should make buying or enquiring effortless and running the business simpler. It should keep working as your catalogue, traffic, and ambitions grow.',
    problems: [
      {
        num: '01',
        problem: 'We want to sell or launch online but don’t know which platform to choose.',
        answer: 'We compare the realistic options against your products, budget and plans, and recommend one, even when it isn’t the most complex.',
      },
      {
        num: '02',
        problem: 'Our site looks fine, but visitors leave without buying or enquiring.',
        answer: 'We streamline navigation, landing pages and conversion flows, and set up tracking to show where users drop off.',
      },
      {
        num: '03',
        problem: 'Our current platform can’t handle our pricing, catalogue or ordering rules.',
        answer: 'We extend it, or build a custom web platform around your real rules: bulk pricing, variants, quotes and workflows.',
      },
      {
        num: '04',
        problem: 'Leads, orders, stock and payments live in different places.',
        answer: 'We connect your site to your CRM, inventory, accounting, payment and shipping tools, so data is entered once.',
      },
      {
        num: '05',
        problem: 'Our website feels slow on mobile and fails Core Web Vitals.',
        answer: 'We engineer sub-second Next.js builds with clean markup, image optimisation, and zero template bloat.',
      },
    ],

    buildTitle: 'What we build.',
    buildSubtitle: 'Three ways to build on the web, matched to where your business is today.',
    builds: [
      {
        num: '01',
        title: 'Website Design & Development',
        tagline: 'A flagship site that’s quick to launch, easy to manage and built to convert.',
        noteLabel: 'GOOD FOR',
        noteText: 'B2B companies, startups, and consumer brands needing credibility and qualified leads.',
        included: [
          'Information architecture & conversion copywriting',
          'Bespoke UI/UX design system & responsive layouts',
          'Sub-second Next.js & TypeScript frontend build',
          'Headless CMS setup so your team can edit content',
          'CRM, analytics, and lead-routing integrations',
          'Technical SEO schema, speed & team handover',
        ],
      },
      {
        num: '02',
        title: 'E-Commerce & Shopify Plus',
        tagline: 'Online stores built to sell, without checkout friction.',
        noteLabel: 'AN HONEST NOTE',
        noteText: 'We recommend Shopify when speed to market wins, and custom headless when your rules demand it.',
        included: [
          'Custom high-converting theme & PDP architecture',
          'Product, variant, and collection structure',
          'Indian & global payments, UPI, shipping & GST setup',
          'Cart drawer upsells & mobile-first checkout',
          'Inventory, ERP & WhatsApp/email retention sync',
          'Core Web Vitals optimisation & launch training',
        ],
      },
      {
        num: '03',
        title: 'Custom Web Applications',
        tagline: 'When off-the-shelf software bends you into its shape, we build around your workflow instead.',
        noteLabel: 'CHOOSE THIS WHEN',
        noteText: 'You need customer portals, multi-vendor marketplaces, dashboards, or bespoke SaaS products.',
        included: [
          'Role-based authentication & secure dashboards',
          'Custom databases, APIs & third-party integrations',
          'Multi-vendor listings, commissions & payouts',
          'Automated workflows, reports & notifications',
          'Automated testing & CI/CD deployment pipelines',
          '100% clean repository & IP ownership',
        ],
      },
    ],

    approachTitle: 'How we approach it.',
    approachSubtitle: 'Three ideas guide the work.',
    approachIdeas: [
      {
        num: '01',
        title: 'The right platform first',
        description: 'We choose by fit, not fashion. The simplest option that meets your needs usually wins.',
      },
      {
        num: '02',
        title: 'Built around how people use it',
        description: 'Fewer taps, clear hierarchy, and an experience that works smoothly on a phone.',
      },
      {
        num: '03',
        title: 'Launch lean, grow with data',
        description: 'We ship a strong first version, watch how real visitors behave, then improve what matters.',
      },
    ],

    compareTitle: 'Which fits you?',
    compareSubtitle: 'A general guide to the three options.',
    compareHeaders: ['Website Flagship', 'E-Commerce / Shopify', 'Custom Web App'],
    compareRows: [
      {
        num: '01',
        criterion: 'Best when you…',
        col1: 'Need authority, clarity & inbound leads',
        col2: 'Sell products online & need fast scale',
        col3: 'Have unique workflows, portals or SaaS logic',
      },
      {
        num: '02',
        criterion: 'Time to launch',
        col1: '3–5 weeks',
        col2: '4–6 weeks',
        col3: '6–12 weeks',
      },
      {
        num: '03',
        criterion: 'Flexibility',
        col1: 'Full design & CMS freedom',
        col2: 'High within storefront & app ecosystem',
        col3: 'Unlimited — built to your exact rules',
      },
      {
        num: '04',
        criterion: 'Ongoing costs',
        col1: 'Low hosting + optional CMS',
        col2: 'Platform plan + payment fees',
        col3: 'Cloud infrastructure + maintenance',
      },
      {
        num: '05',
        criterion: 'Typical example',
        col1: 'B2B flagship, studio or SaaS marketing site',
        col2: 'D2C brand store or omnichannel retail',
        col3: 'Dealer portal, marketplace or SaaS app',
      },
    ],

    deliverablesTitle: 'What you get.',
    deliverablesSubtitle: 'Clear outcomes, not vague promises.',
    deliverables: [
      { num: '01', title: 'A site designed to convert', description: 'Clear messaging, scannable layouts, and frictionless inquiry or checkout paths.' },
      { num: '02', title: 'Smooth operations behind the scenes', description: 'Forms, orders, and leads routed cleanly into your CRM, email, and Slack.' },
      { num: '03', title: 'Payments & tracking set up properly', description: 'Server-side analytics, event tracking, and reliable payment gateways.' },
      { num: '04', title: 'Quality checked before launch', description: 'Cross-device QA, accessibility checks, and 95+ Lighthouse performance.' },
      { num: '05', title: 'A clear handover', description: 'Clean Git repository, CMS training, and full ownership with zero lock-in.' },
    ],

    pricingTitle: 'Pricing that fits.',
    pricingSubtitle: 'Pick the way of working that fits where you are.',
    pricingTiers: DEFAULT_PRICING,
    processTitle: 'A process you can follow.',
    processStages: DEFAULT_PROCESS,

    standardsTitle: 'Built in, not bolted on.',
    standardsSubtitle: 'Six standards every build includes.',
    standards: [
      { num: '01', title: 'Fast pages', description: 'Sub-second loads, optimised images, and zero layout shift.' },
      { num: '02', title: 'Search-ready', description: 'Clean semantic HTML, Open Graph, and structured schema.' },
      { num: '03', title: 'Mobile-first', description: 'Designed and tested for thumbs first, then scaled up to 4K.' },
      { num: '04', title: 'Secure', description: 'HTTPS, sanitised inputs, and hardened API endpoints.' },
      { num: '05', title: 'Accessible', description: 'Keyboard navigation, contrast compliance, and screen-reader labels.' },
      { num: '06', title: 'Measurable', description: 'Clean event telemetry so you know what drives revenue.' },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers about this service.',
    faqs: [
      { question: 'Shopify or custom-coded: which is right for me?', answer: 'If you are selling standard physical products, Shopify gets you live faster. If you have complex B2B pricing, custom configurators, or SaaS logic, custom-coded Next.js is the better fit.' },
      { question: 'How long does a website or store take?', answer: 'Focused marketing sites and Shopify builds take 3–6 weeks. Custom web applications typically ship in 6–12 weeks with weekly milestones.' },
      { question: 'Can you redesign my existing site without losing search rankings?', answer: 'Yes. We audit all existing URLs, preserve metadata, and set up clean 301 redirects so your SEO equity transfers seamlessly.' },
      { question: 'Will it work with Indian payment methods and GST?', answer: 'Yes — Razorpay, Cashfree, UPI, international Stripe, and GST-compliant invoicing are built in.' },
      { question: 'Can the site connect to our CRM, accounting or inventory software?', answer: 'Yes. We regularly integrate with HubSpot, Zoho, Salesforce, Tally, and custom APIs.' },
      { question: 'Who owns the code and website?', answer: 'You do — 100% of the repository, design system, and domain belong unconditionally to you.' },
    ],

    nextService: {
      title: 'Performance Marketing & CRO',
      subtitle: 'Turn more visitors into customers.',
      href: '/services/performance-marketing',
    },
  },

  'performance-marketing': {
    slug: 'performance-marketing',
    title: 'Performance Marketing & CRO',
    breadcrumb: 'SERVICES / PERFORMANCE MARKETING',
    heroTitleLine1: 'Performance marketing.',
    heroTitleLine2: 'Built to compound.',
    subcopy:
      'Turn attention into measurable revenue through data-led paid media, creative testing loops, and conversion rate optimisation.',
    tags: ['META & GOOGLE ADS', 'CRO', 'CREATIVE TESTING', 'ATTRIBUTION'],

    overviewTitle: 'Where it starts.',
    overviewSubtitle: 'The problems we meet, and how we answer them.',
    overviewIntro:
      'Paid acquisition shouldn’t feel like burning cash on guesswork. Every campaign, creative hook, and landing page should work together as one measurable system.',
    problems: [
      {
        num: '01',
        problem: 'Our ad spend is increasing, but ROAS keeps dropping.',
        answer: 'We rebuild your creative testing cadence and fix post-click landing page drop-offs so each rupee works harder.',
      },
      {
        num: '02',
        problem: 'We get plenty of clicks and traffic, but very few conversions.',
        answer: 'We audit heatmaps, funnel friction, and messaging clarity to turn existing traffic into paying customers.',
      },
      {
        num: '03',
        problem: 'Our agency reports impressions and CTR, not real profit.',
        answer: 'We track blended MER, CAC, contribution margin, and customer LTV in live dashboards.',
      },
      {
        num: '04',
        problem: 'Creative fatigue kills our winning ads after two weeks.',
        answer: 'We run structured weekly creative sprints — testing new hooks, UGC, and static angles continuously.',
      },
      {
        num: '05',
        problem: 'Our ads and website feel like two completely different brands.',
        answer: 'We align ad creative, landing page copy, and checkout experience under one team.',
      },
    ],

    buildTitle: 'What we build.',
    buildSubtitle: 'Three growth engines, matched to where your brand is today.',
    builds: [
      {
        num: '01',
        title: 'Paid Media Acquisition',
        tagline: 'Full-funnel campaigns engineered for profitable scale.',
        noteLabel: 'GOOD FOR',
        noteText: 'D2C brands and B2B companies ready to scale qualified demand predictably.',
        included: [
          'Meta (Instagram & Facebook) full-funnel scaling',
          'Google Search, Shopping & Performance Max',
          'LinkedIn ABM & high-intent B2B lead gen',
          'Audience & bidding architecture',
          'Server-side CAPI & conversion tracking',
          'Weekly performance & unit-economics reviews',
        ],
      },
      {
        num: '02',
        title: 'Conversion Rate Optimisation',
        tagline: 'Get more revenue from the traffic you already pay for.',
        noteLabel: 'AN HONEST NOTE',
        noteText: 'Improving conversion from 1.5% to 2.5% lowers your effective CAC faster than any ad tweak.',
        included: [
          'Full-funnel drop-off & heatmap forensics',
          'Dedicated high-converting landing pages',
          'Product page & cart drawer A/B testing',
          'Offer, bundle & AOV architecture',
          'Form & checkout friction removal',
          'Statistical test reporting & rollout',
        ],
      },
      {
        num: '03',
        title: 'Creative Strategy & Production',
        tagline: 'Scroll-stopping ad creative built around real buyer psychology.',
        noteLabel: 'CHOOSE THIS WHEN',
        noteText: 'Creative is your main bottleneck on Meta, YouTube, or Reels.',
        included: [
          'Competitor ad teardowns & hook matrices',
          'Static, motion & UGC video ad production',
          'Modular variations for rapid A/B testing',
          'Creator & influencer whitelisting scripts',
          'Thumb-stop & hold-rate creative analytics',
          'Continuous winning-angle iteration',
        ],
      },
    ],

    approachTitle: 'How we approach it.',
    approachSubtitle: 'Three ideas guide the work.',
    approachIdeas: [
      { num: '01', title: 'Unit economics first', description: 'We optimise for contribution margin, blended CAC, and LTV — never vanity clicks.' },
      { num: '02', title: 'Creative is the targeting', description: 'Modern ad algorithms reward strong hooks and clear value propositions.' },
      { num: '03', title: 'Fix the bucket before pouring', description: 'We pair media buying with landing page CRO so traffic actually converts.' },
    ],

    compareTitle: 'Which fits you?',
    compareSubtitle: 'A general guide to the three growth pillars.',
    compareHeaders: ['Paid Media', 'CRO & Funnels', 'Creative Engine'],
    compareRows: [
      { num: '01', criterion: 'Best when you…', col1: 'Need predictable new customer volume', col2: 'Have traffic that isn’t converting', col3: 'Hit creative fatigue & rising CPAs' },
      { num: '02', criterion: 'Time to impact', col1: '2–4 weeks', col2: '2–3 weeks', col3: '1–2 weeks per sprint' },
      { num: '03', criterion: 'Primary lever', col1: 'Channel mix & bidding efficiency', col2: 'Landing UX & checkout flow', col3: 'Hooks, angles & video production' },
      { num: '04', criterion: 'Key metric', col1: 'Blended ROAS & CAC', col2: 'Conversion Rate & AOV', col3: 'Thumb-stop & CPA' },
      { num: '05', criterion: 'Typical example', col1: 'Scaling D2C or SaaS pipeline', col2: 'PDP & checkout overhaul', col3: 'Weekly Reels & static test matrix' },
    ],

    deliverablesTitle: 'What you get.',
    deliverablesSubtitle: 'Clear outcomes, not vague promises.',
    deliverables: [
      { num: '01', title: 'Profitable acquisition pipelines', description: 'Campaigns structured around your real margins and payback window.' },
      { num: '02', title: 'High-converting landing pages', description: 'Message-matched pages built to turn ad clicks into action.' },
      { num: '03', title: 'Continuous creative testing', description: 'Fresh static and motion concepts shipped every sprint.' },
      { num: '04', title: 'Clean server-side attribution', description: 'Accurate CAPI, GA4, and UTM tracking you can actually trust.' },
      { num: '05', title: 'Transparent weekly reporting', description: 'Plain-English breakdowns of what won, what lost, and what’s next.' },
    ],

    pricingTitle: 'Pricing that fits.',
    pricingSubtitle: 'Pick the way of working that fits where you are.',
    pricingTiers: DEFAULT_PRICING,
    processTitle: 'A process you can follow.',
    processStages: DEFAULT_PROCESS,

    standardsTitle: 'Built in, not bolted on.',
    standardsSubtitle: 'Six standards every campaign includes.',
    standards: [
      { num: '01', title: 'Server-side tracking', description: 'Resilient CAPI & conversion events beyond browser cookies.' },
      { num: '02', title: 'Margin-aware bidding', description: 'Targets anchored to real gross margin, not revenue alone.' },
      { num: '03', title: 'Message match', description: 'Seamless continuity from ad hook to landing headline.' },
      { num: '04', title: 'Weekly creative sprints', description: 'Structured testing so performance never stagnates.' },
      { num: '05', title: 'Full account ownership', description: 'All ad accounts, pixels, and data stay 100% yours.' },
      { num: '06', title: 'Live telemetry', description: 'Real-time visibility into spend, CAC, and ROAS.' },
    ],

    faqTitle: 'Good questions.',
    faqSubtitle: 'Straight answers about this service.',
    faqs: [
      { question: 'How do you measure performance?', answer: 'Through blended CAC, MER (Marketing Efficiency Ratio), ROAS, and customer LTV — tied directly to your bottom line.' },
      { question: 'Which ad platforms do you manage?', answer: 'Meta (Instagram & Facebook), Google Ads (Search, Shopping, YouTube, Performance Max), LinkedIn, and TikTok.' },
      { question: 'Do you produce the ad creatives as well?', answer: 'Yes. Strategy, copy, static design, and video editing are all handled in-house.' },
      { question: 'Can you work with our in-house marketing team?', answer: 'Yes — we collaborate via shared Slack channels and weekly sprint syncs.' },
      { question: 'Who owns the ad accounts and pixel data?', answer: 'You retain 100% ownership of all ad accounts, audiences, and creative assets.' },
      { question: 'How fast do we see results?', answer: 'Initial audits and tracking fixes happen in week 1; live campaign and CRO tests launch by week 2–3.' },
    ],

    nextService: {
      title: 'Brand Identity & Strategy',
      subtitle: 'Identities built to endure.',
      href: '/services/brand-identity',
    },
  },
};

SERVICES_DETAIL_DATA['brand-identity'] = {
  ...SERVICES_DETAIL_DATA['website-development'],
  slug: 'brand-identity',
  title: 'Branding & Visual Identity',
  breadcrumb: 'SERVICES / BRANDING',
  heroTitleLine1: 'Look like the brand',
  heroTitleLine2: 'you want to be.',
  subcopy:
    'We create identities people remember and keep them consistent on screen, in print and on the street.',
  tags: ['LOGO DESIGN', 'BRAND IDENTITY', 'PACKAGING', 'COLLATERAL'],
  overviewTitle: 'Identity with real leverage',
  overviewSubtitle: 'Why strong branding compounds every rupee you spend',
  overviewIntro:
    'A great logo means little if nobody remembers it. We build visual languages, packaging, and guidelines that give your business unmistakable recognition.',
  problems: [
    { num: '01', problem: 'Our product is strong, but our brand looks generic and forgettable.', answer: 'We craft a distinctive visual identity and positioning that sets you apart immediately.' },
    { num: '02', problem: 'Every deck, social post, and packaging box looks like a different company.', answer: 'We build a unified brand system and practical guidelines your whole team can follow.' },
    { num: '03', problem: 'Customers compare us solely on price.', answer: 'We elevate perceived value through sharper typography, packaging, and brand storytelling.' },
    { num: '04', problem: 'We are rebranding and need it to work across print, outdoor, and web.', answer: 'We design scalable identity systems tested on hoardings, brochures, packaging, and screens.' },
    { num: '05', problem: 'We struggle to explain what makes us different in one line.', answer: 'We sharpen your brand positioning, tone of voice, and messaging hierarchy.' },
  ],
  buildTitle: 'What we craft',
  buildSubtitle: 'Identities built for screens, print, and physical spaces',
  builds: [
    {
      num: '01',
      title: 'Logo & Identity Systems',
      tagline: 'Primary marks, wordmarks, typography scales, and color systems engineered for instant recall.',
      noteLabel: 'BEST FOR',
      noteText: 'New launches & rebrands',
      included: ['Custom logo suite', 'Color & type tokens', 'Usage guidelines'],
    },
    {
      num: '02',
      title: 'Packaging & Print',
      tagline: 'Tactile packaging, brochures, and retail collateral designed to stand out on shelves and in hand.',
      noteLabel: 'BEST FOR',
      noteText: 'D2C, FMCG & retail brands',
      included: ['Print-ready dielines', 'Brochures & decks', 'Material direction'],
    },
    {
      num: '03',
      title: 'Hoardings & Collateral',
      tagline: 'High-impact outdoor hoardings, campaign key visuals, and marketing kits that hold attention.',
      noteLabel: 'BEST FOR',
      noteText: 'Multi-city brand campaigns',
      included: ['OOH & hoardings', 'Social templates', 'Launch kits'],
    },
    {
      num: '04',
      title: 'Digital Brand Systems',
      tagline: 'Design tokens, UI components, and motion rules ready for websites and mobile products.',
      noteLabel: 'BEST FOR',
      noteText: 'Tech & digital-first companies',
      included: ['Figma token library', 'Web typography rules', 'Motion language'],
    },
  ],
  deliverablesTitle: 'What you receive',
  deliverablesSubtitle: 'Production-ready brand assets from day one',
  deliverables: [
    { num: '01', title: 'Complete Logo Suite', description: 'Vector master files (SVG, AI, PDF, PNG) across dark, light, and monochrome contexts.' },
    { num: '02', title: 'Brand Guidelines Book', description: 'Clear rules for typography, color, spacing, photography, and tone of voice.' },
    { num: '03', title: 'Print & Packaging Files', description: 'Press-ready artwork for brochures, boxes, labels, and outdoor hoardings.' },
    { num: '04', title: 'Digital & Social Kit', description: 'Reusable Figma templates for social campaigns, pitch decks, and web banners.' },
    { num: '05', title: 'Full Ownership', description: '100% copyright and source files transferred directly to your brand.' },
  ],
  pricingTitle: 'Brand engagements',
  pricingSubtitle: 'Scoped around your stage of growth',
  pricingTiers: [
    { num: '01', name: 'Identity Foundation', subtitle: '2–3 weeks · Core mark & tokens', description: 'Logo suite, color palette, typography, and core brand guidelines.' },
    { num: '02', name: 'Full Brand & Collateral', recommended: true, subtitle: '4–6 weeks · Complete system', description: 'Complete identity, positioning, packaging, brochures, and social kit.' },
    { num: '03', name: 'Brand + Digital Flagship', subtitle: '6–8 weeks · End-to-end launch', description: 'End-to-end brand identity paired with a custom Next.js website launch.' },
  ],
  faqs: [
    { question: 'Do we receive all editable source files?', answer: 'Yes — you get full vector source files (Figma, AI, SVG, EPS, PDF) and complete ownership.' },
    { question: 'Can you design physical packaging and outdoor hoardings too?', answer: 'Yes. We deliver print-ready artwork for packaging, brochures, hoardings, and event collateral.' },
    { question: 'How many design directions do you explore?', answer: 'We align on strategy first, then present focused, high-conviction creative directions with real-world mockups.' },
    { question: 'Can you refresh our existing logo without losing recognition?', answer: 'Yes — we regularly modernize legacy marks while preserving brand equity.' },
  ],
  nextService: {
    title: 'Website & App Development',
    subtitle: 'Built to look good and work hard.',
    href: '/services/website-development',
  },
};

SERVICES_DETAIL_DATA['scaling-cro'] = {
  ...SERVICES_DETAIL_DATA['performance-marketing'],
  slug: 'scaling-cro',
  title: 'Scaling & CRO',
  breadcrumb: 'SERVICES / SCALING & CRO',
  heroTitleLine1: 'Get more from the traffic',
  heroTitleLine2: 'you already have.',
  subcopy:
    'We find where customers drop off, test what works and improve every step so your business can grow smarter.',
  tags: ['CONVERSION AUDITS', 'A/B TESTING', 'FUNNEL OPTIMISATION', 'ANALYTICS'],
  overviewTitle: 'Compounding conversion lift',
  overviewSubtitle: 'Why optimizing the funnel beats buying more clicks',
  overviewIntro:
    'Pouring budget into a leaky funnel wastes acquisition spend. We audit user journeys, run disciplined A/B experiments, and engineer higher conversion rates.',
  problems: [
    { num: '01', problem: 'We get strong traffic, but checkout and form completions are flat.', answer: 'We pinpoint exact drop-off steps via session recordings and funnel telemetry.' },
    { num: '02', problem: 'Our landing pages convert poorly on mobile devices.', answer: 'We redesign above-the-fold clarity, speed, and thumb-friendly CTAs.' },
    { num: '03', problem: 'We change pages based on opinions rather than evidence.', answer: 'We run structured A/B and multivariate tests with clear statistical winners.' },
    { num: '04', problem: 'Our analytics dashboards don’t tell us what actually drives revenue.', answer: 'We configure clean event tracking, attribution, and cohort reporting.' },
    { num: '05', problem: 'Rising CAC is squeezing margins as we try to scale.', answer: 'Higher conversion rates and AOV immediately unlock profitable ad scaling.' },
  ],
  buildTitle: 'How we scale',
  buildSubtitle: 'Focused CRO and growth systems',
  builds: [
    { num: '01', title: 'Conversion Audits', tagline: 'Heuristic UX review, heatmap analysis, and checkout friction teardowns.', noteLabel: 'BEST FOR', noteText: 'Brands with steady traffic', included: ['Funnel drop-off map', 'Mobile UX audit', 'Prioritized fix list'] },
    { num: '02', title: 'Landing Page Optimisation', tagline: 'High-converting campaign pages engineered for message match and speed.', noteLabel: 'BEST FOR', noteText: 'Paid media & launches', included: ['Copy hierarchy', 'Fast load speed', 'Social proof framing'] },
    { num: '03', title: 'A/B Testing Sprints', tagline: 'Continuous hypothesis-driven experiments on pricing, offers, and layouts.', noteLabel: 'BEST FOR', noteText: 'Scaling e-commerce & SaaS', included: ['Test roadmap', 'Split-test setup', 'Lift reporting'] },
    { num: '04', title: 'Analytics & Attribution', tagline: 'Server-side tracking, GA4, and revenue attribution you can trust.', noteLabel: 'BEST FOR', noteText: 'Multi-channel growth teams', included: ['Server-side CAPI', 'GA4 & CRM sync', 'LTV cohorts'] },
  ],
  nextService: {
    title: 'Cyber Security',
    subtitle: "Protect what you've built.",
    href: '/services/cyber-security',
  },
};

SERVICES_DETAIL_DATA['cyber-security'] = {
  ...SERVICES_DETAIL_DATA['website-development'],
  slug: 'cyber-security',
  title: 'Cyber Security',
  breadcrumb: 'SERVICES / CYBER SECURITY',
  heroTitleLine1: 'Protect what',
  heroTitleLine2: "you've built.",
  subcopy:
    'We find weak spots and help secure your website, data and systems before problems reach your business.',
  tags: ['SECURITY AUDITS', 'VULNERABILITY ASSESSMENT', 'PENETRATION TESTING', 'RISK MANAGEMENT'],
  overviewTitle: 'Proactive digital defense',
  overviewSubtitle: 'Find vulnerabilities before attackers do',
  overviewIntro:
    'A single breach or downtime incident can erase years of brand trust. We audit your applications, harden infrastructure, and put continuous monitoring in place.',
  problems: [
    { num: '01', problem: 'We launched fast and aren’t sure if our web app or APIs have security gaps.', answer: 'We run thorough vulnerability assessments and manual penetration testing.' },
    { num: '02', problem: 'Customer data, admin panels, or third-party plugins feel exposed.', answer: 'We lock down authentication, role permissions, headers, and API endpoints.' },
    { num: '03', problem: 'We need clean security readiness before enterprise client audits.', answer: 'We deliver actionable remediation reports and verify every patch.' },
    { num: '04', problem: 'We lack visibility into suspicious traffic or downtime risks.', answer: 'We configure WAF rules, rate limiting, and real-time security monitoring.' },
  ],
  buildTitle: 'Security scope',
  buildSubtitle: 'Practical protection across apps, data, and infrastructure',
  builds: [
    { num: '01', title: 'Website & App Security Audits', tagline: 'Deep-dive inspection of codebases, dependencies, auth flows, and hosting configs.', noteLabel: 'BEST FOR', noteText: 'Websites & SaaS apps', included: ['OWASP Top 10 check', 'Auth & session review', 'Dependency scan'] },
    { num: '02', title: 'Vulnerability & Pen Testing', tagline: 'Simulated real-world attack testing to uncover exploitable weak points.', noteLabel: 'BEST FOR', noteText: 'E-commerce & portals', included: ['API & endpoint testing', 'Privilege escalation check', 'Severity report'] },
    { num: '03', title: 'Data & Infrastructure Protection', tagline: 'Encryption, firewall hardening, secrets management, and backup resilience.', noteLabel: 'BEST FOR', noteText: 'Growing digital teams', included: ['WAF & DDoS rules', 'Access control', 'Secrets hygiene'] },
    { num: '04', title: 'Monitoring & Risk Management', tagline: 'Ongoing alerts, uptime checks, and patch governance to keep systems safe.', noteLabel: 'BEST FOR', noteText: 'Always-on businesses', included: ['24/7 alert rules', 'Monthly posture review', 'Incident playbook'] },
  ],
  deliverablesTitle: 'Security deliverables',
  deliverablesSubtitle: 'Clear findings and verified hardening',
  deliverables: [
    { num: '01', title: 'Vulnerability Report', description: 'Prioritized list of findings with exact reproduction steps and severity ratings.' },
    { num: '02', title: 'Remediation & Patching', description: 'Hands-on fixes for headers, CORS, auth, SQL/XSS surfaces, and cloud configs.' },
    { num: '03', title: 'Infrastructure Hardening', description: 'WAF rules, rate limiting, SSL/TLS enforcement, and least-privilege IAM.' },
    { num: '04', title: 'Executive Sign-Off', description: 'Clear posture summary for leadership and enterprise procurement reviews.' },
  ],
  pricingTitle: 'Security engagements',
  pricingSubtitle: 'From one-time audits to continuous defense',
  pricingTiers: [
    { num: '01', name: 'Security Audit & VAPT', subtitle: '1–2 weeks · Full assessment', description: 'Full vulnerability assessment, pen test, and prioritized remediation report.' },
    { num: '02', name: 'Hardening + Remediation', recommended: true, subtitle: '2–3 weeks · Audit + Fixes', description: 'Audit plus hands-on patching, WAF setup, and infrastructure lockdown.' },
    { num: '03', name: 'Ongoing Monitoring', subtitle: 'Monthly · Continuous defense', description: 'Continuous vulnerability checks, dependency alerts, and risk reviews.' },
  ],
  faqs: [
    { question: 'Will penetration testing disrupt our live website?', answer: 'No — we coordinate testing windows and use controlled, non-destructive verification methods.' },
    { question: 'Do you also fix the vulnerabilities you find?', answer: 'Yes. Unlike pure audit firms, our engineers can directly patch and verify every issue.' },
    { question: 'Can you secure WordPress, Shopify, or custom Next.js apps?', answer: 'Yes — we audit and harden both custom stacks and managed CMS/e-commerce setups.' },
  ],
  nextService: {
    title: 'Branding & Visual Identity',
    subtitle: 'Look like the brand you want to be.',
    href: '/services/brand-identity',
  },
};

SERVICES_DETAIL_DATA['digital-engineering'] = {
  ...SERVICES_DETAIL_DATA['website-development'],
  slug: 'digital-engineering',
  title: 'Digital Engineering',
  breadcrumb: 'SERVICES / DIGITAL ENGINEERING',
  heroTitleLine1: 'Digital engineering.',
  heroTitleLine2: 'Fast, resilient, scalable.',
  subcopy:
    'Custom Next.js platforms, API architectures, and interactive web applications engineered for sub-second speed and enterprise reliability.',
  tags: ['NEXT.JS 15', 'TYPESCRIPT', 'APIs', 'ARCHITECTURE'],
  nextService: {
    title: 'Website & Web App Development',
    subtitle: 'Websites and web apps made to work for you.',
    href: '/services/website-development',
  },
};

SERVICES_DETAIL_DATA['custom-technology-development'] = {
  ...SERVICES_DETAIL_DATA['digital-engineering'],
  slug: 'custom-technology-development',
  title: 'Custom Technology & AI',
  breadcrumb: 'SERVICES / CUSTOM TECHNOLOGY',
};

SERVICES_DETAIL_DATA['search-engine-optimization'] = {
  ...SERVICES_DETAIL_DATA['performance-marketing'],
  slug: 'search-engine-optimization',
  title: 'SEO & Organic Growth',
  breadcrumb: 'SERVICES / SEO & ORGANIC GROWTH',
  heroTitleLine1: 'Search visibility.',
  heroTitleLine2: 'Compounding organic demand.',
  subcopy:
    'Technical SEO, semantic content architecture, and AI-search readiness that capture high-intent buyers without paying for every click.',
  tags: ['TECHNICAL SEO', 'CONTENT CLUSTERS', 'SCHEMA', 'AUTHORITY'],
  nextService: {
    title: 'Scaling & CRO',
    subtitle: 'Get more from the traffic you already have.',
    href: '/services/scaling-cro',
  },
};

SERVICES_DETAIL_DATA['content-strategy-creation'] = {
  ...SERVICES_DETAIL_DATA['brand-identity'],
  slug: 'content-strategy-creation',
  title: 'Content Strategy & Copy',
  breadcrumb: 'SERVICES / CONTENT STRATEGY',
  heroTitleLine1: 'Content & copy.',
  heroTitleLine2: 'Stories that convert.',
  subcopy:
    'Editorial narratives, conversion copywriting, and multi-format creative engines that build authority and drive action.',
  tags: ['COPYWRITING', 'EDITORIAL', 'REELS & VIDEO', 'STORYTELLING'],
};

export function getServiceDetailData(slug?: string): ServiceDetailData {
  if (slug && SERVICES_DETAIL_DATA[slug]) {
    return SERVICES_DETAIL_DATA[slug];
  }
  return SERVICES_DETAIL_DATA['website-development'];
}
