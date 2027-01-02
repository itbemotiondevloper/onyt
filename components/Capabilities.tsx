'use client';

/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Link from 'next/link';
import { useSiteContent } from '@/hooks/useSiteContent';

interface Capability {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  href: string;
}

const CAPABILITIES: Capability[] = [
  {
    num: '01',
    title: 'Branding',
    desc: 'Building distinctive brand identities that communicate value, create recognition, and establish a strong market presence.',
    tags: [
      'Brand strategy & positioning',
      'Logo & visual identity',
      'Packaging design',
      'Brand Communication',
    ],
    href: '/services/brand-identity',
  },
  {
    num: '02',
    title: 'Digital Marketing',
    desc: 'Data-driven marketing strategies that build visibility, attract the right audience, and drive measurable business growth.',
    tags: [
      'Social Media Marketing',
      'Performance Marketing',
      'Google & Meta Ads',
      'Search Engine Optimisation (SEO)',
      'Email & CRM Marketing',
    ],
    href: '/services/performance-marketing',
  },
  {
    num: '03',
    title: 'Web & App Development',
    desc: 'Creating high-performance digital experiences that strengthen your online presence and turn visitors into customers.',
    tags: [
      'Website Design & Development',
      'UI/UX Design',
      'E-commerce development',
      'Custom web applications',
      'Website maintenance',
    ],
    href: '/services/website-development',
  },
  {
    num: '04',
    title: 'Scaling',
    desc: 'Optimising every stage of the customer journey to improve conversions, maximise performance, and accelerate sustainable growth.',
    tags: [
      'Conversion Rate Optimisation (CRO)',
      'Landing Page Optimisation',
      'Funnel Development',
      'Performance Analytics',
    ],
    href: '/services/scaling-cro',
  },
  {
    num: '05',
    title: 'Cyber security',
    desc: 'Protecting your digital infrastructure, business data, and online assets through proactive security solutions.',
    tags: [
      'Website Security Audits',
      'Vulnerability Assessment',
      'Penetration Testing',
      'Data & Infrastructure Protection',
      'Security Monitoring',
      'Risk Management',
    ],
    href: '/services/cyber-security',
  },
];

export default function Capabilities() {
  const { data } = useSiteContent('home');
  const cap = data.capabilities;
  const items = cap.items || CAPABILITIES;

  return (
    <section className="caps-sec" id="capabilities">
      <div className="rv" style={{ marginBottom: '32px' }}>
        <h2
          style={{
            fontFamily: 'var(--d)',
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            maxWidth: '920px',
          }}
        >
          {cap.headingPlain} <span style={{ color: 'var(--ac)' }}>{cap.headingAccent}</span> {cap.headingSuffix}
        </h2>
      </div>

      <div className="caps-list">
        {items.map((capItem) => (
          <Link
            key={capItem.num}
            href={capItem.href}
            className="caps-row"
            aria-label={`${capItem.title} services`}
          >
            <div className="caps-row-left">
              <span className="caps-num">{capItem.num}</span>
              <div className="caps-info">
                <h3>{capItem.title}</h3>
                <p>{capItem.desc}</p>
              </div>
            </div>

            <div className="caps-tags">
              {capItem.tags.map((tag, idx) => (
                <span key={idx} className="caps-pill">{tag}</span>
              ))}
            </div>

            <div className="caps-action">
              <div className="caps-arrow">
                <span>↗</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Studio Telemetry & Impact Strip */}
      <div className="caps-strip">
        <div className="caps-strip-top">
          <div className="strip-live-badge">
            <span className="live-ping-dot"></span>
            <span>{cap.stripBadge}</span>
          </div>
          <div className="strip-status">
            <span>{cap.stripCountries}</span>
          </div>
        </div>

        <div className="caps-strip-grid">
          <div className="strip-col">
            <div className="strip-stat-row">
              <span className="strip-val">₹1,500 Cr+</span>
              <span className="strip-pill pill-accent">Impact</span>
            </div>
            <div className="strip-label">Revenue generated for clients</div>
            <div className="strip-sub">Compounding commercial returns</div>
          </div>

          <div className="strip-col">
            <div className="strip-stat-row">
              <span className="strip-val">4.5 / 5</span>
              <span className="strip-pill pill-green">Verified</span>
            </div>
            <div className="strip-label">Reviews on Internshala</div>
            <div className="strip-sub">Client &amp; team satisfaction</div>
          </div>

          <div className="strip-col">
            <div className="strip-stat-row">
              <span className="strip-val">25+</span>
              <span className="strip-pill">In-House</span>
            </div>
            <div className="strip-label">Multidisciplinary team members</div>
            <div className="strip-sub">Strategists, designers &amp; engineers</div>
          </div>

          <div className="strip-col">
            <div className="strip-stat-row">
              <span className="strip-val">300+</span>
              <span className="strip-pill pill-green">Delivered</span>
            </div>
            <div className="strip-label">Brand flagships worked on</div>
            <div className="strip-sub">Across 9+ global markets</div>
          </div>
        </div>
      </div>
    </section>
  );
}
