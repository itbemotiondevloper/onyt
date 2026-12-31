export interface AboutData {
  hero: {
    kicker: string;
    statement1: {
      line1: string;
      line2: string;
      line3: string;
    };
    statement2: {
      line1: string;
      line2: string;
    };
    intro: string;
    coordinates: string;
    badge: string;
  };
  studioReel: {
    tag: string;
    title: string;
    subtitle: string;
    duration: string;
    videoSrc: string;
  };
  story: {
    tag: string;
    headline: {
      part1: string;
      part2: string;
      part3: string;
    };
    narrativeP1: string;
    narrativeP2: string;
    studioQuote: string;
    image: string;
    imageCaption: string;
  };
  disciplines: {
    tag: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      num: string;
      title: string;
      kicker: string;
      desc: string;
      capabilities: string[];
      deliverable: string;
      stat: string;
      statLabel: string;
    }>;
  };
  principles: {
    tag: string;
    headline: string;
    subheadline: string;
    items: Array<{
      num: string;
      title: string;
      thesis: string;
      elaboration: string;
      filterQuestion: string;
    }>;
  };
  people: {
    tag: string;
    headline: string;
    subtext: string;
    members: Array<{
      id: string;
      name: string;
      role: string;
      discipline: string;
      bio: string;
      quote: string;
      image: string;
      focus: string[];
    }>;
  };
  partners: {
    tag: string;
    headline: {
      line1: string;
      line2: string;
      line3: string;
    };
    subtext: string;
    profiles: Array<{
      tier: string;
      label: string;
      whoFor: string;
      challenge: string;
      approach: string;
      engagement: string;
    }>;
    antiProfile: {
      title: string;
      points: string[];
    };
  };
  presence: {
    tag: string;
    headline: {
      line1: string;
      line2: string;
    };
    location: string;
    coordinates: string;
    timezone: string;
    description: string;
    reach: string;
    image: string;
  };
  workProof: {
    tag: string;
    headline: string;
    subtext: string;
    projects: Array<{
      num: string;
      client: string;
      title: string;
      category: string;
      year: string;
      image: string;
      metrics: string;
      href: string;
    }>;
  };
  faq: {
    tag: string;
    headline: string;
    subtext: string;
    items: Array<{
      num: string;
      q: string;
      a: string;
      category: string;
    }>;
  };
  insights: {
    tag: string;
    headline: string;
    featured: {
      num: string;
      category: string;
      title: string;
      excerpt: string;
      readTime: string;
      href: string;
      image: string;
    };
    articles: Array<{
      num: string;
      category: string;
      title: string;
      readTime: string;
      href: string;
    }>;
  };
  finalCta: {
    tag: string;
    headline: {
      line1: string;
      line2: string;
      line3: string;
    };
    subtext: string;
    buttonText: string;
    buttonHref: string;
    email: string;
  };
}

