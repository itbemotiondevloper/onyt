'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

export default function ServiceCapabilities({ data }: { data: ServiceDetailData }) {
  return (
    <section
      id="build"
      className="relative w-full py-24 sm:py-28 lg:py-32 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.94]"
            style={{ fontFamily: 'var(--d)' }}
          >
            {data.buildTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-[#FF4D00]">
              {data.buildTitle.split(' ').slice(-1)[0]}
            </span>
          </h2>
          <p className="font-body text-sm sm:text-base text-white/65 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.buildSubtitle}
          </p>
        </div>

        {/* Stacked Sticky Cards (Desktop & Mobile) */}
        <div className="flex flex-col gap-6 sm:gap-8 lg:gap-12">
          {data.builds.map((b, idx) => (
            <div
              key={b.num}
              className="sticky rounded-3xl border border-[#FF4D00]/35 bg-[#0c0a08] shadow-[0_-18px_50px_rgba(0,0,0,0.85)] p-5 sm:p-10 lg:p-12 flex flex-col gap-5 sm:gap-8"
              style={{
                top: `${76 + idx * 14}px`,
                zIndex: 10 + idx,
              }}
            >
              {/* Top Bar with Straight Progress Line */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold">
                  BUILD {b.num}
                </span>

                <svg viewBox="0 0 260 14" className="hidden sm:block flex-1 max-w-[260px] h-3.5" fill="none">
                  <path
                    d="M 2 7 L 258 7"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 2 7 L 258 7"
                    stroke="#FF4D00"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="256"
                    strokeDashoffset={256 - ((idx + 1) / data.builds.length) * 256}
                  />
                </svg>

                <span className="font-mono text-xs text-white/50">
                  {b.num} / 0{data.builds.length}
                </span>
              </div>

              {/* 2-Column Split: Left Watermark + Summary | Right Grid-Backed Checklist */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-6 relative flex flex-col justify-between gap-4 sm:gap-6">
                  {/* Giant Outlined Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-none select-none pointer-events-none"
                    style={{
                      fontFamily: 'var(--d)',
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(255,77,0,0.28)',
                    }}
                  >
                    {b.num}
                  </span>

                  <div>
                    <h3
                      className="font-display text-2xl sm:text-4xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-3"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {b.title}
                    </h3>
                    <p className="font-body text-base text-white/75 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                      {b.tagline}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/50 border border-white/[0.08]">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF4D00] block mb-1">
                      {b.noteLabel}
                    </span>
                    <p className="font-body text-sm text-white/70" style={{ fontFamily: 'var(--b)' }}>
                      {b.noteText}
                    </p>
                  </div>
                </div>

                {/* Right: Square Grid-Backed Inset Box */}
                <div
                  className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#080706] p-6 sm:p-8 flex flex-col justify-between"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                >
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 font-mono text-[11px] uppercase tracking-widest text-white/50">
                    <span>WHAT&apos;S INCLUDED</span>
                    <span className="text-[#FF4D00]">0{b.included.length}</span>
                  </div>

                  <div className="space-y-3 my-auto">
                    {b.included.map((inc, i) => (
                      <div key={i} className="flex items-start gap-3 font-body text-sm sm:text-[15px] text-white/80" style={{ fontFamily: 'var(--b)' }}>
                        <Check className="w-4 h-4 text-[#FF4D00] mt-0.5 flex-shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
