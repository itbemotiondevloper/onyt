'use client';

import React from 'react';
import { ServiceDetailData } from './serviceDetailData';
import { AccentHeading } from '@/components/AccentHeading';

function DeliverableAccent({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="flex items-center gap-1.5 mt-6">
        <div className="h-1.5 flex-1 rounded-full bg-[#FF4D00]" />
        <div className="h-1.5 w-16 rounded-full bg-white/15" />
        <div className="h-1.5 w-8 rounded-full bg-white/10" />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="grid grid-cols-6 gap-1.5 w-28 mt-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${i % 3 === 0 ? 'bg-[#FF4D00]' : 'bg-white/15'}`}
          />
        ))}
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="flex items-center gap-2 mt-6">
        <span className="px-2.5 py-1 rounded bg-[#FF4D00]/15 border border-[#FF4D00]/40 font-mono text-[10px] text-[#FF4D00]">
          UPI / STRIPE ✓
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="flex items-center gap-3 mt-6 font-mono text-[10px] text-white/50">
        <span className="text-[#FF4D00]">99+ CWV</span>
        <span>·</span>
        <span>A11Y PASS</span>
        <span>·</span>
        <span>QA ✓</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 mt-6 font-mono text-[10px] text-[#FF4D00]">
      <span>GIT REPO</span>
      <span className="text-white/30">→</span>
      <span>100% YOURS</span>
    </div>
  );
}

export default function ServiceDeliverables({ data }: { data: ServiceDetailData }) {
  return (
    <section
      id="deliverables"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            <AccentHeading text={data.deliverablesTitle} />
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.deliverablesSubtitle}
          </p>
        </div>

        {/* Asymmetric 2-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6">
          {data.deliverables.map((d, idx) => {
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <div
                key={d.num}
                className={`${spanClass} p-7 sm:p-8 rounded-3xl border border-white/10 bg-[#0c0a08] hover:border-[#FF4D00]/45 transition-colors flex flex-col justify-between min-h-[210px]`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-[#FF4D00] font-semibold uppercase tracking-widest">
                    {d.num} · DELIVERABLE
                  </span>
                  <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center font-mono text-[10px] text-white/40">
                    ✓
                  </span>
                </div>

                <div>
                  <h3
                    className="font-display text-xl sm:text-2xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-2"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {d.title}
                  </h3>
                  <p className="font-body text-sm text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                    {d.description}
                  </p>
                  <DeliverableAccent index={idx} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
