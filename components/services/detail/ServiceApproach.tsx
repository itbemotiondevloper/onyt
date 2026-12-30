'use client';

import React from 'react';
import { ServiceDetailData } from './serviceDetailData';
import { AccentHeading } from '@/components/AccentHeading';

export default function ServiceApproach({ data }: { data: ServiceDetailData }) {
  return (
    <section
      id="approach"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            <AccentHeading text={data.approachTitle} />
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.approachSubtitle}
          </p>
        </div>

        {/* Clean 3-Column Borderless Editorial Grid (No repetitive rectangular cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {data.approachIdeas.map((idea) => (
            <div key={idea.num} className="pt-6 border-t border-white/15 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold block">
                {idea.num} · IDEA
              </span>
              <h3
                className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight leading-snug"
                style={{ fontFamily: 'var(--d)' }}
              >
                {idea.title}
              </h3>
              <p className="font-body text-sm sm:text-base text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                {idea.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
