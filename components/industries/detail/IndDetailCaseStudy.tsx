'use client';

import React from 'react';
import { IndustryDetailData } from './industryDetailData';
import { AccentHeading } from '@/components/AccentHeading';

export default function IndDetailCaseStudy({ data }: { data: IndustryDetailData }) {
  return (
    <section
      id="segments"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            <AccentHeading text={data.segmentsTitle} />
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.segmentsSubtitle}
          </p>
        </div>

        {/* 2x2 Hairline Bento Grid with Sibling-Dimming Hover */}
        <div className="group/grid grid grid-cols-1 md:grid-cols-2 border border-white/10 divide-y md:divide-y-0 md:grid-rows-2">
          {data.segments.map((seg, idx) => (
            <div
              key={seg.num}
              className={`relative p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[240px] sm:min-h-[270px] transition-opacity duration-300 group-hover/grid:[&:not(:hover)]:opacity-45 hover:bg-white/[0.02] ${
                idx % 2 === 0 ? 'md:border-r md:border-white/10' : ''
              } ${idx < 2 ? 'md:border-b md:border-white/10' : ''}`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-[#FF4D00] font-semibold uppercase tracking-widest">
                  {seg.num} · STAGE
                </span>
                <span
                  className="font-display text-5xl sm:text-6xl font-bold text-white/[0.05] leading-none select-none"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {seg.num}
                </span>
              </div>

              <div className="pt-8">
                <h3
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-3"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {seg.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-white/65 leading-relaxed max-w-md" style={{ fontFamily: 'var(--b)' }}>
                  {seg.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