export const ABOUT_PAGE_DATA: AboutData = {
  hero: {
    kicker: 'onyt STUDIO // ABOUT // CREATIVE GROWTH',
    statement1: {
      line1: "WE DON'T JUST",
      line2: 'MAKE THINGS',
      line3: 'LOOK GOOD.',
    },
    statement2: {
      line1: 'WE MAKE',
      line2: 'THEM MATTER.',
    },
    intro:
      'An independent digital studio where performance marketing, brand identity, and custom web engineering operate as a single continuous flywheel. Built for ambitious founders and market leaders.',
    coordinates: '22.5726° N, 88.3639° E // KOLKATA · WORLDWIDE',
    badge: 'EST. 2026 · ZERO COMPROMISE',
  },
  studioReel: {
    tag: '02 / 12 — OUR STORY',
    title: 'Built to bring it all together',
    subtitle: 'A brand today has to look good, show up online and turn attention into sales. Handling these in separate places slows everything down.',
    duration: '01:48',
    videoSrc: '/logomotion-pulse-1920x1080-2.mp4',
  },
  story: {
    tag: '03 / 12 — OUR ORIGIN',
    headline: {
      part1: 'IDEAS ARE NOTHING',
      part2: 'UNTIL THEY',
      part3: 'MOVE.',
    },
    narrativeP1:
      'We founded onyt on a single conviction: that real business momentum requires creativity, engineering, and performance marketing to operate as a single unified force. No silos. No handoffs between disconnected agencies. Just raw velocity and measurable outcomes.',
    narrativeP2:
      'Too many brands waste months in strategy meetings only to launch static websites that fail to convert, or burn marketing spend on campaigns with broken digital foundations. We engineer the complete growth loop from Day 0.',
    studioQuote:
      '“Strategy without craft is invisible. Craft without performance is decorative. We exist at the intersection of both.”',
    image: '/story.jpg',
    imageCaption: 'onyt Studio Archive // Crafting brand systems and Next.js applications.',
  },
  disciplines: {
    tag: '04 / 12 — THREE DISCIPLINES',
    title: 'THREE CAPABILITIES. ONE COLLECTIVE INTELLIGENCE.',
    subtitle: 'We do not operate as separate departments. Every project unites all three disciplines simultaneously.',
    items: [
      {
        id: 'performance',
        num: '01',
        title: 'PERFORMANCE',
        kicker: 'GROWTH MARKETING & DEMAND',
        desc: 'Precision media execution, full-funnel CAC optimization, and rigorous conversion rate architecture designed to drive sustained revenue momentum.',
        capabilities: [
          'Full-Funnel Paid Media & CAC Engineering',
          'Conversion Rate Optimization (CRO)',
          'Predictive Unit Economics & LTV Models',
          'Telemetry, Tracking & Attribution Pipelines',
        ],
        deliverable: 'Commercial Growth Engines',
        stat: '+318%',
        statLabel: 'Avg. Pipeline Acceleration',
      },
      {
        id: 'brand',
        num: '02',
        title: 'BRAND',
        kicker: 'IDENTITY & DIGITAL CRAFT',
        desc: 'Distinctive brand identities, editorial typography, and kinetic design systems that separate category leaders from the noise.',
        capabilities: [
          'Visual Identity & Design Systems',
          'Editorial Typography & Creative Direction',
          'Kinetic Micro-Interactions & Motion Language',
          'Category Positioning & Brand Architecture',
        ],
        deliverable: 'Unforgettable Market Presence',
        stat: '100%',
        statLabel: 'Custom Identity Craft',
      },
      {
        id: 'engineering',
        num: '03',
        title: 'ENGINEERING',
        kicker: 'DIGITAL PLATFORMS & EDGE SYSTEMS',
        desc: 'Sub-second web platforms, bespoke web applications, and resilient architectures built with Next.js, TypeScript, and modern headless infrastructure.',
        capabilities: [
          'Next.js 15 & React 19 Architectures',
          'Sub-second Edge Performance & CWV 100/100',
          'Headless CMS & Scalable API Integrations',
          'Fluid WebGL, Canvas & Kinetic Motion',
        ],
        deliverable: 'High-Velocity Digital Flagships',
        stat: '<200ms',
        statLabel: 'Target TTFB Edge Latency',
      },
    ],
  },
  principles: {
    tag: '05 / 12 — OUR PRINCIPLES',
    headline: 'PRINCIPLES ARE NOT WALL ART.',
    subheadline: 'They are operating filters that govern every decision, line of code, and creative choice we make.',
    items: [
      {
        num: '01',
        title: 'OUTCOME FIRST.',
        thesis: 'Ideas are cheap. Impact is rare.',
        elaboration:
          'We evaluate every visual concept, technical stack decision, and ad creative by one metric: does it measurably move the client’s commercial objective forward? If it doesn’t drive real business momentum, it doesn’t ship.',
        filterQuestion: 'Does this create genuine commercial leverage or merely cosmetic novelty?',
      },
      {
        num: '02',
        title: 'THINK BEYOND THE BRIEF.',
        thesis: 'The requested solution is rarely the real problem.',
        elaboration:
          'Clients often ask for a website redesign when their unit economics or funnel architecture is broken. We audit the underlying market friction and build what is actually needed, not just what was requested in a brief.',
        filterQuestion: 'Are we solving the root commercial constraint or treating a surface symptom?',
      },
      {
        num: '03',
        title: 'CREATIVITY WITH PURPOSE.',
        thesis: 'Beauty without conversion is vanity.',
        elaboration:
          'We hold creative craft to the highest aesthetic standards in the industry. But beauty must perform. Typography must guide the eye toward action; motion must clarify user state, not distract from it.',
        filterQuestion: 'Does the aesthetic execution amplify user trust and intent to act?',
      },
      {
        num: '04',
        title: 'BUILD FOR PERFORMANCE.',
        thesis: 'Speed is not a feature. It is respect for human attention.',
        elaboration:
          'Every millisecond of latency is lost revenue. We engineer zero technical debt, sub-second edge response times, and fluid 60fps animations across all screen viewports as fundamental defaults.',
        filterQuestion: 'Is the system fast, accessible, and resilient under real-world traffic load?',
      },
      {
        num: '05',
        title: 'NEVER STAND STILL.',
        thesis: 'The market rewards continuous velocity, not past glory.',
        elaboration:
          'Digital categories evolve every month. We operate sprint-based ongoing iteration cycles, stress-testing hypotheses and compounding small daily gains into massive category dominance.',
        filterQuestion: 'What did we measure, test, and improve today that wasn’t true yesterday?',
      },
    ],
  },
  people: {
    tag: '06 / 12 — THE PEOPLE',
    headline: 'THE MINDS BEHIND THE MOMENTUM.',
    subtext: 'A senior multidisciplinary collective. No account managers playing telephone; you collaborate directly with the strategists, designers, and engineers building your company.',
    members: [
      {
        id: 'founder',
        name: 'Studio Leadership',
        role: 'GROWTH ARCHITECTURE & STRATEGY',
        discipline: 'Performance & Commercial Model',
        bio: 'Spearheading commercial strategy, capital efficiency, and full-funnel media models across venture-backed scaleups and enterprise brands.',
        quote: '“True growth happens when creativity is held accountable to unit economics.”',
        image: '/founder.jpg',
        focus: ['CAC Modeling', 'CRO Frameworks', 'Capital Efficiency'],
      },
      {
        id: 'creative',
        name: 'Creative Direction',
        role: 'BRAND DIRECTION & KINETIC DESIGN',
        discipline: 'Typography, Identity & Motion',
        bio: 'Directing the studio’s visual language, editorial typography systems, and interaction physics. Dedicated to crafting unmistakable brand flagships.',
        quote: '“When a brand has distinct taste, it stops competing on price.”',
        image: '/abouthero.jpeg',
        focus: ['Editorial Typography', 'Motion Physics', 'Design Systems'],
      },
      {
        id: 'engineering',
        name: 'Technical Systems',
        role: 'SYSTEMS ARCHITECTURE & NEXT.JS',
        discipline: 'Edge Platforms & Scalable Code',
        bio: 'Engineering high-concurrency web platforms, micro-frontends, and sub-second applications with zero compromises on accessibility.',
        quote: '“Code is the medium through which brand experience becomes real.”',
        image: '/cs-photo.jpg',
        focus: ['Next.js 15 & React 19', 'Edge Performance', 'Interactive WebGL'],
      },
    ],
  },
  partners: {
    tag: '07 / 12 — WHO WE WORK WITH',
    headline: {
      line1: 'FOR BRANDS',
      line2: 'READY TO',
      line3: 'MOVE.',
    },
    subtext: "Whether you're a new business finding your identity or an established one chasing your next stage of growth, we meet you where you are and build from there.",
    profiles: [
      {
        tier: '01 // HOW WE WORK',
        label: 'LISTEN',
        whoFor: 'We learn your business, audience and challenges.',
        challenge: 'Starting without clarity wastes time, budget, and creative energy.',
        approach: 'We ask why before we build — so every decision is grounded in what you sell and who buys it.',
        engagement: 'Step 01 · Discovery',
      },
      {
        tier: '02 // HOW WE WORK',
        label: 'PLAN',
        whoFor: 'We map the right moves for your goals and budget.',
        challenge: 'Disconnected agencies sell templates instead of what your business actually needs.',
        approach: 'Plans shaped around your business instead of a template, with clear timelines and straight communication.',
        engagement: 'Step 02 · Strategy',
      },
      {
        tier: '03 // HOW WE WORK',
        label: 'CREATE',
        whoFor: 'We design, build and launch with care.',
        challenge: 'Handing off between separate design, marketing, and tech vendors slows everything down.',
        approach: 'One team from first idea to final launch — uniting brand, web, and campaigns.',
        engagement: 'Step 03 · Execution',
      },
      {
        tier: '04 // READY TO BE onyt?',
        label: 'GROW',
        whoFor: "We track performance, test ideas and keep sharpening — let's build what's next.",
        challenge: 'Delivering files and disappearing leaves brands stuck right after launch.',
        approach: 'A team that stays involved after launch, measuring what matters and improving it.',
        engagement: 'Step 04 · Compounding',
      },
    ],
    antiProfile: {
      title: 'WHO WE ARE NOT FOR',
      points: [
        'Companies looking for cheap cosmetic redesigns without commercial strategy.',
        'Organizations where decisions require 10-person committees and endless bureaucracy.',
        'Businesses unwilling to align their internal product reality with outward brand messaging.',
        'Teams looking for outsourced ticket-takers rather than active strategic partners.',
      ],
    },
  },
  presence: {
    tag: '08 / 12 — OUR PRESENCE',
    headline: {
      line1: 'ROOTED SOMEWHERE.',
      line2: 'CONNECTED EVERYWHERE.',
    },
    location: 'Kolkata Studio HQ // India',
    coordinates: '22.5726° N, 88.3639° E',
    timezone: 'IST (UTC +5:30) · Global Deployments',
    description:
      'Headquartered in India with a global client roster spanning San Francisco, London, Berlin, Singapore, and New York. We operate across time zones with radical communication cadence.',
    reach: 'North America · Europe · APAC · Middle East',
    image: '/abouthero.jpeg',
  },
  workProof: {
    tag: '09 / 12 — OUR CREDIBILITY',
    headline: 'THE WORK IS THE PROOF.',
    subtext: 'Real platforms. Real conversion metrics. Real category leadership.',
    projects: [
      {
        num: '01',
        client: 'NOVA INDUSTRIAL PLATFORM',
        title: 'Brand Architecture & B2B Flagship Engine',
        category: 'Manufacturing & Enterprise SaaS',
        year: '2026',
        image: '/cs-photo.jpg',
        metrics: '+284% Organic Enterprise Inquiries',
        href: '/services',
      },
      {
        num: '02',
        client: 'AURA HIGH-PERFORMANCE D2C',
        title: 'Full-Funnel CAC Engineering & Storefront',
        category: 'E-Commerce & Digital Flagship',
        year: '2026',
        image: '/svc-performance.jpg',
        metrics: '3.4x ROAS Scale with -38% CAC',
        href: '/services',
      },
      {
        num: '03',
        client: 'VERTEX GLOBAL CLOUD',
        title: 'Next.js 15 Edge Platform & WebGL Ecosystem',
        category: 'FinTech & Cloud Infrastructure',
        year: '2026',
        image: '/svc-dev.jpg',
        metrics: '180ms TTFB Global Edge Speed',
        href: '/services',
      },
    ],
  },
  faq: {
    tag: '10 / 12 — FAQ',
    headline: 'CLARITY BEFORE COMMITMENT.',
    subtext: 'Transparent answers on how we collaborate, structure sprints, and guarantee momentum.',
    items: [
      {
        num: '01',
        q: 'How does onyt differ from a traditional digital agency?',
        a: 'Traditional agencies either specialize in design or performance marketing. Designers build sites that look pretty but don’t convert; media buyers run ads to landing pages with broken brand trust. We unite brand identity, conversion architecture, and custom code under one unified engineering team.',
        category: 'Studio Model',
      },
      {
        num: '02',
        q: 'What is your typical engagement structure and timeline?',
        a: 'We work in focused 6–10 week sprint flagships for new brand identities and Next.js platforms, followed by quarterly ongoing growth partnerships covering continuous CRO, creative experimentation, and performance engineering.',
        category: 'Process',
      },
      {
        num: '03',
        q: 'Who actually works on our project?',
        a: 'No junior subcontractors or account managers playing telephone. You work directly with the senior strategists, lead designers, and engineers executing the work, with weekly live sprint reviews and shared Slack channels.',
        category: 'Team',
      },
      {
        num: '04',
        q: 'Where are you based and how do you handle international clients?',
        a: 'Our studio is headquartered in India, and the majority of our clients are in the US, Europe, and APAC. We overlap seamlessly with North American and European business hours with daily asynchronous video updates and scheduled syncs.',
        category: 'Global',
      },
      {
        num: '05',
        q: 'What tech stack do you build with?',
        a: 'We build production platforms with Next.js 15, React 19, TypeScript, Tailwind CSS, GSAP for kinetic physics, and modern headless CMS platforms (Sanity, Strapi, or custom Firebase engines). We do not build on low-code builders like WordPress or Webflow.',
        category: 'Technology',
      },
    ],
  },
  insights: {
    tag: '11 / 12 — STUDIO INSIGHTS',
    headline: 'IDEAS IN MOTION.',
    featured: {
      num: 'ESSAY // 01',
      category: 'GROWTH ARCHITECTURE',
      title: 'The Creative Performance Loop: Why Brand and Conversion Are Not Enemies',
      excerpt:
        'For a decade, the industry split into performance marketers obsessed with CAC and brand agencies making high-concept art. The winners of the next decade unite both.',
      readTime: '6 MIN READ',
      href: '/blogs',
      image: '/svc-content.jpg',
    },
    articles: [
      {
        num: 'ESSAY // 02',
        category: 'ENGINEERING',
        title: 'Building Sub-Second Flagships with Next.js 15 and Edge Computing',
        readTime: '5 MIN READ',
        href: '/blogs',
      },
      {
        num: 'ESSAY // 03',
        category: 'BRAND STRATEGY',
        title: 'Typographic Restraint: How Editorial Taste Drives Commercial Pricing Power',
        readTime: '4 MIN READ',
        href: '/blogs',
      },
    ],
  },
  finalCta: {
    tag: '12 / 12 — GET IN TOUCH',
    headline: {
      line1: "LET'S MAKE",
      line2: 'SOMETHING',
      line3: 'MATTER.',
    },
    subtext:
      'We partner with founders and leaders ready to pull the future forward. Reach out directly to discuss your next flagship.',
    buttonText: "Let's Talk ↗",
    buttonHref: '/contact',
    email: 'hello@onyt.in',
  },
};
