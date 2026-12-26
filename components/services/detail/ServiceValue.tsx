'use client';

import React, { useEffect, useRef } from 'react';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceValueProps {
  data: ServiceDetailData;
}

export default function ServiceValue({ data }: ServiceValueProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const metricsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initAnimation = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      const ScrollTrigger = stModule.ScrollTrigger || stModule.default;

      if (!gsap || !ScrollTrigger) return;
      try {
        gsap.registerPlugin(ScrollTrigger);
      } catch {}

      if (!isMounted || !sectionRef.current || !pinContainerRef.current) return;

      ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;

        if (isDesktop) {
          // -------------------------------------------------------------
          // SIGNATURE 4-STAGE PINNED SCROLL SEQUENCE
          // Stage 1: Headline centered, huge.
          // Stage 2: Headline scales down & repositions upward; narrative enters.
          // Stage 3: 4 proof metrics enter around the typography in an editorial grid.
          // Stage 4: Resolved full-screen composition settles before release.
          // -------------------------------------------------------------
          const masterTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=200%',
              pin: pinContainerRef.current,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // STAGE 1 -> STAGE 2: Statement transformation & Narrative reveal
          masterTl
            .fromTo(
              headlineRef.current,
              { scale: 1.15, y: 40, opacity: 0.95 },
              { scale: 0.88, y: -45, opacity: 1, duration: 1, ease: 'power2.inOut' },
              0
            )
            .fromTo(
              narrativeRef.current,
              { opacity: 0, y: 50 },
              { opacity: 1, y: -15, duration: 0.9, ease: 'power2.out' },
              0.4
            );

          // STAGE 2 -> STAGE 3 & 4: Metrics Progressive Entry into Resolved Composition
          masterTl.fromTo(
            metricsGridRef.current,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
            0.9
          );

          if (metricsGridRef.current) {
            const metricItems = metricsGridRef.current.querySelectorAll('.metric-cell');
            masterTl.fromTo(
              metricItems,
              { opacity: 0, y: 35, scale: 0.92 },
              { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
              1.1
            );
          }
        } else {
          // Mobile: Clean viewport fade-in without locking
          gsap.fromTo(
            [headlineRef.current, narrativeRef.current, metricsGridRef.current],
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
              },
            }
          );
        }
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="service-value"
      className="relative w-full bg-[#070605] border-b border-white/[0.08]"
      aria-label="The Impact Statement"
    >
      {/* Pinned Stage Container (Desktop occupies exactly 1 screen) */}
      <div
        ref={pinContainerRef}
        className="w-full h-auto min-h-screen lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1050px] flex flex-col justify-center items-center px-6 sm:px-10 lg:px-16 py-16 lg:py-0 relative overflow-hidden"
      >
        {/* Ambient Subtle Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FF4D00]/[0.035] blur-[170px] rounded-full pointer-events-none z-0" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col items-center justify-center text-center">
          
          {/* =========================================================================
              STAGE 1 & 2: THE DOMINANT IMPACT STATEMENT (Centered Full-Width Typography)
              ========================================================================= */}
          <div className="w-full flex flex-col items-center justify-center will-change-transform">
            <h2
              ref={headlineRef}
              className="font-display text-[9vw] sm:text-[7.5vw] lg:text-[5.4vw] xl:text-[6.2rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.90] select-none text-center"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span>{data.valueHeadingWhite}</span>{' '}
              <span className="text-[#FF4D00] inline-block">{data.valueHeadingOrange}</span>
            </h2>

            {/* Supporting Editorial Statement */}
            <div
              ref={narrativeRef}
              className="mt-6 sm:mt-8 max-w-2xl mx-auto will-change-transform"
            >
              <p
                className="font-body text-base sm:text-lg lg:text-[1.2rem] text-white/75 leading-relaxed font-light"
                style={{ fontFamily: 'var(--b)' }}
              >
                {data.valueParagraph}
              </p>
            </div>
          </div>

          {/* =========================================================================
              STAGE 3 & 4: BALANCED EDITORIAL PROOF GRID (4 Distributed Pillars)
              ========================================================================= */}
          <div
            ref={metricsGridRef}
            className="w-full mt-10 sm:mt-14 lg:mt-16 pt-8 sm:pt-10 border-t border-white/10 will-change-transform"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
              {data.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="metric-cell flex flex-col items-center justify-center px-4 py-3 sm:py-0 text-center space-y-2 group"
                >
                  <span
                    className="font-display text-4xl sm:text-5xl lg:text-[3.2vw] xl:text-[3.8rem] font-bold text-[#F2EDE6] tracking-tight leading-none group-hover:text-[#FF4D00] transition-colors duration-300"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {metric.value}
                  </span>
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/50">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
