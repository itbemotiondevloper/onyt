export interface IndustryGridItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  shortDesc: string;
  tags?: string[];
  image?: string;
  ctaText?: string;
}

export interface IndustryStatItem {
  number: string;
  label: string;
  value?: number;
  suffix?: string;
}

export interface IndustryProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface IndustryCaseStudy {
  id: string;
  number: string;
  industryTag: string;
  title: string;
  summary: string;
  resultMetric?: string;
  image?: string;
  link: string;
  variant?: 'shard' | 'arcs';
  isPrimary?: boolean;
}

export interface IndustryFAQ {
  question: string;
  answer: string;
}

export interface IndustryTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  imageOverlayTitle?: string[];
  image?: string;
}

export interface IndustriesPageContent {
  hero: {
    eyebrow: string;
    headline: {
      line1: string;
      line2: string;
      line3: string;
      highlight: string;
    };
    headlineLines?: string[];
    body: string;
    ctaText: string;
    ctaHref: string;
    annotationLines?: string[];
    image?: string;
    kpis: {
      number: string;
      label: string;
    }[];
  };
  ticker: {
    prefix: string;
    items: string[];
  };
  grid: {
    eyebrow: string;
    heading: string;
    titleLines?: string[];
    subhead?: string;
    items: IndustryGridItem[];
  };
  process: {
    eyebrow: string;
    title: {
      prefix: string;
      highlight: string;
    };
    steps: IndustryProcessStep[];
  };
  stats: {
    eyebrow: string;
    titleLines?: string[];
    subhead?: string;
    items: IndustryStatItem[];
  };
  caseStudies: {
    eyebrow: string;
    title: string;
    highlightWord: string;
    ctaText: string;
    ctaHref: string;
    items: IndustryCaseStudy[];
  };
  faq: {
    eyebrow: string;
    title: string;
    highlightWord: string;
    titleLines?: string[];
    subhead?: string;
    ctaText: string;
    ctaHref: string;
    items: IndustryFAQ[];
    testimonial: IndustryTestimonial;
  };
  testimonial?: {
    eyebrow: string;
    item: IndustryTestimonial;
  };
  finalCta: {
    eyebrow?: string;
    title: string;
    titleLines?: string[];
    body?: string;
    ctaText: string;
    ctaHref: string;
    primaryCtaText?: string;
    primaryCtaHref?: string;
    secondaryCtaText?: string;
    secondaryCtaHref?: string;
    annotationLines?: string[];
    image?: string;
  };
}

