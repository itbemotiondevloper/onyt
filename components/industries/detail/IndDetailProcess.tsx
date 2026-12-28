'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useScroll } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailProcess({ data }: { data: IndustryDetailData }) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const stages = data.processStages;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (p) => {
      const idx = Math.min(stages.length - 1, Math.max(0, Math.floor(p * stages.length)));
      setActiveStage(idx);
    });
    return () => unsub();
  }, [scrollYProgress, stages.length]);

  const current = stages[activeStage] || stages[0];

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative w-full lg:h-[250vh] bg-[#070605] border-b border-white/[0.08]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-24 pb-10 overflow-hidden">
        {/* Top Bar */}
        <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            {data.processTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="relative inline-block text-[#FF4D00] pb-1.5">
              {data.processTitle.split(' ').slice(-1)[0]}
              <svg viewBox="0 0 180 12" fill="none" className="absolute left-0 bottom-0 w-full h-2" preserveAspectRatio="none">
                <path d="M 2 8 Q 45 2, 90 7 T 178 5" stroke="#FF4D00" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 hover:border-[#FF4D00] text-xs font-mono uppercase tracking-wider text-white/85 hover:text-[#FF4D00] transition-colors"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Borderless Vertical Stepper + Typographic Spotlight (Zero Card Boxes) */}
        <div className="max-w-[1440px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: 4 Borderless Hairline Step Rows */}
          <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
            {stages.map((st, idx) => {
              const isAct = idx === activeStage;
              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-left py-5 px-4 flex items-center justify-between transition-all duration-300 cursor-pointer border-l-2 ${
                    isAct
                      ? 'border-[#FF4D00] bg-white/[0.025]'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#FF4D00] font-semibold">
                      {st.num}
                    </span>
                    <span
                      className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {st.title}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-white/40">
                    {isAct ? 'ACTIVE ●' : '○'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Open Typographic Spotlight with Giant Watermark */}
          <div className="lg:col-span-7 relative py-6 lg:pl-8">
            <span
              aria-hidden="true"
              className="font-display text-[8rem] sm:text-[11rem] font-extrabold leading-none select-none pointer-events-none block mb-2"
              style={{
                fontFamily: 'var(--d)',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255,77,0,0.28)',
              }}
            >
              {current.num}
            </span>

            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold block mb-2">
              STAGE {current.num} / 0{stages.length}
            </span>

            <h3
              className="font-display text-3xl sm:text-5xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-4"
              style={{ fontFamily: 'var(--d)' }}
            >
              {current.title}
            </h3>

            <p className="font-body text-base sm:text-lg text-white/75 leading-relaxed max-w-xl mb-8" style={{ fontFamily: 'var(--b)' }}>
              {current.description}
            </p>

            <div className="pt-5 border-t border-white/10">
              <span className="font-mono text-[10.5px] uppercase tracking-widest text-white/45 block mb-3">
                ~&gt; WHAT YOU GET
              </span>
              <div className="flex flex-wrap gap-3">
                {current.deliverables.map((d) => (
                  <span key={d} className="font-mono text-xs px-3.5 py-1.5 rounded-full border border-white/15 text-[#F2EDE6]">
                    ✓ {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] w-full mx-auto pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-widest text-white/40">
          <span>0{activeStage + 1} / 0{stages.length}</span>
          <span>SCROLL TO STEP THROUGH</span>
        </div>
      </div>
    </section>
  );
}
