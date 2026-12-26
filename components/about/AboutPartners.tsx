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
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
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
      className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Partnership Philosophy"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="partner-header mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.98]">
                {partners.headline.line1}
                <br />
                {partners.headline.line2}{' '}
                <span className="text-[#FF4D00]">{partners.headline.line3}</span>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="font-body text-base text-white/60 leading-relaxed">
                {partners.subtext}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Partnership Profiles: Interactive Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-t border-white/10 pt-10 mb-16">
          {/* Left Column: Group Tier Selectors */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {partners.profiles.map((p, idx) => {
              const isActive = activeTier === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTier(idx)}
                  className={`text-left p-6 rounded-lg border transition-all duration-300 ${
                    isActive
                      ? 'bg-white/[0.04] border-[#FF4D00] shadow-[0_0_20px_rgba(255,77,0,0.15)]'
                      : 'bg-white/[0.01] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[11px] text-[#FF4D00] uppercase tracking-widest">
                      {p.tier}
                    </span>
                    <span className="font-mono text-xs text-white/40">
                      {isActive ? '●' : '○'}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F2EDE6] uppercase">
                    {p.label}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Strategic Scope */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 p-8 sm:p-10 rounded-xl relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <span className="font-mono text-xs text-[#FF4D00] uppercase tracking-wider font-semibold">
                WHO WE EXCEL WITH //
              </span>
              <span className="font-mono text-xs text-white/40">
                {activeProfile.engagement}
              </span>
            </div>

            <p className="font-display text-xl sm:text-2xl font-medium text-[#F2EDE6] mb-8 leading-snug">
              {activeProfile.whoFor}
            </p>

            <div className="space-y-6 border-t border-white/10 pt-6 font-body text-sm sm:text-base">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/40 block mb-1">
                  CORE CONSTRAINT SOLVED //
                </span>
                <p className="text-white/70">{activeProfile.challenge}</p>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#FF4D00] block mb-1">
                  OUR STUDIO APPROACH //
                </span>
                <p className="text-white/80">{activeProfile.approach}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trionn-Inspired Authentic "WHO WE ARE NOT FOR" Filter */}
        <div className="p-8 sm:p-10 rounded-xl border border-white/10 bg-white/[0.01]">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <h4 className="font-mono text-xs uppercase tracking-widest text-white/60">
              {partners.antiProfile.title} //
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partners.antiProfile.points.map((pt, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-lg bg-black/40 border border-white/5 font-body text-sm text-white/60"
              >
                <span className="font-mono text-xs text-red-500 flex-shrink-0">✕</span>
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