export const INDUSTRIES_PAGE_DATA: IndustriesPageContent = {
  hero: {
    eyebrow: "INDUSTRIES",
    headline: {
      line1: "Industry",
      line2: "expertise",
      line3: "that scales",
      highlight: "brands."
    },
    headlineLines: [
      "Industry expertise",
      "that scales brands."
    ],
    body: "We combine industry understanding with creative, performance and technology to solve real business challenges and drive measurable growth.",
    ctaText: "Explore Industries ↘",
    ctaHref: "#explorer",
    kpis: [
      { number: "16", label: "Industries" },
      { number: "250+", label: "Projects" },
      { number: "3.5×", label: "Avg. growth" }
    ]
  },
  ticker: {
    prefix: "onyt WORKS WITH —",
    items: [
      "STARTUPS & SAAS",
      "CREATORS & MEDIA",
      "B2B COMMERCE",
      "TEXTILE & APPAREL",
      "PROFESSIONAL SERVICES",
      "ENERGY & SOLAR",
      "MANUFACTURING",
      "BEAUTY & WELLNESS",
      "RETAIL & E-COMMERCE",
      "REAL ESTATE & CONSTRUCTION",
      "EDUCATION",
      "HEALTHCARE & CLINICS",
      "D2C & RETAIL BRANDS",
      "LOGISTICS & TRANSPORT",
      "DIAMONDS & JEWELLERY",
      "AGRICULTURE & FOOD"
    ]
  },
  grid: {
    eyebrow: "///",
    heading: "Sectors we drive forward.",
    titleLines: [
      "Sectors we drive",
      "forward."
    ],
    subhead: "Deep domain execution across specialized verticals where digital velocity delivers outsized market share.",
    items: [
      {
        id: "startups-saas",
        number: "01",
        title: "Startups & SaaS",
        slug: "startups-saas",
        shortDesc: "Technical leadership, product engineering and flexible teams for founders building software products.",
        tags: ["Product Engineering", "Tech Leadership", "Scale"],
        image: "/industries/startups-saas.jpg"
      },
      {
        id: "creators-media",
        number: "02",
        title: "Creators & Media",
        slug: "creators-media",
        shortDesc: "Websites, portfolios, content platforms and audience tools for authors, filmmakers, publishers and media businesses.",
        tags: ["Portfolios", "Content Platforms", "Audience"],
        image: "/industries/creators-media.jpg"
      },
      {
        id: "b2b-marketplaces-distribution",
        number: "03",
        title: "B2B Commerce",
        slug: "b2b-marketplaces-distribution",
        shortDesc: "Marketplaces, dealer portals and ordering platforms that connect manufacturers, distributors and buyers.",
        tags: ["Dealer Portals", "Live Catalogs", "Ordering"],
        image: "/svc-dev.jpg"
      },
      {
        id: "textile-apparel",
        number: "04",
        title: "Textile & Apparel",
        slug: "textile-apparel",
        shortDesc: "Production tracking, order management and inventory visibility for textile and apparel businesses.",
        tags: ["Production", "Inventory", "Job Work"],
        image: "/brand.jpg"
      },
      {
        id: "professional-services",
        number: "05",
        title: "Professional Services",
        slug: "professional-services",
        shortDesc: "Client portals, document workflows and project tracking for accounting, legal, consulting and agency teams.",
        tags: ["Client Portals", "Workflows", "Tracking"],
        image: "/industries/professional-services.jpg"
      },
      {
        id: "energy-solar",
        number: "06",
        title: "Energy & Solar",
        slug: "energy-solar",
        shortDesc: "Lead tracking, quotations, project management and customer visibility for solar and energy businesses.",
        tags: ["Lead Capture", "Quotations", "Operations"],
        image: "/industries/energy-solar.jpg"
      },
      {
        id: "manufacturing-industrial",
        number: "07",
        title: "Manufacturing",
        slug: "manufacturing-industrial",
        shortDesc: "Production planning, inventory, quality and dispatch systems for manufacturers and industrial businesses.",
        tags: ["Planning", "Inventory", "Dispatch"],
        image: "/cta-clear-direction.jpg"
      },
      {
        id: "beauty-skincare-wellness",
        number: "08",
        title: "Beauty & Wellness",
        slug: "beauty-skincare-wellness",
        shortDesc: "Online stores, subscriptions and customer journeys for skincare, beauty and wellness brands.",
        tags: ["E-Commerce", "Subscriptions", "Retention"],
        image: "/svc-web.jpg"
      },
      {
        id: "retail-ecommerce",
        number: "09",
        title: "Retail & E-commerce",
        slug: "retail-ecommerce",
        shortDesc: "Online stores, inventory sync and customer journeys for retailers, brands and wholesalers.",
        tags: ["Omnichannel", "Inventory Sync", "CRO"],
        image: "/industries/retail-ecommerce.jpg"
      },
      {
        id: "real-estate-construction",
        number: "10",
        title: "Real Estate & Construction",
        slug: "real-estate-construction",
        shortDesc: "Lead management, unit inventory, site progress and payment tracking for developers, builders and brokers.",
        tags: ["Lead Engines", "Unit Inventory", "Tracking"],
        image: "/svc-web.jpg"
      },
      {
        id: "education",
        number: "11",
        title: "Education",
        slug: "education",
        shortDesc: "Admissions, fees, attendance and parent communication for schools, colleges and coaching institutes.",
        tags: ["Admissions", "Portals", "Enrollment"],
        image: "/cs-photo.jpg"
      },
      {
        id: "healthcare-clinics",
        number: "12",
        title: "Healthcare & Clinics",
        slug: "healthcare-clinics",
        shortDesc: "Appointment booking, patient communication and clinic operations for clinics, diagnostic centres and wellness practices.",
        tags: ["Booking", "Patient UX", "Operations"],
        image: "/svc-seo.jpg"
      },
      {
        id: "d2c-retail-brands",
        number: "13",
        title: "D2C & Retail Brands",
        slug: "d2c-retail-brands",
        shortDesc: "Online stores, inventory sync and customer journeys for direct-to-consumer brands, retailers and wholesalers.",
        tags: ["Brand Story", "CRO", "Performance"],
        image: "/industries/d2c-retail-brands.jpg"
      },
      {
        id: "logistics-transport",
        number: "14",
        title: "Logistics & Transport",
        slug: "logistics-transport",
        shortDesc: "Shipment tracking, fleet and driver coordination and customer visibility for transporters and logistics businesses.",
        tags: ["Fleet Tracking", "Dispatch", "Visibility"],
        image: "/industries/logistics-transport.jpg"
      },
      {
        id: "diamonds-jewellery",
        number: "15",
        title: "Diamonds & Jewellery",
        slug: "diamonds-jewellery",
        shortDesc: "Stone and parcel tracking, manufacturing visibility, trading tools and online catalogues for diamond and jewellery businesses.",
        tags: ["Parcel Tracking", "Catalogues", "Yield"],
        image: "/svc-content.jpg"
      },
      {
        id: "agriculture-food-processing",
        number: "16",
        title: "Agriculture & Food Processing",
        slug: "agriculture-food-processing",
        shortDesc: "Procurement, processing, stock and dispatch systems for agri businesses, food processors and exporters.",
        tags: ["Procurement", "Traceability", "Export"],
        image: "/ai_driven_forecasting.jpg"
      }
    ]
  },
  process: {
    eyebrow: "THE onyt APPROACH",
    title: {
      prefix: "A cross-industry engine for",
      highlight: "measurable growth."
    },
    steps: [
      {
        number: "01",
        title: "Understand the industry",
        description: "Deep dive into sector regulations, buyer psychology, and competitive whitespace before writing code."
      },
      {
        number: "02",
        title: "Build a tailored strategy",
        description: "Architecting a unified digital flagship and customer acquisition engine engineered for your exact business model."
      },
      {
        number: "03",
        title: "Execute & scale",
        description: "High-velocity launch, measurement pipelines, and continuous optimization cycles that guarantee measurable ROI."
      }
    ]
  },
  stats: {
    eyebrow: "INDUSTRIES IN NUMBERS",
    titleLines: [
      "Real Businesses.",
      "Real Growth."
    ],
    subhead: "From emerging brands to established enterprises, we turn market complexity into measurable revenue growth.",
    items: [
      { number: "250+", label: "Projects delivered", value: 250, suffix: "+" },
      { number: "6+", label: "Industries served", value: 6, suffix: "+" },
      { number: "3.5×", label: "Avg. growth in leads", value: 3.5, suffix: "×" },
      { number: "95%", label: "Client satisfaction", value: 95, suffix: "%" }
    ]
  },
  caseStudies: {
    eyebrow: "FEATURED WORK",
    title: "Real results across",
    highlightWord: "industries.",
    ctaText: "Explore all case studies",
    ctaHref: "/case-studies",
    items: [
      {
        id: "cs-hornback",
        number: "01",
        industryTag: "D2C Mobility",
        title: "Hornback",
        summary: "Scaled e-bike sales from ₹6.5L to ₹18L in six months while lifting ROAS from 6.5x to 22x.",
        resultMetric: "22× ROAS",
        link: "/case-studies/hornback",
        variant: "shard"
      },
      {
        id: "cs-takeboost",
        number: "02",
        industryTag: "Health & Wellness",
        title: "TakeBoost",
        summary: "8 months of conversion rate optimisation and checkout UX engineering lifting CVR by 63%.",
        resultMetric: "+63% Conversion Rate",
        link: "/case-studies/takeboost-conversion-rate-optimisation",
        variant: "arcs"
      }
    ]
  },
  faq: {
    eyebrow: "FAQS",
    title: "Common questions about",
    highlightWord: "industries.",
    titleLines: [
      "Common questions about",
      "industries."
    ],
    subhead: "Quick answers to help you understand how we work across different industries.",
    ctaText: "Talk to our team",
    ctaHref: "/contact",
    items: [
      {
        question: "Which industries does onyt work with?",
        answer: "We specialize in high-growth, high-stakes verticals including E-Commerce, Healthcare, Real Estate, Manufacturing, SaaS & Technology, and Education."
      },
      {
        question: "Do you have experience in my specific industry?",
        answer: "Yes. Across 250+ delivered projects, our senior cross-functional team has executed flagships, growth marketing, and custom web applications for both regulated enterprise sectors and agile D2C brands."
      },
      {
        question: "How do you tailor your approach for different industries?",
        answer: "We conduct deep industry discovery into your sales cycles, buyer friction points, and customer lifetime value before proposing technology stacks or design directions."
      },
      {
        question: "Can you share relevant case studies for my industry?",
        answer: "Absolutely. We provide private walkthroughs and in-depth performance breakdowns for prospective partners during our initial discovery call."
      }
    ],
    testimonial: {
      quote: "A partner who truly understands our industry and growth goals.",
      author: "Marketing Head",
      role: "Marketing Head",
      company: "Real Estate Brand",
      avatar: "/founder.jpg",
      imageOverlayTitle: ["GREAT", "BUSINESSES", "GROW WITH", "GREAT", "PARTNERS."],
      image: "/hero-workspace.jpg"
    }
  },
  testimonial: {
    eyebrow: "06 — WHAT OUR CLIENTS SAY",
    item: {
      quote: "A partner who truly understands our industry and growth goals.",
      author: "Marketing Head",
      role: "Marketing Head",
      company: "Real Estate Brand",
      avatar: "/founder.jpg",
      imageOverlayTitle: ["GREAT", "BUSINESSES", "GROW WITH", "GREAT", "PARTNERS."],
      image: "/hero-workspace.jpg"
    }
  },
  finalCta: {
    title: "Let’s build industry-specific growth for your brand.",
    ctaText: "Let's Talk",
    ctaHref: "/contact",
    primaryCtaText: "Let's Talk",
    primaryCtaHref: "/contact"
  }
};
