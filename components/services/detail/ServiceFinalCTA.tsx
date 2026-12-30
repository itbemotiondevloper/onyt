'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

export default function ServiceFinalCTA({ data }: { data: ServiceDetailData }) {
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

        {/* Full-Width Next Service Banner Card with Giant Watermark + Custom Funnel SVG */}
        <Link
          href={data.nextService.href}
          className="group relative rounded-3xl border border-white/15 bg-[#0c0a08] hover:border-[#FF4D00]/60 transition-all duration-300 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden"
        >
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
              NEXT SERVICE ~&gt;
            </span>
            <h3
              className="font-display text-3xl sm:text-5xl font-bold text-[#F2EDE6] uppercase tracking-tight group-hover:text-white transition-colors"
              style={{ fontFamily: 'var(--d)' }}
            >
              {data.nextService.title}
            </h3>
            <p className="font-body text-base text-white/65" style={{ fontFamily: 'var(--b)' }}>
              {data.nextService.subtitle}
            </p>
          </div>

          {/* Right Custom Conversion Funnel SVG Illustration */}
          <div className="lg:col-span-5 relative z-10 flex items-center justify-end">
            <svg viewBox="0 0 320 130" className="w-full max-w-[320px] h-auto" fill="none">
              <rect x="10" y="14" width="300" height="102" rx="16" fill="#120e0c" stroke="rgba(255,255,255,0.1)" />
              <path d="M 60 32 L 260 32 L 200 72 L 200 102 L 120 102 L 120 72 Z" fill="rgba(255,77,0,0.1)" stroke="#FF4D00" strokeWidth="1.8" />
              <circle cx="110" cy="48" r="4" fill="#F2EDE6" />
              <circle cx="160" cy="52" r="4" fill="#FF4D00" />
              <circle cx="205" cy="46" r="4" fill="#F2EDE6" />
              <circle cx="160" cy="86" r="6" fill="#FF4D00" />
            </svg>
          </div>
        </Link>
      </div>
    </section>
  );
}
