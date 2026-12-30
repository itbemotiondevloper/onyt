'use client';

import React from 'react';
import { ServiceDetailData } from './serviceDetailData';
import { AccentHeading } from '@/components/AccentHeading';

export default function ServiceStandards({ data }: { data: ServiceDetailData }) {
  const s = data.standards;

  return (
    <section
      id="standards"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            <AccentHeading text={data.standardsTitle} />
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.standardsSubtitle}
          </p>
        </div>

        {/* 4-Col x 2-Row Wireframe Bento Grid with Sibling-Dimming Hover */}
        <div className="group/grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr_1.3fr] lg:grid-rows-2 border border-white/10 bg-[#090807]">
          {/* 01 Fast pages (Col 1, Row Span 2) */}
          {s[0] && (
            <div className="lg:row-span-2 p-7 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8 transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02]">
              <div className="rounded-2xl border border-white/10 bg-black/50 p-5 flex flex-col items-center justify-center h-44">
                <svg viewBox="0 0 140 100" className="w-36 h-24" fill="none">
                  <path d="M 22 76 A 48 48 0 0 1 118 76" stroke="rgba(255,255,255,0.18)" strokeWidth="6" strokeLinecap="round" />
                  <path d="M 22 76 A 48 48 0 0 1 108 42" stroke="#FF4D00" strokeWidth="6" strokeLinecap="round" />
                  <path d="M 74 28 L 62 56 H 72 L 66 80 L 82 50 H 72 Z" fill="#FF4D00" />
                </svg>
              </div>
              <div>
                <span className="font-mono text-xs text-[#FF4D00] font-semibold block mb-2">{s[0].num}</span>
                <h3 className="font-display text-2xl font-bold text-[#F2EDE6] uppercase mb-2" style={{ fontFamily: 'var(--d)' }}>
                  {s[0].title}
                </h3>
                <p className="font-body text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {s[0].description}
                </p>
              </div>
            </div>
          )}

          {/* 02 Search-ready (Col 2, Row Span 2, reversed) */}
          {s[1] && (
            <div className="lg:row-span-2 p-7 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8 transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02]">
              <div>
                <span className="font-mono text-xs text-[#FF4D00] font-semibold block mb-2">{s[1].num}</span>
                <h3 className="font-display text-2xl font-bold text-[#F2EDE6] uppercase mb-2" style={{ fontFamily: 'var(--d)' }}>
                  {s[1].title}
                </h3>
                <p className="font-body text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {s[1].description}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/50 p-5 space-y-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-[#FF4D00]/40 bg-[#FF4D00]/10 font-mono text-[10px] text-[#FF4D00]">
                  <span>⌕</span>
                  <span>semantic-schema.json</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
                  <span className="px-2 py-1 rounded border border-white/10">{`{ "@type": "Product" }`}</span>
                  <span className="text-[#FF4D00]">INDEXED ✓</span>
                </div>
              </div>
            </div>
          )}

          {/* 03 Mobile-first (Col 3, Row 1) */}
          {s[2] && (
            <div className="p-7 border-b border-white/10 lg:border-r flex items-center gap-5 transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02]">
              <div className="w-20 h-28 rounded-2xl border border-white/15 bg-black/50 p-2 flex flex-col justify-between flex-shrink-0">
                <div className="w-6 h-1 rounded bg-white/20 mx-auto" />
                <div className="space-y-1.5">
                  <div className="h-6 rounded bg-[#FF4D00]/20 border border-[#FF4D00]/40" />
                  <div className="h-2 rounded bg-white/15" />
                </div>
                <div className="h-4 rounded-full bg-[#FF4D00]" />
              </div>
              <div>
                <span className="font-mono text-xs text-[#FF4D00] font-semibold block mb-1">{s[2].num}</span>
                <h3 className="font-display text-xl font-bold text-[#F2EDE6] uppercase mb-1.5" style={{ fontFamily: 'var(--d)' }}>
                  {s[2].title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {s[2].description}
                </p>
              </div>
            </div>
          )}

          {/* 05 Accessible (Col 4, Row 1) */}
          {s[4] && (
            <div className="p-7 border-b border-white/10 flex items-center justify-between gap-5 transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02]">
              <div>
                <span className="font-mono text-xs text-[#FF4D00] font-semibold block mb-1">{s[4].num}</span>
                <h3 className="font-display text-xl font-bold text-[#F2EDE6] uppercase mb-1.5" style={{ fontFamily: 'var(--d)' }}>
                  {s[4].title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {s[4].description}
                </p>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0 font-mono text-[10px]">
                <span className="px-2.5 py-1 rounded border border-[#FF4D00]/50 text-[#FF4D00] text-center">Tab ⇥</span>
                <span className="px-2.5 py-1 rounded border border-white/15 text-white/80 text-center">Aa · AAA</span>
              </div>
            </div>
          )}

          {/* 04 Secure (Col 3, Row 2) */}
          {s[3] && (
            <div className="p-7 border-b lg:border-b-0 lg:border-r border-white/10 flex items-center justify-between gap-5 transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02]">
              <div>
                <span className="font-mono text-xs text-[#FF4D00] font-semibold block mb-1">{s[3].num}</span>
                <h3 className="font-display text-xl font-bold text-[#F2EDE6] uppercase mb-1.5" style={{ fontFamily: 'var(--d)' }}>
                  {s[3].title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {s[3].description}
                </p>
              </div>
              <div className="w-20 h-20 rounded-2xl border border-[#FF4D00]/35 bg-[#FF4D00]/10 flex items-center justify-center flex-shrink-0 font-mono text-xs text-[#FF4D00]">
                TLS ✓
              </div>
            </div>
          )}

          {/* 06 Measurable (Col 4, Row 2) */}
          {s[5] && (
            <div className="p-7 flex items-center gap-5 transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02]">
              <div className="w-24 h-20 rounded-xl border border-white/15 bg-black/50 p-2.5 flex items-end gap-1.5 flex-shrink-0">
                <div className="flex-1 h-4 rounded-sm bg-white/15" />
                <div className="flex-1 h-7 rounded-sm bg-white/25" />
                <div className="flex-1 h-10 rounded-sm bg-[#FF4D00]/60" />
                <div className="flex-1 h-14 rounded-sm bg-[#FF4D00]" />
              </div>
              <div>
                <span className="font-mono text-xs text-[#FF4D00] font-semibold block mb-1">{s[5].num}</span>
                <h3 className="font-display text-xl font-bold text-[#F2EDE6] uppercase mb-1.5" style={{ fontFamily: 'var(--d)' }}>
                  {s[5].title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {s[5].description}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
