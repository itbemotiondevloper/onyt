'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ServiceDetailData } from './serviceDetailData';

export default function ServiceValue({ data }: { data: ServiceDetailData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [revealProgress, setRevealProgress] = useState(0);
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  const words = data.overviewIntro.split(' ');

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const vh = window.innerHeight || 800;

      if (window.innerWidth < 1024 && introRef.current) {
        const introRect = introRef.current.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh * 0.85 - introRect.top) / (vh * 0.48)));
        setRevealProgress(progress);
      } else {
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh * 0.75 - rect.top) / (rect.height * 0.65)));
        setRevealProgress(progress);
      }

      // Highlight the problem card closest to viewport center
      let bestIdx = 0;
      let bestDist = Infinity;
      cardsRef.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - vh * 0.5);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveCardIdx(bestIdx);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="relative w-full py-24 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column with Scroll-Linked Word-by-Word Reveal */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
          <h2
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.94]"
            style={{ fontFamily: 'var(--d)' }}
          >
            {data.overviewTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-[#FF4D00]">
              {data.overviewTitle.split(' ').slice(-1)[0]}
            </span>
          </h2>

          <p className="font-body text-sm sm:text-base text-white/60" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.overviewSubtitle}
          </p>

          {/* Word-by-word scroll reveal statement */}
          <p
            ref={introRef}
            className="font-display text-xl sm:text-2xl font-medium leading-snug tracking-tight pt-2"
            style={{ fontFamily: 'var(--d)' }}
          >
            {words.map((word, idx) => {
              const threshold = idx / Math.max(1, words.length - 1);
              const isLit = revealProgress >= threshold * 0.85;
              return (
                <React.Fragment key={idx}>
                  <span
                    className="inline-block transition-opacity duration-300"
                    style={{
                      color: '#F2EDE6',
                      opacity: isLit ? 1 : 0.25,
                    }}
                  >
                    {word}
                  </span>
                  {idx < words.length - 1 ? ' ' : ''}
                </React.Fragment>
              );
            })}
          </p>
        </div>

        {/* Scrolling Right Column: 5 Problem -> Answer Cards with Gradient Hairline Divider */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs uppercase tracking-widest text-white/45">
            <span>PROBLEMS WE HELP SOLVE</span>
            <span className="text-[#FF4D00]">0{data.problems.length}</span>
          </div>

          {data.problems.map((item, idx) => {
            const isCardActive = idx === activeCardIdx;
            return (
              <div
                key={item.num}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`p-6 sm:p-8 rounded-2xl border bg-[#0c0a08] transition-all duration-300 space-y-4 ${
                  isCardActive
                    ? 'border-[#FF4D00]/50 shadow-[0_12px_36px_rgba(255,77,0,0.08)]'
                    : 'border-white/10 hover:border-[#FF4D00]/45'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-white/40">
                  <span>{item.num} · THE PROBLEM</span>
                  <span className="text-[#FF4D00]">OUR ANSWER</span>
                </div>

                <p className="font-display text-lg sm:text-xl font-bold text-[#F2EDE6] leading-snug" style={{ fontFamily: 'var(--d)' }}>
                  “{item.problem}”
                </p>

                {/* Hairline with onyt orange-to-transparent gradient segment */}
                <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r from-[#FF4D00] to-[#FF8540] transition-all duration-500 ${
                      isCardActive ? 'w-full' : 'w-1/3'
                    }`}
                  />
                </div>

                <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {item.answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
