'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';
import { AccentHeading } from '@/components/AccentHeading';

function ToolkitDiagram({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 360 220" className="w-full h-full" fill="none">
        <path d="M 35 165 C 105 165, 130 65, 195 95 C 260 125, 275 45, 330 55" stroke="#FF4D00" strokeWidth="3" strokeLinecap="round" />
        <circle cx="35" cy="165" r="8" fill="#070605" stroke="#FF4D00" strokeWidth="2.5" />
        <circle cx="195" cy="95" r="8" fill="#070605" stroke="#FF4D00" strokeWidth="2.5" />
        <circle cx="330" cy="55" r="14" fill="rgba(255,77,0,0.22)" />
        <circle cx="330" cy="55" r="6" fill="#FF4D00" />
        <rect x="220" y="138" width="110" height="48" rx="10" fill="#14110e" stroke="rgba(255,255,255,0.16)" />
        <rect x="236" y="154" width="54" height="6" rx="3" fill="#FF4D00" />
        <rect x="236" y="168" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 360 220" className="w-full h-full" fill="none">
        <line x1="180" y1="110" x2="80" y2="55" stroke="rgba(255,77,0,0.5)" strokeWidth="2" strokeDasharray="5 5" />
        <line x1="180" y1="110" x2="280" y2="55" stroke="rgba(255,77,0,0.5)" strokeWidth="2" strokeDasharray="5 5" />
        <line x1="180" y1="110" x2="80" y2="168" stroke="rgba(255,255,255,0.25)" strokeWidth="1.8" />
        <line x1="180" y1="110" x2="280" y2="168" stroke="rgba(255,255,255,0.25)" strokeWidth="1.8" />
        <circle cx="180" cy="110" r="32" fill="rgba(255,77,0,0.16)" stroke="#FF4D00" strokeWidth="2.5" />
        <circle cx="180" cy="110" r="10" fill="#FF4D00" />
        {[
          { x: 80, y: 55 },
          { x: 280, y: 55 },
          { x: 80, y: 168 },
          { x: 280, y: 168 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="16" fill="#14110e" stroke="rgba(255,255,255,0.22)" strokeWidth="1.8" />
            <circle cx={pt.x} cy={pt.y} r="5" fill={i < 2 ? '#FF4D00' : 'rgba(255,255,255,0.55)'} />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 220" className="w-full h-full" fill="none">
      <rect x="64" y="34" width="164" height="148" rx="14" fill="#14110e" stroke="rgba(255,255,255,0.16)" />
      <rect x="88" y="62" width="96" height="8" rx="4" fill="rgba(255,255,255,0.35)" />
      <rect x="88" y="90" width="116" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="88" y="118" width="84" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="88" y="146" width="104" height="8" rx="4" fill="#FF4D00" fillOpacity="0.65" />
      <circle cx="256" cy="126" r="34" fill="#070605" stroke="#FF4D00" strokeWidth="3" />
      <line x1="280" y1="150" x2="306" y2="176" stroke="#FF4D00" strokeWidth="5" strokeLinecap="round" />
      <path d="M 244 126 L 252 134 L 269 117" stroke="#F2EDE6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function IndDetailWhyChoose({ data }: { data: IndustryDetailData }) {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const activeItem = data.toolkit[hoveredIdx] || data.toolkit[0];

  return (
    <section
      id="toolkit"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            <AccentHeading text={data.toolkitTitle} />
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.toolkitSubtitle}
          </p>
        </div>

        {/* Left Borderless Editorial Rows + Right Live Diagram Stage (Zero 3-card grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {data.toolkit.map((item, idx) => {
              const isAct = hoveredIdx === idx;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  className={`group py-7 sm:py-8 px-2 flex items-start justify-between gap-6 transition-all duration-300 ${
                    isAct ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold">
                        0{idx + 1} —— {idx === 0 ? 'USUALLY FIRST' : 'THEN'}
                      </span>
                      {idx === 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FF4D00]/15 border border-[#FF4D00]/40 font-mono text-[9.5px] text-[#FF4D00]">
                          • START HERE
                        </span>
                      )}
                    </div>

                    <h3
                      className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight group-hover:text-[#FF4D00] transition-colors"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {item.title}
                    </h3>

                    <p className="font-body text-sm sm:text-base text-white/65 max-w-xl leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                      {item.description}
                    </p>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0 mt-2 transition-all ${
                      isAct
                        ? 'border-[#FF4D00] bg-[#FF4D00] text-white'
                        : 'border-white/15 text-white/50 group-hover:border-[#FF4D00]'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Single Live Diagram Stage */}
          <div
            className="lg:col-span-5 rounded-3xl border border-white/15 bg-[#090807] p-6 sm:p-8 flex flex-col justify-between min-h-[340px]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          >
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-widest text-white/45">
              <span>TOOLKIT PREVIEW</span>
              <span className="text-[#FF4D00]">0{hoveredIdx + 1} · {activeItem.title.toUpperCase()}</span>
            </div>

            <div className="my-auto py-4">
              <ToolkitDiagram index={hoveredIdx} />
            </div>

            <div className="pt-3 border-t border-white/10 font-mono text-xs text-white/60">
              ~&gt; {activeItem.tagline}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
