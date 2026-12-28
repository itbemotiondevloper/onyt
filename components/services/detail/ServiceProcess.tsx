'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useScroll } from 'motion/react';
import { ArrowUpRight, Compass, GitBranch, Layers, TrendingUp } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

const STAGE_ICONS = [Compass, GitBranch, Layers, TrendingUp];

export default function ServiceProcess({ data }: { data: ServiceDetailData }) {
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

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative w-full lg:h-[260vh] bg-[#070605] border-b border-white/[0.08]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-24 pb-8 overflow-hidden">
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

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">
              0{activeStage + 1} / 0{stages.length}
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 hover:border-[#FF4D00] text-xs font-mono uppercase tracking-wider text-white/85 hover:text-[#FF4D00] transition-colors"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Overhead Curved SVG Track */}
        <div className="max-w-[1440px] w-full mx-auto hidden lg:block pt-4">
          <svg viewBox="0 0 1200 44" className="w-full h-11" fill="none">
            <path d="M 80 24 Q 360 6, 600 24 T 1120 24" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4 5" />
            {[80, 426, 773, 1120].map((cx, i) => {
              const isAct = i === activeStage;
              const isDone = i < activeStage;
              return (
                <g key={i} onClick={() => setActiveStage(i)} className="cursor-pointer">
                  <circle
                    cx={cx}
                    cy={i === 1 ? 15 : i === 2 ? 32 : 24}
                    r={isAct ? 9 : 6}
                    fill={isAct || isDone ? '#FF4D00' : '#0c0a08'}
                    stroke={isAct ? '#ffffff' : '#FF4D00'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Horizontal Sliding Track of 4 Cards */}
        <div className="max-w-[1440px] w-full mx-auto flex-1 flex items-center overflow-hidden my-2">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:gap-6 gap-4 w-full transition-transform duration-700 ease-out"
            style={{
              transform: typeof window !== 'undefined' && window.innerWidth >= 1024
                ? `translateX(calc(-${Math.min(activeStage, 1)} * 240px))`
                : undefined,
            }}
          >
            {stages.map((st, idx) => {
              const isActive = idx === activeStage;
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              return (
                <div
                  key={st.num}
                  onClick={() => setActiveStage(idx)}
                  className={`relative lg:w-[390px] lg:flex-shrink-0 p-7 rounded-3xl border cursor-pointer transition-all duration-400 flex flex-col justify-between min-h-[290px] overflow-hidden ${
                    isActive
                      ? 'bg-[#130d0a] border-[#FF4D00] shadow-[0_14px_40px_rgba(255,77,0,0.18)]'
                      : 'bg-[#0c0a08] border-white/10 opacity-65 hover:opacity-95'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold">
                      STAGE {st.num} / 0{stages.length}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                        isActive
                          ? 'border-[#FF4D00]/50 bg-[#FF4D00]/15 text-[#FF4D00]'
                          : 'border-white/10 bg-white/[0.02] text-white/45'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3
                      className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-2"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {st.title}
                    </h3>
                    <p className="font-body text-sm text-white/70 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                      {st.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-12 font-display text-8xl font-extrabold leading-none select-none pointer-events-none"
                    style={{
                      fontFamily: 'var(--d)',
                      color: 'transparent',
                      WebkitTextStroke: isActive ? '1px rgba(255,77,0,0.22)' : '1px rgba(255,255,255,0.06)',
                    }}
                  >
                    {st.num}
                  </span>

                  <div className="relative z-10 pt-4 mt-4 border-t border-white/10">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/45 block mb-2">
                      ~&gt; WHAT YOU GET
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {st.deliverables.map((d) => (
                        <span key={d} className="font-mono text-[10.5px] px-2.5 py-1 rounded bg-black/45 border border-white/10 text-white/80">
                          ✓ {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
