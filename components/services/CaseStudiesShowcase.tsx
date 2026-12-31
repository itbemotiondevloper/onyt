'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FadeReveal } from './RevealText';

interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  metric: string;
  excerpt: string;
  featuredImage: string;
  tag: string;
}

const DEFAULT_CASES: CaseStudy[] = [
  {
    id: 'hornback',
    slug: 'hornback',
    title: 'Scaling e-bike sales from ₹6.5L to ₹18L in six months',
    client: 'Hornback',
    metric: '22x ROAS Achieved',
    excerpt:
      'Strategic Meta performance campaigns for the Shark Tank India featured e-bike brand, cutting ad spend by 17%.',
    featuredImage: '/Hornback case study cover-3.png',
    tag: 'Performance Marketing',
  },
  {
    id: 'aqentiss',
    slug: 'aqentiss-website-performance-cro',
    title: 'Turning website visits into qualified B2B software leads',
    client: 'Aqentiss',
    metric: '+53% Traffic · +40% Leads',
    excerpt:
      'UI revamp, custom web development, and 4 months of CRO lifting engagement by 62% and lowering CPL by 27%.',
    featuredImage: '/Aqentiss_cover.png',
    tag: 'Website & CRO',
  },
];

export default function CaseStudiesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const primaryImgRef = useRef<HTMLDivElement>(null);
  const [studies] = useState<CaseStudy[]>(DEFAULT_CASES);

  // Image mask reveal on entry (Directive #7)
  useEffect(() => {
    const run = async () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (!primaryImgRef.current || !sectionRef.current) return;

      gsap.fromTo(
        primaryImgRef.current,
        { clipPath: 'inset(0 0 100% 0)', scale: 1.06 },
        {
          clipPath: 'inset(0 0 0% 0)',
          scale: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    };

    run();
  }, []);

  const primaryCase = studies[0] || DEFAULT_CASES[0];
  const secondaryCase = studies[1] || DEFAULT_CASES[1];

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      className="w-full bg-[var(--bg)] text-[var(--fg)] !py-12 sm:!py-16 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center border-b border-[var(--ln)] overflow-hidden"
      aria-label="Case Studies"
    >
      <div className="max-w-[1440px] w-full !mx-auto px-6 sm:px-10 lg:px-16 flex flex-col gap-8 sm:gap-10">
        
        {/* Header */}
        <FadeReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2
            className="font-bold text-[var(--fg)] leading-[0.95] tracking-[-0.04em]"
            style={{
              fontSize: 'clamp(34px, 4.2vw, 62px)',
              fontFamily: 'var(--d)',
            }}
          >
            Real Challenges.<br />
            <span className="text-[var(--ac)]">Measurable Growth.</span>
          </h2>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--fg)] hover:text-[var(--ac)] transition-colors duration-200"
            style={{ fontFamily: 'var(--b)' }}
          >
            Explore All Case Studies →
          </Link>
        </FadeReveal>

        {/* Equal 2-Column Case Study Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {[primaryCase, secondaryCase].map((item, idx) => (
            <FadeReveal key={item.id || idx} delay={idx === 0 ? 0.1 : 0.2} className="flex">
              <Link
                href={item.slug ? `/case-studies/${item.slug}` : '/case-studies'}
                data-cursor
                data-cursor-label="VIEW"
                className="group relative w-full rounded-2xl overflow-hidden bg-[var(--cd)] border border-[var(--ln)] flex flex-col shadow-md hover:border-[var(--ac)]/50 transition-colors"
              >
                <div
                  ref={idx === 0 ? primaryImgRef : undefined}
                  className="relative w-full aspect-[16/9] bg-[#0c0a08] overflow-hidden border-b border-[var(--ln)]"
                >
                  <Image
                    src={item.featuredImage}
                    alt={item.title}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 right-3 z-10 text-[11px] font-mono font-semibold text-white/80 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                    0{idx + 1} / 02
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col items-start gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10.5px] font-bold text-[var(--mut)] uppercase tracking-widest px-3 py-1 rounded-full border border-[var(--ln)] bg-[var(--bg)]">
                        {item.tag}
                      </span>
                      <span className="inline-block bg-[var(--ac)] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                        {item.metric}
                      </span>
                    </div>

                    <h3
                      className="text-[var(--fg)] font-bold leading-[1.15] tracking-tight text-[21px] sm:text-[25px] line-clamp-2"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="text-[var(--mut)] text-[13.5px] sm:text-[14px] leading-relaxed line-clamp-2"
                      style={{ fontFamily: 'var(--b)' }}
                    >
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-[var(--fg)] text-[13px] font-semibold group-hover:text-[var(--ac)] transition-colors duration-200 pt-2 border-t border-[var(--ln)]">
                    Explore Case Study
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            </FadeReveal>
          ))}
        </div>

      </div>
    </section>
  );
}

