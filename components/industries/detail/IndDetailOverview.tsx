'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailOverview({ data }: { data: IndustryDetailData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [flippedIndices, setFlippedIndices] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let ctx: any;
    const run = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      const ScrollTrigger = stModule.ScrollTrigger || stModule.default;
      if (!gsap || !ScrollTrigger) return;
      try { gsap.registerPlugin(ScrollTrigger); } catch {}

      if (!sectionRef.current) return;

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        // Desktop: sequential scroll-driven flip while section is sticky
        mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
              const p = self.progress;
              const next0 = p >= 0.2;
              const next1 = p >= 0.48;
              const next2 = p >= 0.76;
              setFlippedIndices((prev) => {
                if (prev[0] === next0 && prev[1] === next1 && prev[2] === next2) {
                  return prev;
                }
                return { 0: next0, 1: next1, 2: next2 };
              });
            },
          });
        });

        // Mobile/Tablet: stacked cards flip individually near viewport center
        mm.add('(max-width: 1023px)', () => {
          const cards = sectionRef.current?.querySelectorAll('.challenge-flip-card');
          cards?.forEach((card, idx) => {
            ScrollTrigger.create({
              trigger: card,
              start: 'top 42%',
              onEnter: () => setFlippedIndices((prev) => ({ ...prev, [idx]: true })),
              onLeaveBack: () => setFlippedIndices((prev) => ({ ...prev, [idx]: false })),
            });
          });
        });
      }, sectionRef);
    };
    run();
    return () => { if (ctx) ctx.revert(); };
  }, [data.slug]);

  const toggleCard = (idx: number) => {
    setFlippedIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      ref={sectionRef}
      id="shift"
      className="relative w-full py-20 sm:py-24 lg:!py-0 lg:min-h-[240vh] px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto w-full lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
              style={{ fontFamily: 'var(--d)' }}
            >
              {data.challengesTitle.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-[#FF4D00]">
                {data.challengesTitle.split(' ').slice(-1)[0]}
              </span>
            </h2>
            <p className="font-body text-base text-white/60 mt-3" style={{ fontFamily: 'var(--b)' }}>
              ~&gt; {data.challengesSubtitle}
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">
            EACH CARD TURNS AS YOU SCROLL
          </span>
        </div>

        {/* 3 Side-by-Side Scroll-Flip Perspective Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {data.challenges.slice(0, 3).map((card, idx) => {
            const isFlipped = !!flippedIndices[idx];
            return (
              <div
                key={card.num}
                onClick={() => toggleCard(idx)}
                className="challenge-flip-card relative min-h-[300px] sm:min-h-[330px] cursor-pointer select-none"
                style={{ perspective: '1400px' }}
              >
                <div
                  className="relative w-full h-full transition-transform duration-700 ease-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* FRONT: TODAY */}
                  <div
                    className="absolute inset-0 p-7 sm:p-8 rounded-3xl border border-white/15 bg-[#0e0c0a] flex flex-col justify-between"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-white/45 px-3 py-1 rounded-full border border-white/10">
                        {card.num} · TODAY
                      </span>
                      <RefreshCw className="w-4 h-4 text-white/35" />
                    </div>

                    <p className="font-display text-xl sm:text-2xl font-bold text-[#F2EDE6] leading-snug" style={{ fontFamily: 'var(--d)' }}>
                      “{card.today}”
                    </p>

                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                      SCROLL OR TAP TO TURN →
                    </span>
                  </div>

                  {/* BACK: WITH THE RIGHT SYSTEM */}
                  <div
                    className="absolute inset-0 p-7 sm:p-8 rounded-3xl border border-[#FF4D00] bg-[#150d09] shadow-[0_14px_45px_rgba(255,77,0,0.2)] flex flex-col justify-between"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold px-3 py-1 rounded-full bg-[#FF4D00]/10 border border-[#FF4D00]/30">
                        {card.num} · WITH THE RIGHT SYSTEM
                      </span>
                      <RefreshCw className="w-4 h-4 text-[#FF4D00]" />
                    </div>

                    <p className="font-display text-xl sm:text-2xl font-bold text-[#F2EDE6] leading-snug" style={{ fontFamily: 'var(--d)' }}>
                      {card.withSystem}
                    </p>

                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF4D00]">
                      onyt SYSTEM OUTCOME ✓
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
