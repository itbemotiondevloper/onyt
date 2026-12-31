export interface ArticleData {
  slug: string;
  title: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  introText: string;
  secondaryIntro: string;
  tableOfContents: { id: string; title: string }[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bulletPoints?: string[];
  }[];
  mediaBlock?: {
    type: 'video' | 'image';
    src: string;
    caption: string;
  };
  similarSlugs: string[];
}

const DEFAULT_AUTHOR = {
  name: 'onyt Studio',
  role: 'Growth & Strategy Team',
  avatar: '/ONYT-06.png',
  bio: 'Bringing strategy, branding, marketing, and technology together under one roof.',
};

export const ARTICLES_DATA: Record<string, ArticleData> = {
  'hornback': {
    slug: 'hornback',
    title: 'Hornback — Scaling e-bike sales through performance marketing.',
    date: 'Case Study 01',
    category: 'Performance Marketing',
    image: '/Hornback case study cover-3.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'Hornback, an e-bike brand backed by Anand Mahindra and featured on Shark Tank India, partnered with Astronuts (now onyt) to scale sales through strategic Meta campaigns.',
    secondaryIntro:
      'From ₹6.5L to ₹18L in revenue, while increasing ROAS from 6.5x to 22x in six months.',
    tableOfContents: [
      { id: 'overview', title: 'Overview & Challenge' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Impact & Outcome' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Overview & Challenge',
        paragraphs: [
          'Hornback needed to convert strong brand awareness from Shark Tank India into profitable, repeatable direct-to-consumer e-bike sales.',
          'Through continuous optimisation of targeting, creatives, and ad performance, we drove stronger revenue while improving acquisition efficiency.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Verified six-month Meta performance outcomes:'],
        bulletPoints: [
          '22x ROAS achieved',
          '₹18L Revenue generated',
          '2.8x Revenue growth',
          '17% Reduction in ad spend',
        ],
      },
      {
        id: 'outcome',
        heading: 'Impact & Outcome',
        paragraphs: [
          'From ₹6.5L to ₹18L in revenue, while increasing ROAS from 6.5x to 22x in six months — proving that disciplined creative testing and audience refinement can scale high-ticket D2C products profitably.',
        ],
      },
    ],
    similarSlugs: ['petkonnect-performance-social-growth', 'parvati-ethnics-international-growth', 'aqentiss-website-performance-cro'],
  },

  'nexus-360-brand-marketing': {
    slug: 'nexus-360-brand-marketing',
    title: 'Nexus | 360° Brand Marketing — One brand campaign, from social media to hoardings.',
    date: 'Case Study 02',
    category: 'Brand Marketing',
    image: '/Nexus case study cover-2.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'Nexus partnered with onyt for online and offline marketing. From a campaign featuring Raveena Tandon to shoots, social media, ads, hoardings and posters, we supported the brand across key touchpoints.',
    secondaryIntro: 'One brand, one partner, online and offline.',
    tableOfContents: [
      { id: 'overview', title: '360° Campaign Scope' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Unified Execution' },
    ],
    sections: [
      {
        id: 'overview',
        heading: '360° Campaign Scope',
        paragraphs: [
          'Executing a celebrity-led brand campaign across both digital feeds and physical outdoor spaces requires tight creative consistency.',
          'onyt handled end-to-end production and campaign rollout so every hoarding, poster, reel, and ad carried the exact same brand energy.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Integrated online and offline deliverables:'],
        bulletPoints: [
          'Celebrity campaign with Raveena Tandon',
          'Shoots and social media content',
          'Advertising and offline marketing',
          'Hoarding and poster design',
        ],
      },
      {
        id: 'outcome',
        heading: 'Unified Execution',
        paragraphs: ['One brand, one partner, online and offline.'],
      },
    ],
    similarSlugs: ['desire-beverages-brand-social-growth', 'raisin-social-media-content', 'hornback'],
  },

  'raisin-social-media-content': {
    slug: 'raisin-social-media-content',
    title: 'Raisin | Social Media & Content Creation — Bringing everyday comfort and festive style to social.',
    date: 'Case Study 03',
    category: 'Social Media & Content',
    image: '/Raisin case study cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      "Raisin, a women's ethnic and fusion wear brand, partnered with onyt for social media and content. From content planning, including wedding themes, to shoots and creative reels, we showcased the collections in a stylish and relatable way.",
    secondaryIntro: 'From the outfit to the occasion, we turned collections into content.',
    tableOfContents: [
      { id: 'overview', title: 'Creative Approach' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Outcome' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Creative Approach',
        paragraphs: [
          'Ethnic and fusion fashion thrives on occasion-led storytelling. We structured seasonal and wedding-themed content calendars paired with curated shoots and trend-aware reels.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Core social and production deliverables:'],
        bulletPoints: [
          'Social media management',
          'Content planning, including wedding themes',
          'Brand and product shoots',
          'Creative reels',
        ],
      },
      {
        id: 'outcome',
        heading: 'Outcome',
        paragraphs: ['From the outfit to the occasion, we turned collections into content.'],
      },
    ],
    similarSlugs: ['nexus-360-brand-marketing', 'wandertrust-social-media-growth', 'parvati-ethnics-international-growth'],
  },

  'aqentiss-website-performance-cro': {
    slug: 'aqentiss-website-performance-cro',
    title: 'Aqentiss | Website Performance & Lead Generation — Turning website visits into business leads.',
    date: 'Case Study 04',
    category: 'Website & CRO',
    image: '/Aqentiss_cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'Aqentiss, an AI powered software development company, partnered with onyt to strengthen its website. Through a UI revamp, website development and CRO, we created a clearer experience that encourages visitors to engage and enquire.',
    secondaryIntro: 'From a refreshed interface to more leads, we built a website that works harder for the business.',
    tableOfContents: [
      { id: 'overview', title: 'UI Revamp & CRO' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Measurable Impact' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'UI Revamp & CRO',
        paragraphs: [
          'Complex AI and software capabilities often lose prospects when messaging and UX feel cluttered. We redesigned the interface, rebuilt the frontend for speed, and ran 4 months of structured CRO.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Verified website and lead generation gains:'],
        bulletPoints: [
          '53% growth in website traffic',
          '40% increase in lead generation',
          '62% improvement in engagement rate',
          '27% reduction in cost per lead',
          '4 months of CRO',
        ],
      },
      {
        id: 'outcome',
        heading: 'Measurable Impact',
        paragraphs: ['From a refreshed interface to more leads, we built a website that works harder for the business.'],
      },
    ],
    similarSlugs: ['takeboost-conversion-rate-optimisation', 'hornback', 'nexus-360-brand-marketing'],
  },

  'wandertrust-social-media-growth': {
    slug: 'wandertrust-social-media-growth',
    title: 'WanderTrust | Social Media Growth — Turning travel content into an engaged community.',
    date: 'Case Study 05',
    category: 'Social Media & Content',
    image: '/WanderTrust case study cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'WanderTrust partnered with Astronuts (now onyt) to strengthen its Instagram presence through relatable, trend-led reels and organic content strategies. By creating content that connected with travel enthusiasts, we built brand visibility, audience engagement, and consistent travel inquiries without paid promotions.',
    secondaryIntro:
      'From viral content to a growing travel community, we turned organic reach into meaningful brand growth and travel inquiries.',
    tableOfContents: [
      { id: 'overview', title: 'Organic Strategy' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Community Growth' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Organic Strategy',
        paragraphs: [
          'Instead of relying on boosted posts, we built an organic content engine centered on relatable travel hooks, timely reel formats, and strong visual storytelling.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['100% organic social growth metrics:'],
        bulletPoints: [
          '10M+ Views on top-performing reel',
          '22K+ Organic followers gained',
          '1.5 Years of consistent growth strategy',
          '0 Paid promotions',
        ],
      },
      {
        id: 'outcome',
        heading: 'Community Growth',
        paragraphs: [
          'From viral content to a growing travel community, we turned organic reach into meaningful brand growth and travel inquiries.',
        ],
      },
    ],
    similarSlugs: ['raisin-social-media-content', 'desire-beverages-brand-social-growth', 'petkonnect-performance-social-growth'],
  },

  'desire-beverages-brand-social-growth': {
    slug: 'desire-beverages-brand-social-growth',
    title: 'Desire Beverages | Brand & Social Media Growth — Building a multi-city café brand through integrated marketing.',
    date: 'Case Study 06',
    category: 'Brand Marketing',
    image: '/Desire_cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'For over 4.5 years, Astronuts (now onyt) has partnered with Desire Beverages to strengthen its brand presence across digital and offline channels. Through strategic social media management, trend-led content, contests, and on-ground activations, we’ve supported its expansion and audience engagement.',
    secondaryIntro:
      'From a strong local presence to a growing multi-city café network, we continue to build brand visibility, engagement, and lasting audience connections.',
    tableOfContents: [
      { id: 'overview', title: 'Long-Term Partnership' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Multi-City Expansion' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Long-Term Partnership',
        paragraphs: [
          'Scaling a café brand across cities requires both hyper-local footfall activations and consistent digital brand recall.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Multi-year brand expansion milestones:'],
        bulletPoints: [
          '12+ Cafés across locations',
          '4 Cities expanded into',
          '4.5+ Years Ongoing brand partnership',
          '360° Integrated online and offline marketing',
        ],
      },
      {
        id: 'outcome',
        heading: 'Multi-City Expansion',
        paragraphs: [
          'From a strong local presence to a growing multi-city café network, we continue to build brand visibility, engagement, and lasting audience connections.',
        ],
      },
    ],
    similarSlugs: ['nexus-360-brand-marketing', 'wandertrust-social-media-growth', 'raisin-social-media-content'],
  },

  'petkonnect-performance-social-growth': {
    slug: 'petkonnect-performance-social-growth',
    title: 'PetKonnect | Performance Marketing & Social Media Growth — Driving e-commerce revenue and building brand credibility.',
    date: 'Case Study 07',
    category: 'Performance Marketing',
    image: '/PetKonnect-case-study-cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'PetKonnect partnered with Astronuts (now onyt) to strengthen its position in the competitive pet care market. Through performance-led campaigns and social media growth strategies, we drove online sales, built an engaged pet-owner community, and strengthened brand trust.',
    secondaryIntro:
      'From performance-driven sales to stronger social credibility, we helped PetKonnect build a more visible and trusted digital presence.',
    tableOfContents: [
      { id: 'overview', title: 'Dual Growth Engine' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Outcome' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Dual Growth Engine',
        paragraphs: [
          'In pet care, parents buy from brands they trust. We paired conversion-focused paid media with community-building organic social content.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Verified performance and community metrics:'],
        bulletPoints: [
          '₹9.32L Revenue generated',
          '2.02x Overall ROAS',
          '3.52x Highest ROAS achieved',
          '24K Instagram followers',
          '₹4.62L Total ad spend',
        ],
      },
      {
        id: 'outcome',
        heading: 'Outcome',
        paragraphs: [
          'From performance-driven sales to stronger social credibility, we helped PetKonnect build a more visible and trusted digital presence.',
        ],
      },
    ],
    similarSlugs: ['hornback', 'takeboost-conversion-rate-optimisation', 'parvati-ethnics-international-growth'],
  },

  'parvati-ethnics-international-growth': {
    slug: 'parvati-ethnics-international-growth',
    title: 'Parvati Ethnics | International Growth & Performance Marketing — Taking an Indian ethnic wear brand to global markets.',
    date: 'Case Study 08',
    category: 'Performance Marketing',
    image: '/Parvati case study cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'Parvati Ethnics partnered with Astronuts (now onyt) to expand its international presence and generate export opportunities. Through integrated performance marketing, organic social media, and influencer collaborations, we strengthened global brand visibility and generated qualified business inquiries across international markets.',
    secondaryIntro:
      'In 1.5 years, we helped Parvati Ethnics build international visibility, generate business opportunities, and expand its export operations into markets including the USA and UK.',
    tableOfContents: [
      { id: 'overview', title: 'Global Expansion Strategy' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Export Growth' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Global Expansion Strategy',
        paragraphs: [
          'Breaking into international wholesale and export markets required targeted performance campaigns, creator collaborations, and consistent social proof.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['International reach and lead generation outcomes:'],
        bulletPoints: [
          '11M+ Audience reach',
          '1,800+ Qualified leads generated',
          '1,500+ Direct inquiries',
          '450+ Direct calls',
          '64% Social media follower growth',
          '10+ Countries entered for exports',
        ],
      },
      {
        id: 'outcome',
        heading: 'Export Growth',
        paragraphs: [
          'In 1.5 years, we helped Parvati Ethnics build international visibility, generate business opportunities, and expand its export operations into markets including the USA and UK.',
        ],
      },
    ],
    similarSlugs: ['hornback', 'raisin-social-media-content', 'petkonnect-performance-social-growth'],
  },

  'takeboost-conversion-rate-optimisation': {
    slug: 'takeboost-conversion-rate-optimisation',
    title: 'TakeBoost | Conversion Rate Optimisation — Turning more visitors into buyers.',
    date: 'Case Study 09',
    category: 'Website & CRO',
    image: '/TakeBoost-case-study-cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'TakeBoost, an immunity gummy vitamin brand, partnered with onyt to improve its online shopping experience. Through CRO, UX and purchase funnel optimisation, along with website development and improvements, we worked on making the journey from browsing to checkout smoother.',
    secondaryIntro: 'From first visit to final checkout, we made every step count.',
    tableOfContents: [
      { id: 'overview', title: 'Funnel & Checkout Optimization' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Conversion Lift' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Funnel & Checkout Optimization',
        paragraphs: [
          'Over 8 months of focused CRO, UX refinement, and storefront engineering, we removed checkout friction and improved buyer confidence at every step.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Verified 8-month CRO outcomes:'],
        bulletPoints: [
          '63% improvement in conversion rate',
          '67% checkout initiation rate',
          '26% reduction in cart abandonment',
          '53% checkout completion rate',
          '8 months of CRO',
        ],
      },
      {
        id: 'outcome',
        heading: 'Conversion Lift',
        paragraphs: ['From first visit to final checkout, we made every step count.'],
      },
    ],
    similarSlugs: ['aqentiss-website-performance-cro', 'hornback', 'petkonnect-performance-social-growth'],
  },

  'vedik-resort-social-media-lead-generation': {
    slug: 'vedik-resort-social-media-lead-generation',
    title: 'Vedik Resort | Social Media & Lead Generation — Where dream weddings find their venue.',
    date: 'Case Study 10',
    category: 'Social Media & Content',
    image: '/Vedik Resort case study cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'Vedik Resort, a luxury wedding venue, partnered with onyt to stand out in the wedding season. Through shoots, content creation and social media, we showcased the venue and turned attention into enquiries.',
    secondaryIntro: 'From first scroll to venue enquiry, we brought the wedding dream into view.',
    tableOfContents: [
      { id: 'overview', title: 'Wedding Season Showcase' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'Lead Generation Impact' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Wedding Season Showcase',
        paragraphs: [
          'Through curated venue shoots, wedding-season storytelling, and consistent social media management, we turned visual appeal into high-intent venue enquiries.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Key deliverables and lead generation results:'],
        bulletPoints: [
          'Venue shoots',
          'Content creation',
          'Social media management',
          'Wedding season focused storytelling',
          '3,200 wedding enquiries at just ₹12 each',
        ],
      },
      {
        id: 'outcome',
        heading: 'Lead Generation Impact',
        paragraphs: ['From first scroll to venue enquiry, we brought the wedding dream into view.'],
      },
    ],
    similarSlugs: ['raisin-social-media-content', 'wandertrust-social-media-growth', 'desire-beverages-brand-social-growth'],
  },

  'my-hues-performance-marketing': {
    slug: 'my-hues-performance-marketing',
    title: 'My Hues | Performance Marketing — Beauty that shines, ads that sell.',
    date: 'Case Study 11',
    category: 'Performance Marketing',
    image: '/My_Hues_cover.png',
    readTime: '3 min read',
    author: DEFAULT_AUTHOR,
    introText:
      'My Hues, a cosmetic brand, partnered with onyt to grow sales through paid advertising. In just one month, a focused performance marketing campaign turned a modest budget into strong revenue.',
    secondaryIntro: "Small budget, big returns: that's performance marketing done right.",
    tableOfContents: [
      { id: 'overview', title: 'Paid Advertising Strategy' },
      { id: 'highlights', title: 'Project Highlights' },
      { id: 'outcome', title: 'ROAS & Revenue' },
    ],
    sections: [
      {
        id: 'overview',
        heading: 'Paid Advertising Strategy',
        paragraphs: [
          'With tight audience targeting and high-converting cosmetic ad creatives, we maximised every rupee of ad spend within the very first month.',
        ],
      },
      {
        id: 'highlights',
        heading: 'Project Highlights',
        paragraphs: ['Verified 1-month campaign performance:'],
        bulletPoints: [
          '688% ROAS in just 1 month',
          '₹40.6K in sales generated',
          '₹5.9K total ad spend',
          'Nearly 7x return on every rupee',
        ],
      },
      {
        id: 'outcome',
        heading: 'ROAS & Revenue',
        paragraphs: ["Small budget, big returns: that's performance marketing done right."],
      },
    ],
    similarSlugs: ['hornback', 'petkonnect-performance-social-growth', 'parvati-ethnics-international-growth'],
  },
};
