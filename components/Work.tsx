/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

const STORIES = [
  {
    num: '01',
    slug: 'hornback',
    name: 'Hornback',
    meta: 'Performance Marketing · 22x ROAS · ₹18L Revenue',
    desc: 'Scaling e-bike sales from ₹6.5L to ₹18L while increasing ROAS from 6.5x to 22x in six months.',
    img: '/svc-performance.jpg',
    art: 'a1',
  },
  {
    num: '02',
    slug: 'nexus-360-brand-marketing',
    name: 'Nexus',
    meta: '360° Brand Marketing · Raveena Tandon Campaign',
    desc: 'One brand campaign from social media, shoots, and ads to hoardings and posters across touchpoints.',
    img: '/brand.jpg',
    art: 'a2',
  },
  {
    num: '03',
    slug: 'raisin-social-media-content',
    name: 'Raisin',
    meta: 'Social Media & Content · Wedding & Festive Reels',
    desc: "Showcasing women's ethnic and fusion collections through curated shoots, planning, and creative reels.",
    img: '/svc-content.jpg',
    art: 'a3',
  },
  {
    num: '04',
    slug: 'aqentiss-website-performance-cro',
    name: 'Aqentiss',
    meta: 'Website & CRO · +53% Traffic · +40% Leads',
    desc: 'UI revamp, web development, and 4 months of CRO turning website visits into 27% lower CPL leads.',
    img: '/svc-web.jpg',
    art: 'a4',
  },
  {
    num: '05',
    slug: 'wandertrust-social-media-growth',
    name: 'WanderTrust',
    meta: 'Social Media Growth · 10M+ Views · 22K+ Followers',
    desc: 'Turning travel content into an engaged community with 1.5 years of organic growth & zero paid promos.',
    img: '/story.jpg',
    art: 'a5',
  },
  {
    num: '06',
    slug: 'desire-beverages-brand-social-growth',
    name: 'Desire Beverages',
    meta: 'Brand & Social Growth · 12+ Cafés · 4 Cities',
    desc: 'Building a multi-city café brand through 360° integrated online and offline marketing over 4.5+ years.',
    img: '/abouthero.jpeg',
    art: 'a1',
  },
  {
    num: '07',
    slug: 'petkonnect-performance-social-growth',
    name: 'PetKonnect',
    meta: 'Performance & Social · ₹9.32L Revenue · 3.52x Peak ROAS',
    desc: 'Driving e-commerce revenue and growing a 24K+ Instagram pet-owner community in a competitive market.',
    img: '/cs-photo.jpg',
    art: 'a2',
  },
  {
    num: '08',
    slug: 'parvati-ethnics-international-growth',
    name: 'Parvati Ethnics',
    meta: 'International Growth · 11M+ Reach · 10+ Export Countries',
    desc: 'Taking an Indian ethnic wear brand global with 1,800+ qualified leads and expansion into USA & UK.',
    img: '/svc-dev.jpg',
    art: 'a3',
  },
  {
    num: '09',
    slug: 'takeboost-conversion-rate-optimisation',
    name: 'TakeBoost',
    meta: 'Conversion Rate Optimisation · +63% CVR · -26% Cart Drop',
    desc: '8 months of CRO, UX, and checkout funnel optimisation lifting checkout completion to 53%.',
    img: '/svc-seo.jpg',
    art: 'a4',
  },
];

export default function Work() {
  return (
    <>
      <section id="work" className="wp" style={{ padding: '0' }}>
        <div className="ws">
          <div className="hd rv">
            <div>
              <h2>
                Launches and <span style={{ color: 'var(--ac)' }}>growth stories.</span>
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '14px' }}>
              <p>
                Real client partnerships across 10+ countries worldwide.
              </p>
              <Link href="/case-studies" className="btn">
                See all ↗
              </Link>
            </div>
          </div>
          <div className="wt" id="wt">
            {STORIES.slice(0, 4).map((s) => (
              <Link key={s.slug} href={`/case-studies/${s.slug}`} className="hc" data-v="View">
                <div className={`art ${s.art}`}></div>
                <img alt={s.name} src={s.img} />
                <span className="no">{s.num}</span>
                <div className="cp">
                  <div style={{ maxWidth: '92%' }}>
                    <small>{s.meta}</small>
                    <h3>{s.name}</h3>
                    <p style={{ fontSize: '12.5px', opacity: 0.85, marginTop: '6px', lineHeight: 1.4 }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
