'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useScroll } from 'motion/react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailSolutions({ data }: { data: IndustryDetailData }) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const items = data.operations;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (p) => {
      const idx = Math.min(items.length - 1, Math.max(0, Math.floor(p * items.length)));
      setActiveIdx(idx);
    });
    return () => unsub();
  }, [scrollYProgress, items.length]);

  const nodeCoords = [
    { x: 100, y: 120 },
    { x: 350, y: 62 },
    { x: 600, y: 126 },
    { x: 850, y: 58 },
    { x: 1100, y: 110 },
  ];

  const active = items[activeIdx] || items[0];
  const dashOffset = 1080 * (1 - (activeIdx / Math.max(1, items.length - 1)));

  return (
    <section
      ref={containerRef}
      id="map"
      className="relative w-full lg:h-[260vh] bg-[#070605] border-b border-white/[0.08]"
      aria-label="Operations Map"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-24 pb-8 overflow-hidden">
        {/* Header */}
        <div className="max-w-[1440px] w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-none"
              style={{ fontFamily: 'var(--d)' }}
            >
              {data.operationsTitle.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="relative inline-block text-[#FF4D00] pb-1.5">
                {data.operationsTitle.split(' ').slice(-1)[0]}
                <svg viewBox="0 0 180 12" fill="none" className="absolute left-0 bottom-0 w-full h-2" preserveAspectRatio="none">
                  <path d="M 2 8 Q 45 2, 90 7 T 178 5" stroke="#FF4D00" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="font-body text-sm sm:text-base text-white/60 mt-2" style={{ fontFamily: 'var(--b)' }}>
              ~&gt; {data.operationsSubtitle}
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">
            0{activeIdx + 1} / 0{items.length} · {active.title.toUpperCase()}
          </span>
        </div>

        {/* Expansive Connected SVG Wave Timeline (Zero Card Boxes) */}
        <div className="max-w-[1440px] w-full mx-auto my-auto space-y-10">
          <div className="relative w-full">
            <svg viewBox="0 0 1200 180" className="w-full h-36 sm:h-44 select-none" fill="none">
              <defs>
                <linearGradient id="opsWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF4D00" />
                  <stop offset="100%" stopColor="#FF8540" />
                </linearGradient>
              </defs>

              {/* Base Dotted Track */}
              <path
                d="M 100 120 Q 225 62, 350 62 T 600 126 T 850 58 T 1100 110"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
                strokeDasharray="5 6"
              />

              {/* Active Glowing Progress Wave */}
              <path
                d="M 100 120 Q 225 62, 350 62 T 600 126 T 850 58 T 1100 110"
                stroke="url(#opsWaveGrad)"
                strokeWidth="3"
                strokeDasharray="1080"
                strokeDashoffset={dashOffset}
                className="transition-all duration-700 ease-out"
              />

              {/* 5 Milestone Nodes */}
              {items.map((node, i) => {
                const pt = nodeCoords[i] || nodeCoords[0];
                const isAct = i === activeIdx;
                const isPassed = i < activeIdx;
                return (
                  <g key={node.num} onClick={() => setActiveIdx(i)} className="cursor-pointer">
                    {isAct && (
                      <circle cx={pt.x} cy={pt.y} r="24" fill="rgba(255,77,0,0.16)" className="animate-pulse" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isAct ? 14 : 10}
                      fill={isAct || isPassed ? '#FF4D00' : '#070605'}
                      stroke={isAct ? '#ffffff' : '#FF4D00'}
                      strokeWidth={isAct ? 2.5 : 1.5}
                      className="transition-all duration-300"
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 4}
                      textAnchor="middle"
                      fill={isAct || isPassed ? '#070605' : '#F2EDE6'}
                      fontFamily="var(--mono)"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {node.num}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Borderless Typographic Columns Beneath the Wave */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 pt-6 border-t border-white/10">
            {items.map((node, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={node.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left transition-all duration-300 cursor-pointer pt-3 border-t-2 ${
                    isActive
                      ? 'border-[#FF4D00] opacity-100'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#FF4D00] font-semibold block mb-1.5">
                    {node.num}
                  </span>
                  <h3
                    className="font-display text-lg sm:text-xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-2"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {node.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-white/70 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                    {node.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="max-w-[1440px] w-full mx-auto pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-widest text-white/40">
          <span>CONNECTED PIPELINE</span>
          <span>SCROLL TO MOVE ALONG THE LINE</span>
        </div>
      </div>
    </section>
  );
}
