'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ABOUT_PAGE_DATA } from './aboutData';

export default function AboutPartners() {
  const { partners } = ABOUT_PAGE_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTier, setActiveTier] = useState<number>(0);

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
        gsap.fromTo(
          '.partner-header',
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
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

  const activeProfile = partners.profiles[activeTier] || partners.profiles[0];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-16 border-b border-[var(--ln)] overflow-hidden bg-[var(--bg)]"
      aria-label="Partnership Philosophy"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-12">
        {/* Section Header */}
        <div className="partner-header border-b border-[var(--ln)] pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <h2
                className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[var(--fg)] uppercase leading-[0.96]"
                style={{ fontFamily: 'var(--d)' }}
              >
                {partners.headline.line1}
                <br />
                {partners.headline.line2}{' '}
                <span className="text-[#FF4D00]">{partners.headline.line3}</span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p
                className="font-body text-sm sm:text-base text-[var(--mut)] leading-relaxed"
                style={{ fontFamily: 'var(--b)' }}
              >
                {partners.subtext}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Partnership Profiles: Interactive Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Column: Group Tier Selectors */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
            {partners.profiles.map((p, idx) => {
              const isActive = activeTier === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveTier(idx)}
                  className={`w-full text-left px-6 py-5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                    isActive
                      ? 'bg-[#120e0c] border-[#FF4D00] shadow-[0_8px_28px_rgba(255,77,0,0.14)]'
                      : 'bg-[var(--cd)]/60 border-[var(--ln)] hover:border-[var(--ac)]/40 hover:bg-[var(--cd)]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-widest block mb-1.5 ${
                        isActive ? 'text-[var(--ac)]' : 'text-[var(--mut)]'
                      }`}
                    >
                      {p.tier}
                    </span>
                    <h3
                      className="font-display text-xl sm:text-2xl font-bold text-[var(--fg)] uppercase tracking-tight"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {p.label}
                    </h3>
                  </div>

                  <span
                    className={`w-3 h-3 rounded-full flex-shrink-0 transition-all ${
                      isActive
                        ? 'bg-[#FF4D00] shadow-[0_0_12px_rgba(255,77,0,0.8)]'
                        : 'border border-[var(--ln)] bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Strategic Scope */}
          <div className="lg:col-span-7 bg-[var(--cd)] border border-[var(--ln)] p-6 sm:p-8 lg:p-9 rounded-2xl flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ln)] pb-4 mb-5">
                <span className="font-mono text-xs text-[var(--ac)] uppercase tracking-wider font-semibold">
                  WHO WE EXCEL WITH
                </span>
                <span className="font-mono text-xs text-[var(--mut)] px-2.5 py-1 rounded-md bg-[var(--fg)]/[0.03] border border-[var(--ln)]">
                  {activeProfile.engagement}
                </span>
              </div>

              <p
                className="font-display text-xl sm:text-2xl font-semibold text-[var(--fg)] leading-snug"
                style={{ fontFamily: 'var(--d)' }}
              >
                {activeProfile.whoFor}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[var(--ln)]">
              <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--ln)]">
                <span className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--mut)] block mb-2">
                  CORE CONSTRAINT SOLVED
                </span>
                <p
                  className="font-body text-sm text-[var(--fg)]/80 leading-relaxed"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {activeProfile.challenge}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FF4D00]/[0.04] border border-[#FF4D00]/20">
                <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#FF4D00] block mb-2">
                  OUR STUDIO APPROACH
                </span>
                <p
                  className="font-body text-sm text-[var(--fg)]/90 leading-relaxed"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {activeProfile.approach}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
