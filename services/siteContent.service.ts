import { doc, getDoc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { SERVICES_DETAIL_DATA } from '@/components/services/detail/serviceDetailData';
import { INDUSTRY_DETAILS_MAP } from '@/components/industries/detail/industryDetailData';

export type SitePageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'caseStudies'
  | 'contact'
  | 'global'
  | 'serviceDetails'
  | 'industryDetails';

export const SITE_CONTENT_DEFAULTS = {
  home: {
    hero: {
      badgeText: 'Growth studio · Est. 2020',
      rotatingWords: [
        'Digital Marketing',
        'Branding',
        'Web & App Development',
        'Scaling & CRO',
        'Cyber Security',
      ],
      indexItems: [
        '01 Digital marketing',
        '02 Branding',
        '03 Web & app development',
        '04 Scaling — Conversion rate optimisation + Growth engine',
        '05 Cyber security',
      ],
      subtitle: 'A digital studio where strategy, brand and technology work as one growth engine.',
      ctaLabel: '▶ Watch our work',
    },
    about: {
      heading: 'About onyt',
      statement:
        'We are a team of marketers, designers and engineers working as one. We plan the strategy, craft the brand, build the product and run the media, so every rupee spent turns into measurable growth.',
    },
    capabilities: {
      headingPlain: 'Engineered for',
      headingAccent: 'compound growth',
      headingSuffix: '& category leadership.',
      stripBadge: 'Clientele ranging internationally',
      stripCountries: 'India · UAE · UK · USA · Norway · Greece · Australia · Canada · Bahrain',
      items: [
        {
          num: '01',
          title: 'Branding',
          desc: 'Building distinctive brand identities that communicate value, create recognition, and establish a strong market presence.',
          tags: ['Brand strategy & positioning', 'Logo & visual identity', 'Packaging design', 'Brand Communication'],
          href: '/services/brand-identity',
        },
        {
          num: '02',
          title: 'Digital Marketing',
          desc: 'Data-driven marketing strategies that build visibility, attract the right audience, and drive measurable business growth.',
          tags: ['Social Media Marketing', 'Performance Marketing', 'Google & Meta Ads', 'Search Engine Optimisation (SEO)', 'Email & CRM Marketing'],
          href: '/services/performance-marketing',
        },
        {
          num: '03',
          title: 'Web & App Development',
          desc: 'Creating high-performance digital experiences that strengthen your online presence and turn visitors into customers.',
          tags: ['Website Design & Development', 'UI/UX Design', 'E-commerce development', 'Custom web applications', 'Website maintenance'],
          href: '/services/website-development',
        },
        {
          num: '04',
          title: 'Scaling',
          desc: 'Optimising every stage of the customer journey to improve conversions, maximise performance, and accelerate sustainable growth.',
          tags: ['Conversion Rate Optimisation (CRO)', 'Landing Page Optimisation', 'Funnel Development', 'Performance Analytics'],
          href: '/services/scaling-cro',
        },
        {
          num: '05',
          title: 'Cyber security',
          desc: 'Protecting your digital infrastructure, business data, and online assets through proactive security solutions.',
          tags: ['Website Security Audits', 'Vulnerability Assessment', 'Penetration Testing', 'Data & Infrastructure Protection', 'Security Monitoring', 'Risk Management'],
          href: '/services/cyber-security',
        },
      ],
    },
    expand: {
      headline: 'Brands built to be felt, campaigns built to convert.',
      subtext: 'Identity, media and product design working as one system.',
      videoSrc: '/logomotion-pulse-1920x1080-2.mp4',
    },
    work: {
      headingPlain: 'Launches and',
      headingAccent: 'growth stories.',
      subtitle: 'Real client partnerships across 10+ countries worldwide.',
      ctaLabel: 'See all ↗',
    },
    process: {
      headingPlain: 'From Strategy to',
      headingAccent: 'Sustainable Growth.',
      subtitle: 'A clear, repeatable system turning strategy, brand craft, and performance into compounding revenue.',
      steps: [
        {
          stepLabel: 'Step 01',
          title: 'Discover',
          desc: 'Understand your business, audience, market, and objectives to identify key growth opportunities.',
          chips: ['Business', 'Audience', 'Market'],
        },
        {
          stepLabel: 'Step 02',
          title: 'Strategise',
          desc: 'Develop a clear strategy, brand direction, and user experience aligned with your business goals.',
          chips: ['Strategy', 'Brand', 'UX'],
        },
        {
          stepLabel: 'Step 03',
          title: 'Build',
          desc: 'Execute high-quality digital products and creative solutions, tested for performance and built to scale.',
          chips: ['Products', 'Creative', 'Performance'],
        },
        {
          stepLabel: 'Step 04',
          title: 'Grow',
          desc: 'Launch, analyse, and optimise continuously to drive traffic, conversions, and measurable ROI.',
          chips: ['Traffic', 'Conversions', 'ROI'],
        },
      ],
    },
    testimonials: {
      headingPlain: 'Trusted by',
      headingAccent: 'happy clients.',
      subtitle: 'Verified client reviews and long-term brand partnerships.',
      items: [
        {
          num: '01',
          company: 'Brand Partner',
          industry: 'Brand & Marketing',
          quote: 'onyt truly works on your brand and provides tailored solutions, all in one place. Krupa Dalal and her team gave me a truly professional service. Highly recommended.',
          author: 'Mayank Thakkar',
          role: '5 ★ Google Review',
          metricNum: '5.0 ★',
          metricLabel: 'Highly Recommended',
        },
        {
          num: '02',
          company: 'Creative Partner',
          industry: 'Digital Strategy',
          quote: 'Krupa and her team are excellent. Great support with digital marketing strategies and building strong brands. Highly recommend their services!',
          author: 'Shriya Beats',
          role: '5 ★ Google Review',
          metricNum: '5.0 ★',
          metricLabel: 'Verified Client',
        },
        {
          num: '03',
          company: 'Growth Partner',
          industry: 'Performance Marketing',
          quote: 'Krupa Dalal and team are highly professional, data driven and proactive in spotting growth opportunities. A reliable, result oriented digital marketing partner!',
          author: 'Jaya Pahlajani',
          role: '5 ★ Google Review',
          metricNum: '5.0 ★',
          metricLabel: 'Data-Driven ROI',
        },
        {
          num: '04',
          company: 'Brand Partner',
          industry: 'Creative Direction',
          quote: 'Wonderful experience. Creative ideas and a team worth working with.',
          author: 'Jinaay Shah (Jinay Chawala)',
          role: '5 ★ Google Review',
          metricNum: '5.0 ★',
          metricLabel: 'Creative Partner',
        },
        {
          num: '05',
          company: 'Social Partner',
          industry: 'Social & Product Growth',
          quote: 'Best service and experience from the onyt team. Experts I highly recommend for growing your product or social media.',
          author: 'Sandipa Thesiya',
          role: '5 ★ Google Review',
          metricNum: '5.0 ★',
          metricLabel: 'Highly Recommended',
        },
        {
          num: '06',
          company: 'Growth Partner',
          industry: 'Brand & Results',
          quote: 'The team is genuinely invested in real results. Clear communication, sharp strategy, and smooth execution from day one.',
          author: 'Rohan Mehta',
          role: '5 ★ Google Review',
          metricNum: '5.0 ★',
          metricLabel: 'Verified Client',
        },
      ],
    },
    faq: {
      headingPlain: 'Got questions? We have',
      headingAccent: 'clear answers.',
      subtitle: 'Transparent details on how we build, our sprint velocity, pricing models, and full IP ownership.',
      items: [
        {
          num: '01',
          q: 'What types of projects does onyt take on?',
          a: 'We partner with high-growth startups, scale-ups, and category-defining enterprises across performance marketing, brand identity systems, high-speed digital flagships (Next.js, React, Shopify Plus), and custom software application engineering.',
        },
        {
          num: '02',
          q: 'How does your sprint workflow and collaboration work?',
          a: 'We operate as an embedded senior extension of your team. You get direct access to dedicated strategists and engineers in a shared Slack channel, live Figma workstreams, and weekly production demos. Zero account management layers or bloated status meetings.',
        },
        {
          num: '03',
          q: 'What is your typical turnaround timeline?',
          a: 'Sprint engagements kick off within 48 hours of onboarding. Focused digital flagships, landing experiences, and brand overhauls typically ship in 2–4 weeks; complex platforms and compound performance media run in bi-weekly agile development cycles.',
        },
        {
          num: '04',
          q: 'Do we own 100% of the code, IP, and design assets?',
          a: 'Yes, completely and unconditionally. Upon milestone completion, all source code, Figma design systems, repositories, ad accounts, and analytics setups belong entirely to you with zero vendor lock-in or licensing fees.',
        },
        {
          num: '05',
          q: 'How do you approach performance marketing and ROI?',
          a: 'We treat media spend like capital allocation. Every creative test, conversion funnel, and paid media campaign is tied to blended CAC, ROAS, and customer LTV. You receive automated real-time telemetry dashboards tracking verified bottom-line growth.',
        },
        {
          num: '06',
          q: 'How is pricing structured?',
          a: 'We offer fixed-scope milestones for well-defined builds (flagship sites, rebrands, audits) and flexible monthly agile sprint retainers for ongoing media scaling, feature iteration, and continuous engineering. No hidden surprises or surprise change-orders.',
        },
      ],
    },
    cta: {
      headingPlain: 'Have a brand or product to grow?',
      headingAccent: 'Let’s talk.',
      availability: 'Now booking projects for Q1 2027',
      email: 'hello@onyt.in',
      phone1: '+91 90339 21032',
      phone2: '+91 77788 88017',
      instagramUrl: 'https://instagram.com',
      quickFormLabel: 'Or tell us what you need',
      fullFormLabel: 'Open full project inquiry form ↗',
    },
  },
  about: {
    hero: {
      line1: 'SIX YEARS IN.',
      line2: 'SHARPER THAN',
      accentWord: 'EVER.',
      description:
        'Onyt is a 360° brand growth partner that builds brands, gets them noticed and helps them scale. We bring strategy, design, marketing and technology together, so every part of your brand works in the same direction.',
      disciplines: ['BRANDING', 'DIGITAL MARKETING', 'WEBSITES & APPS', 'SCALING', 'CYBER SECURITY'],
    },
    reel: {
      eyebrow: 'Studio Showreel · 2026',
      title: 'Six years of craft in motion.',
      videoSrc: '/logomotion-pulse-1920x1080-2.mp4',
    },
    story: {
      word1: 'IDEAS',
      sub1: 'ARE NOTHING',
      sub2: 'UNTIL THEY',
      word2: 'MOVE.',
      creedLabel: 'THE WAY WE THINK',
      creedBody:
        "Pretty isn't enough. A great logo means little if nobody sees it. A busy campaign means little if it doesn't sell. We connect creativity with business sense, so every idea has a reason behind it and a goal in front of it.",
      quote:
        '“A brand today has to look good, show up online and turn attention into sales. onyt brings them together, with one team that takes responsibility for it.”',
      quoteAttribution: '— BUILT TO BRING IT ALL TOGETHER',
    },
    disciplines: {
      line1: 'FIVE',
      line2: 'STRENGTHS.',
      accentLine: 'ONE SHARP TEAM.',
      description:
        'Branding, digital marketing, websites & apps, scaling & CRO, and cyber security: everything your brand needs to stand out, sell, and stay protected.',
      knowMoreLabel: 'Know More →',
    },
    principles: {
      headingPlain: 'What we',
      headingAccent: 'stand for.',
      intro:
        'Five years of experience as Astronuts, one team from first idea to final launch, and plans shaped around your business instead of a template.',
      items: [
        {
          num: '01',
          title: 'ONE TEAM. ONE STANDARD.',
          desc: 'We handle strategy, creative and technology in-house so nothing gets diluted between handoffs.',
        },
        {
          num: '02',
          title: 'CRAFT WITH COMMERCIAL CLARITY.',
          desc: 'Every visual decision and line of code is tied to positioning, trust and measurable revenue.',
        },
        {
          num: '03',
          title: 'BUILT FOR SPEED & PRECISION.',
          desc: 'Lean senior execution without agency bloat—faster launches, sharper iterations.',
        },
        {
          num: '04',
          title: 'TRANSPARENT TELEMETRY.',
          desc: 'Clear reporting on ROAS, CAC, funnel drop-offs and search visibility from day one.',
        },
        {
          num: '05',
          title: 'LONG-TERM PARTNERSHIP.',
          desc: 'We stay close to the numbers after launch, compounding wins month after month.',
        },
      ],
    },
    presence: {
      headingPlain: 'Built in India.',
      headingAccent: 'Trusted globally.',
      subtitle: 'Partnering with ambitious brands across 10+ countries worldwide.',
      countries: ['India', 'UAE', 'UK', 'USA', 'Norway', 'Greece', 'Australia', 'Canada', 'Bahrain'],
    },
  },
  services: {
    hero: {
      line1: 'Ideas to',
      line2: 'Impact.',
      description: 'Strategy, creativity, technology and data — brought together to help your business grow sustainably.',
      ctaLabel: "Let's Talk",
      badgeText: 'Integrated Digital Capabilities',
    },
    showcase: {
      headingPlain: 'Everything your brand needs to',
      headingAccent: 'get noticed and grow.',
      subtitle: 'From your first logo to your next thousand customers, onyt brings design, marketing and technology under one roof.',
    },
    caseStudies: {
      headingPlain: 'Real Challenges.',
      headingAccent: 'Measurable Growth.',
      ctaLabel: 'Explore All Case Studies →',
    },
    finalCta: {
      headingPlain: 'Not Sure',
      headingAccent: 'What You Need?',
      description: "Tell us what you're trying to achieve. We'll help you see the opportunity and find the right way forward.",
      ctaLabel: "Let's Talk About Your Business →",
    },
  },
  industries: {
    hero: {
      headlineLine1: 'Built for the',
      headlineLine2: 'realities of',
      headlineAccent: 'your industry.',
      description:
        'Every market has its own buyers, buying cycles, and bottlenecks. We tailor brand, media, web, and CRO systems to how your customers actually decide.',
      ctaLabel: 'Explore Industries ↗',
    },
    grid: {
      headingPlain: 'Industries',
      headingAccent: 'we partner with.',
      subtitle: '16 sectors where we combine strategy, design, technology, and performance marketing.',
    },
    finalCta: {
      headingPlain: 'Ready to scale in',
      headingAccent: 'your market?',
      description: 'Share your industry and growth goals. We will map out a clear, practical plan tailored to your buyers.',
      ctaLabel: 'Start a Project ↗',
    },
  },
  caseStudies: {
    hero: {
      eyebrow: 'CASE STUDIES',
      titlePlain: 'Launches and',
      titleAccent: 'growth stories.',
      subtitle: 'Verified brand, performance, and digital engineering outcomes across 10+ global markets.',
      proofStats: [
        { value: '₹1,500Cr+', label: 'Client Revenue' },
        { value: '300+', label: 'Clients' },
        { value: '22x', label: 'Peak ROAS' },
        { value: '10+', label: 'Global Markets' },
      ],
    },
  },
  contact: {
    hero: {
      eyebrow: 'CONTACT',
      availability: 'NOW BOOKING Q1 2027',
      line1: 'BUILD WHAT',
      line2: 'MOVES',
      accentWord: 'MARKETS.',
      subtitle: 'Strategy, brand, engineering, and performance — aligned under one sharp team.',
      ctaLabel: 'Write a brief',
      email: 'hello@onyt.in',
      phone1: '+91 90339 21032',
      phone2: '+91 77788 88017',
    },
    form: {
      heading: 'Tell us about your project.',
      subtitle: 'Share a few details below and our senior team will respond within one working day.',
      submitLabel: 'Send project brief ↗',
      disciplines: ['Performance Marketing', 'Branding', 'Web & App Dev', 'Scaling & CRO', 'Cyber Security'],
    },
  },
  global: {
    footer: {
      tagline: 'Performance Marketing / Branding / Websites / Apps',
      location: 'India · Working worldwide',
      copyright: '© 2026 onyt. All rights reserved.',
      email: 'hello@onyt.in',
      phone1: '+91 90339 21032',
      phone2: '+91 77788 88017',
    },
    popup: {
      headingPlain: 'Tell us about',
      headingAccent: 'your project.',
      subtitle: "A few lines is enough — we'll reply with honest next steps.",
      serviceOptions: ['Branding', 'Web & App Development', 'Digital Marketing', 'Scaling & CRO', 'Cyber Security', 'Other'],
      submitLabel: 'Send message',
    },
  },
  serviceDetails: {
    'brand-identity': SERVICES_DETAIL_DATA['brand-identity'],
    'performance-marketing': SERVICES_DETAIL_DATA['performance-marketing'],
    'website-development': SERVICES_DETAIL_DATA['website-development'],
    'scaling-cro': SERVICES_DETAIL_DATA['scaling-cro'],
    'cyber-security': SERVICES_DETAIL_DATA['cyber-security'],
  },
  industryDetails: INDUSTRY_DETAILS_MAP,
};

export type SiteContentMap = typeof SITE_CONTENT_DEFAULTS;

const DOC_PREFIX = 'siteContent_';

function deepMerge<T>(defaults: T, overrides: any): T {
  if (!overrides || typeof overrides !== 'object') return defaults;
  if (Array.isArray(defaults)) {
    return (Array.isArray(overrides) ? overrides : defaults) as unknown as T;
  }
  const result: any = { ...defaults };
  for (const key of Object.keys(overrides)) {
    const val = overrides[key];
    if (val === undefined || val === null) continue;
    if (typeof val === 'object' && !Array.isArray(val) && typeof (defaults as any)[key] === 'object' && !Array.isArray((defaults as any)[key])) {
      result[key] = deepMerge((defaults as any)[key], val);
    } else {
      result[key] = val;
    }
  }
  return result;
}

const memoryCache = new Map<SitePageKey, { data: any; expiresAt: number }>();
const inFlightRequests = new Map<SitePageKey, Promise<any>>();
const CACHE_TTL = 30 * 1000;

export const siteContentService = {
  async getPageContent<K extends SitePageKey>(pageKey: K): Promise<SiteContentMap[K]> {
    const cached = memoryCache.get(pageKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }

    const existing = inFlightRequests.get(pageKey);
    if (existing) {
      return existing;
    }

    const defaults = SITE_CONTENT_DEFAULTS[pageKey];
    const req = (async () => {
      try {
        const ref = doc(db, 'settings', `${DOC_PREFIX}${pageKey}`);
        const snap = await Promise.race([
          getDoc(ref),
          new Promise<never>((_, reject) => setTimeout(() => reject(new Error('SiteContent timeout')), 8000)),
        ]);
        const saved = snap.exists() ? snap.data()?.content : null;
        const merged = deepMerge(defaults, saved);
        memoryCache.set(pageKey, { data: merged, expiresAt: Date.now() + CACHE_TTL });
        return merged;
      } catch {
        return defaults;
      } finally {
        inFlightRequests.delete(pageKey);
      }
    })();

    inFlightRequests.set(pageKey, req);
    return req;
  },

  async savePageContent<K extends SitePageKey>(pageKey: K, content: SiteContentMap[K]): Promise<void> {
    const ref = doc(db, 'settings', `${DOC_PREFIX}${pageKey}`);
    await setDoc(
      ref,
      {
        pageKey,
        content,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    memoryCache.set(pageKey, { data: content, expiresAt: Date.now() + CACHE_TTL });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('onyt:site-content-updated', { detail: { pageKey, content } }));
    }
  },

  async resetPageContent<K extends SitePageKey>(pageKey: K): Promise<SiteContentMap[K]> {
    const ref = doc(db, 'settings', `${DOC_PREFIX}${pageKey}`);
    await deleteDoc(ref).catch(() => {});
    const defaults = SITE_CONTENT_DEFAULTS[pageKey];
    memoryCache.set(pageKey, { data: defaults, expiresAt: Date.now() + CACHE_TTL });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('onyt:site-content-updated', { detail: { pageKey, content: defaults } }));
    }
    return defaults;
  },

  invalidateCache(pageKey?: SitePageKey) {
    if (pageKey) memoryCache.delete(pageKey);
    else memoryCache.clear();
  },
};
