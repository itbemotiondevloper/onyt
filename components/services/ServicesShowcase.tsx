'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '@/hooks/useSiteContent';

interface ServiceItem {
  num: string;
  title: string;
  category: string;
  href: string;
  tagline: string;
  metric: string;
  deliverables: string[];
}

const SERVICES_LIST: ServiceItem[] = [
  {
    num: '01',
    title: 'Branding',
    category: 'Look like the brand you want to be',
    href: '/services/brand-identity',
    tagline:
      'We create identities people remember and keep them consistent on screen, in print and on the street.',
    metric: 'Identity & Print',
    deliverables: [
      'Logo design',
      'Brand identity',
      'Brochures',
      'Hoardings',
      'Packaging',
      'Marketing collateral',
    ],
  },
  {
    num: '02',
    title: 'Digital Marketing',
    category: 'Reach the people who matter',
    href: '/services/performance-marketing',
    tagline:
      'We help you show up where your audience is searching and scrolling, with campaigns built around real business goals.',
    metric: 'Search & Social',
    deliverables: [
      'SEO',
      'Social media marketing',
      'Performance marketing',
      'Content creation',
    ],
  },
  {
    num: '03',
    title: 'Website & App Development',
    category: 'Built to look good and work hard',
    href: '/services/website-development',
    tagline:
      'We design and develop fast, easy to use websites and apps that turn visitors into customers.',
    metric: 'Web & Mobile',
    deliverables: [
      'Business websites',
      'Ecommerce stores',
      'Landing pages',
      'Mobile apps',
      'Web applications',
    ],
  },
  {
    num: '04',
    title: 'Scaling & CRO',
    category: 'Get more from the traffic you already have',
    href: '/services/scaling-cro',
    tagline:
      'We find where customers drop off, test what works and improve every step so your business can grow smarter.',
    metric: 'Conversion & Growth',
    deliverables: [
      'Conversion audits',
      'A/B testing',
      'Funnel optimisation',
      'Analytics',
      'Growth strategy',
    ],
  },
  {
    num: '05',
    title: 'Cyber Security',
    category: "Protect what you've built",
    href: '/services/cyber-security',
    tagline:
      'We find weak spots and help secure your website, data and systems before problems reach your business.',
    metric: 'Audits & Defense',
    deliverables: [
      'Security audits',
      'Vulnerability assessment',
      'Penetration testing',
      'Data protection',
      'Security monitoring',
      'Risk management',
    ],
  },
];

export default function ServicesShowcase() {
  const { data } = useSiteContent('services');
  const sc = data.showcase;
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SERVICES_LIST[activeIdx];

  return (
    <section
      id="services-showcase"
      className="relative w-full !py-10 sm:!py-20 !px-5 sm:!px-10 lg:!px-16 border-y border-[var(--ln)] bg-[var(--bg)]"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-6 sm:gap-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 border-b border-[var(--ln)] pb-4 sm:pb-6">
          <h2
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--fg)] leading-[0.98] max-w-2xl"
            style={{ fontFamily: 'var(--d)' }}
          >
            {sc.headingPlain}{' '}
            <span className="text-[var(--ac)]">{sc.headingAccent}</span>
          </h2>
          <p
            className="text-sm sm:text-base text-[var(--mut)] max-w-md leading-relaxed"
            style={{ fontFamily: 'var(--b)' }}
          >
            {sc.subtitle}
          </p>
        </div>

        {/* Interactive Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive Service Index */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
            {SERVICES_LIST.map((item, idx) => {
              const isAct = idx === activeIdx;
              return (
                <Link
                  key={item.num}
                  href={item.href}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`group w-full py-3.5 sm:py-5 px-2 sm:px-3 flex items-center justify-between gap-4 text-left transition-all cursor-pointer ${
                    isAct ? 'lg:bg-[var(--fg)]/[0.02]' : 'hover:bg-[var(--fg)]/[0.015]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold tracking-widest transition-colors ${
                        isAct ? 'text-[var(--ac)]' : 'text-[var(--mut)]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`text-lg sm:text-2xl font-bold tracking-tight transition-all truncate ${
                          isAct
                            ? 'text-[var(--fg)] lg:translate-x-1'
                            : 'text-[var(--fg)]/85 lg:text-[var(--mut)] group-hover:text-[var(--fg)]'
                        }`}
                        style={{ fontFamily: 'var(--d)' }}
                      >
                        {item.title}
                      </h3>
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--mut)] block mt-0.5">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                      isAct
                        ? 'lg:border-[var(--ac)] lg:bg-[var(--ac)] lg:text-white border-[var(--ln)] text-[var(--fg)]'
                        : 'border-[var(--ln)] text-[var(--mut)] group-hover:border-[var(--ac)] group-hover:text-[var(--ac)]'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Active Discipline Spotlight Panel (Desktop only) */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="h-full rounded-3xl border border-[var(--ln)] bg-[var(--cd)] p-6 sm:p-10 flex flex-col justify-between gap-7 shadow-xl">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ln)] pb-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] font-semibold">
                    {active.num} · {active.category}
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[var(--ln)] bg-[var(--bg)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)]">
                    {active.metric}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3
                    className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--fg)] leading-tight"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {active.title}
                  </h3>
                  <p
                    className="text-sm sm:text-base text-[var(--mut)] leading-relaxed"
                    style={{ fontFamily: 'var(--b)' }}
                  >
                    {active.tagline}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-1">
                  <span className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--mut)] block">
                    Core Deliverables
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {active.deliverables.map((del) => (
                      <span
                        key={del}
                        className="px-3.5 py-1.5 rounded-full border border-[var(--ln)] bg-[var(--bg)] text-xs text-[var(--fg)]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--ln)]">
                <Link href={active.href} className="btn">
                  <span>Explore {active.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" data-contact-popup="true" className="btn g">
                  <span>Discuss scope ↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
