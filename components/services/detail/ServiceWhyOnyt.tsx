'use client';

import React, { useEffect, useRef } from 'react';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceWhyOnytProps {
  data: ServiceDetailData;
}

export default function ServiceWhyOnyt({ data }: ServiceWhyOnytProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const diffs = data.differentiators;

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

      if (!isMounted || !sectionRef.current) return;

      ctx = gsap.context(() => {
        // Staggered architectural statement entrance
        gsap.fromTo(
          '.why-statement-band',
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Architectural divider horizontal draw
        gsap.fromTo(
          '.why-divider-line',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            stagger: 0.15,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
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
      id="service-why-onyt"
      className="relative w-full h-auto min-h-screen lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1050px] flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16 lg:py-0 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="The ONYT Advantage"
    >
      {/* Ambient Radial Depth Glow */}
      <div className="absolute top-1/2 left-[15%] -translate-y-1/2 w-[600px] h-[450px] bg-[#FF4D00]/[0.025] blur-[160px] rounded-full pointer-events-none z-0" />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-between my-auto space-y-10 sm:space-y-12">
        
        {/* Section Top Header (Full Width) */}
        <div className="w-full flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
            <span>THE ONYT ADVANTAGE</span>
          </div>
          <span className="font-mono text-xs text-white/40 uppercase tracking-wider hidden sm:block">
            ARCHITECTURAL DIFFERENTIATORS
          </span>
        </div>

        {/* =========================================================================
            3 ASYMMETRICAL EDITORIAL STATEMENTS WITH VARIABLE SCALE & RHYTHM
            ========================================================================= */}
        <div className="w-full space-y-8 sm:space-y-10 lg:space-y-12">
          
          {/* Statement 01: Prominent Left Aligned */}
          {diffs[0] && (
            <div className="why-statement-band flex flex-col space-y-3">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <h3
                  className="font-display text-3xl sm:text-4xl lg:text-[3.2vw] xl:text-[3.6rem] font-bold text-[#F2EDE6] uppercase tracking-tight leading-[0.94]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  <span className="font-mono text-sm text-[#FF4D00] block mb-1">01 //</span>
                  {diffs[0].title}
                </h3>
                <p
                  className="font-body text-sm sm:text-base text-white/65 leading-relaxed max-w-md font-light"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {diffs[0].description}
                </p>
              </div>
              <div className="why-divider-line w-full h-[1px] bg-white/10 origin-left" />
            </div>
          )}

          {/* Statement 02: Offset Center-Right Aligned with Orange Accent */}
          {diffs[1] && (
            <div className="why-statement-band flex flex-col space-y-3 lg:pl-16">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <h3
                  className="font-display text-3xl sm:text-4xl lg:text-[3.2vw] xl:text-[3.6rem] font-bold text-[#FF4D00] uppercase tracking-tight leading-[0.94]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  <span className="font-mono text-sm text-white/50 block mb-1">02 //</span>
                  {diffs[1].title}
                </h3>
                <p
                  className="font-body text-sm sm:text-base text-white/75 leading-relaxed max-w-md font-light"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {diffs[1].description}
                </p>
              </div>
              <div className="why-divider-line w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF4D00]/40 to-transparent origin-left" />
            </div>
          )}

          {/* Statement 03: Grounded Left-to-Center */}
          {diffs[2] && (
            <div className="why-statement-band flex flex-col space-y-3">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <h3
                  className="font-display text-3xl sm:text-4xl lg:text-[3.2vw] xl:text-[3.6rem] font-bold text-[#F2EDE6] uppercase tracking-tight leading-[0.94]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  <span className="font-mono text-sm text-[#FF4D00] block mb-1">03 //</span>
                  {diffs[2].title}
                </h3>
                <p
                  className="font-body text-sm sm:text-base text-white/65 leading-relaxed max-w-md font-light"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {diffs[2].description}
                </p>
              </div>
              <div className="why-divider-line w-full h-[1px] bg-white/10 origin-left" />
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
