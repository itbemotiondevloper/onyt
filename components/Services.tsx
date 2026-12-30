'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import Link from 'next/link';

interface Discipline {
  num: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  desc: string;
  deliverables: string[];
  metric: { val: string; label: string };
  href: string;
  renderGraphic: () => React.ReactNode;
}

const DISCIPLINES: Discipline[] = [
  {
    num: '01',
    category: 'BRAND ARCHITECTURE',
    title: 'Branding',
    shortTitle: 'Branding',
    tagline: 'Distinctive identities. Lasting impressions.',
    desc: 'Strategic brand identities and compelling visual languages that give businesses a distinct personality, build recognition, and create meaningful connections with their audience.',
    deliverables: ['Logo & Visual Identity Systems', 'Brand Strategy & Positioning', 'Brand Guidelines & Collateral'],
    metric: { val: '300+', label: 'Brand experiences' },
    href: '/services/brand-identity',
    renderGraphic: () => (
      <svg className="svc-vector" viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="120" cy="80" r="56" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
        <circle cx="120" cy="80" r="36" stroke="var(--ac)" strokeWidth="2" strokeOpacity="0.8" />
        <circle cx="156" cy="80" r="36" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="30" y1="80" x2="210" y2="80" stroke="currentColor" strokeOpacity="0.2" />
        <line x1="120" y1="16" x2="120" y2="144" stroke="currentColor" strokeOpacity="0.2" />
        <path d="M 106 102 L 120 54 L 134 102 Z" stroke="var(--fg)" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="111" y1="88" x2="129" y2="88" stroke="var(--ac)" strokeWidth="2" />
      </svg>
    ),
  },
  {
    num: '02',
    category: 'DIGITAL FLAGSHIPS',
    title: 'Web & App Development',
    shortTitle: 'Web & App Development',
    tagline: 'High-performance digital experiences.',
    desc: 'Modern, responsive websites and applications engineered to deliver seamless user experiences, communicate your brand effectively, and turn visitors into customers.',
    deliverables: ['UI/UX Experience Design', 'Custom Website Development', 'E-commerce & CMS Solutions', 'App development'],
    metric: { val: '99+', label: 'Lighthouse score' },
    href: '/services/website-development',
    renderGraphic: () => (
      <svg className="svc-vector" viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="24" width="184" height="116" rx="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <line x1="28" y1="46" x2="212" y2="46" stroke="currentColor" strokeOpacity="0.18" />
        <circle cx="42" cy="35" r="3" fill="var(--ac)" />
        <circle cx="52" cy="35" r="3" fill="currentColor" fillOpacity="0.25" />
        <circle cx="62" cy="35" r="3" fill="currentColor" fillOpacity="0.25" />
        <rect x="42" y="58" width="68" height="12" rx="3" fill="currentColor" fillOpacity="0.12" />
        <rect x="42" y="76" width="94" height="6" rx="2" fill="currentColor" fillOpacity="0.08" />
        <rect x="42" y="87" width="80" height="6" rx="2" fill="currentColor" fillOpacity="0.08" />
        <path d="M 172 70 L 186 84 L 172 98" stroke="var(--ac)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 154 70 L 140 84 L 154 98" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="166" y1="66" x2="160" y2="102" stroke="var(--ac)" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '03',
    category: 'GROWTH ENGINE',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    tagline: 'Strategic campaigns. Measurable impact.',
    desc: 'Data-led marketing campaigns that build brand visibility, attract the right audience, and turn attention into meaningful engagement across digital platforms.',
    deliverables: ['Social media marketing', 'Meta & Google ads', 'Content strategy & campaigns'],
    metric: { val: '22x', label: 'Peak ROAS achieved' },
    href: '/services/performance-marketing',
    renderGraphic: () => (
      <svg className="svc-vector" viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="20" y1="140" x2="220" y2="140" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        <line x1="20" y1="90" x2="220" y2="90" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        <line x1="20" y1="40" x2="220" y2="40" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        <line x1="70" y1="20" x2="70" y2="140" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        <line x1="150" y1="20" x2="150" y2="140" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        <path d="M 24 135 Q 80 125, 120 85 T 216 28 L 216 140 L 24 140 Z" fill="url(#perfGlow)" opacity="0.35" />
        <path d="M 24 135 Q 80 125, 120 85 T 216 28" stroke="var(--ac)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="216" cy="28" r="5" fill="var(--ac)" />
        <circle cx="216" cy="28" r="11" stroke="var(--ac)" strokeOpacity="0.4" strokeWidth="2" />
        <defs>
          <linearGradient id="perfGlow" x1="120" y1="28" x2="120" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--ac)" stopOpacity="0.4" />
            <stop offset="1" stopColor="var(--ac)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    num: '04',
    category: 'CRO & GROWTH',
    title: 'Scaling',
    shortTitle: 'Scaling',
    tagline: 'Optimising every step towards growth.',
    desc: 'A growth-focused approach combining conversion rate optimisation and performance strategies to improve customer journeys, maximise conversions, and drive sustainable business growth.',
    deliverables: ['Conversion Rate Optimisation', 'Funnel & Landing Page Optimisation', 'Growth Strategy & Performance Analytics'],
    metric: { val: '₹1,500Cr+', label: 'Client revenue driven' },
    href: '/services/scaling-cro',
    renderGraphic: () => (
      <svg className="svc-vector" viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="36" y="58" width="46" height="46" rx="8" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="158" y="32" width="46" height="40" rx="8" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="158" y="90" width="46" height="40" rx="8" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M 82 81 L 120 81 L 120 52 L 158 52" stroke="var(--ac)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 120 81 L 120 110 L 158 110" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="120" cy="81" r="3.5" fill="var(--ac)" />
        <circle cx="59" cy="81" r="7" stroke="var(--ac)" strokeWidth="2" />
        <circle cx="181" cy="52" r="4" fill="var(--ac)" fillOpacity="0.8" />
        <circle cx="181" cy="110" r="4" fill="currentColor" fillOpacity="0.3" />
      </svg>
    ),
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section id="services" className="svc-sec" aria-label="Our Services & Disciplines">
      {/* Sleek Clean Header */}
      <div className="svc-header rv">
        <h2 className="svc-heading">Four disciplines. <span style={{ color: 'var(--ac)' }}>One growth engine.</span></h2>
        <div className="svc-header-meta">
          <p>Use them together or on their own. Built to stand out and scale.</p>
          <Link href="/services" className="btn g svc-explore-btn">
            Explore all services ↗
          </Link>
        </div>
      </div>

      {/* The Single-Screen Architectural Console Matrix */}
      <div className="svc-matrix rv" role="tablist">
        {DISCIPLINES.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <div
              key={item.num}
              className={`svc-panel ${isActive ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              role="tab"
              aria-selected={isActive}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIdx(idx);
                }
              }}
            >
              {/* Collapsed State View (always horizontal, ultra-clean) */}
              <div className="svc-panel-collapsed">
                <div className="svc-col-top">
                  <span className="svc-col-num">{item.num}</span>
                  <span className="svc-col-dot" />
                </div>

                <div className="svc-col-mid">
                  <h3 className="svc-col-title">{item.shortTitle}</h3>
                  <span className="svc-col-tag">{item.category}</span>
                </div>

                <div className="svc-col-graphic">
                  {item.renderGraphic()}
                </div>

                <div className="svc-col-bottom">
                  <div className="svc-col-metric">
                    <span className="svc-col-val">{item.metric.val}</span>
                    <span className="svc-col-lbl">{item.metric.label}</span>
                  </div>
                  <div className="svc-col-expand-hint" aria-hidden="true">+</div>
                </div>
              </div>

              {/* Expanded State View (deep rich content, all details preserved) */}
              <div className="svc-panel-expanded">
                {/* Top Bar inside expanded panel */}
                <div className="svc-exp-top">
                  <div className="svc-exp-badge">
                    <span className="svc-exp-pulse" />
                    <span>{item.num} // {item.category}</span>
                  </div>
                  <div className="svc-exp-metric">
                    <span className="svc-exp-metric-val">{item.metric.val}</span>
                    <span className="svc-exp-metric-lbl">{item.metric.label}</span>
                  </div>
                </div>

                {/* Content Core */}
                <div className="svc-exp-content">
                  <div className="svc-exp-headline-group">
                    <h3 className="svc-exp-title">{item.title}</h3>
                    <p className="svc-exp-tagline">{item.tagline}</p>
                    <p className="svc-exp-desc">{item.desc}</p>
                  </div>

                  {/* Visual Artwork inside expanded */}
                  <div className="svc-exp-artwork" aria-hidden="true">
                    {item.renderGraphic()}
                  </div>
                </div>

                {/* Deliverables & CTA Bottom Row */}
                <div className="svc-exp-bottom">
                  <div className="svc-exp-deliverables">
                    <span className="svc-deliv-title">KEY DELIVERABLES</span>
                    <div className="svc-deliv-tags">
                      {item.deliverables.map((d, dIdx) => (
                        <span key={dIdx} className="svc-deliv-pill">
                          <span className="svc-deliv-dot" />
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link href={item.href} className="btn p svc-exp-cta">
                    Explore discipline ↗
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
