'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailFinalCTA({ data }: { data: IndustryDetailData }) {
  return (
    <section
      id="next"
      className="relative w-full py-20 sm:py-24 px-6 sm:px-10 lg:px-16 bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-none"
            style={{ fontFamily: 'var(--d)' }}
          >
            Keep <span className="text-[#FF4D00]">exploring.</span>
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_24px_rgba(255,77,0,0.35)]"
          >
            <span>Discuss your project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Full-Width Next Industry Banner Card with Giant Watermark + Custom SVG Illustration */}
        <Link
          href={data.nextIndustry.href}
          className="group relative rounded-3xl border border-white/15 bg-[#0c0a08] hover:border-[#FF4D00]/60 transition-all duration-300 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden"
        >
          {/* Giant Outlined Watermark on Left */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 font-display text-[11rem] font-extrabold leading-none select-none pointer-events-none"
            style={{
              fontFamily: 'var(--d)',
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,77,0,0.18)',
            }}
          >
            →
          </span>

          <div className="lg:col-span-7 lg:pl-28 relative z-10 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold block">
              NEXT INDUSTRY ~&gt;
            </span>
            <h3
              className="font-display text-3xl sm:text-5xl font-bold text-[#F2EDE6] uppercase tracking-tight group-hover:text-white transition-colors"
              style={{ fontFamily: 'var(--d)' }}
            >
              {data.nextIndustry.title}
            </h3>
            <p className="font-body text-base text-white/65" style={{ fontFamily: 'var(--b)' }}>
              {data.nextIndustry.subtitle}
            </p>
          </div>

          {/* Right Custom SVG Illustration */}
          <div className="lg:col-span-5 relative z-10 flex items-center justify-end">
            <svg viewBox="0 0 320 130" className="w-full max-w-[320px] h-auto" fill="none">
              <rect x="10" y="14" width="300" height="102" rx="16" fill="#120e0c" stroke="rgba(255,255,255,0.1)" />
              <path d="M 42 90 Q 110 35, 175 68 T 278 36" stroke="#FF4D00" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="42" cy="90" r="5" fill="#FF4D00" />
              <circle cx="175" cy="68" r="5" fill="#FF4D00" />
              <circle cx="278" cy="36" r="8" fill="rgba(255,77,0,0.22)" />
              <circle cx="278" cy="36" r="4" fill="#F2EDE6" />
              {[0, 1, 2, 3, 4].map((b) => (
                <rect
                  key={b}
                  x={210 + b * 14}
                  y={96 - (b % 3) * 10}
                  width="8"
                  height={14 + (b % 3) * 10}
                  rx="2"
                  fill={b === 4 ? '#FF4D00' : 'rgba(255,255,255,0.18)'}
                />
              ))}
            </svg>
          </div>
        </Link>
      </div>
    </section>
  );
}
