'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailFinalCTA({ data }: { data: IndustryDetailData }) {
  return (
    <section
      id="next"
      className="relative w-full !py-16 sm:!py-20 !px-6 sm:!px-10 lg:!px-16 bg-[#070605] border-t border-white/[0.08] overflow-hidden"
      aria-label="Let's Talk"
    >
      <div className="max-w-[1440px] w-full !mx-auto flex flex-col gap-12 sm:gap-14">
        {/* 2-Column Split Matching Services Page FinalCTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT: Bold Display Headline + CTA */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <h2
              className="font-bold text-[#F2EDE6] leading-[0.92] tracking-[-0.04em]"
              style={{
                fontSize: 'clamp(44px, 5.2vw, 84px)',
                fontFamily: 'var(--d)',
              }}
            >
              Not Sure
              <br />
              <span className="text-[#FF4D00]">Where to Start?</span>
            </h2>

            <p
              className="text-base text-white/65 leading-relaxed max-w-md"
              style={{ fontFamily: 'var(--b)' }}
            >
              Tell us what your business is trying to achieve. We&apos;ll help you spot the highest-leverage opportunity and build the right system.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                data-contact-popup="true"
                className="inline-flex items-center gap-2.5 bg-[#FF4D00] hover:bg-[#FF6002] text-white text-[13.5px] font-semibold rounded-full px-8 py-4 transition-all duration-200 shadow-md shadow-[#FF4D00]/25 group"
                style={{ fontFamily: 'var(--b)' }}
              >
                <span>Let&apos;s Talk About Your Business</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 hover:border-[#FF4D00]/60 text-[#F2EDE6] text-[13px] font-medium transition-colors"
                style={{ fontFamily: 'var(--b)' }}
              >
                <span>All Industries</span>
              </Link>
            </div>
          </div>

          {/* RIGHT: Clear Direction Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] w-full bg-[#0c0a08] shadow-xl border border-white/12">
              <Image
                src="/cta-clear-direction.jpg"
                alt="Clear Direction — From fragmented ideas to structured growth systems"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-transparent" />

              <div className="absolute top-5 right-5 bg-[#0c0a08]/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg border border-white/15 max-w-[205px]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#FF4D00]" />
                  <span className="text-[10px] font-bold text-[#F2EDE6] uppercase tracking-wider">
                    CLEAR DIRECTION
                  </span>
                </div>
                <p
                  className="text-white/65 text-[11px] leading-tight"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  From fragmented ideas to structured growth systems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Next Industry Strip */}
        <Link
          href={data.nextIndustry.href}
          className="group pt-6 border-t border-white/10 flex items-center justify-between gap-4 hover:border-[#FF4D00]/50 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#FF4D00] shrink-0">
              Next Industry ~&gt;
            </span>
            <span
              className="text-xl sm:text-2xl font-bold text-[#F2EDE6] group-hover:text-[#FF4D00] transition-colors truncate"
              style={{ fontFamily: 'var(--d)' }}
            >
              {data.nextIndustry.title}
            </span>
            <span className="text-xs sm:text-sm text-white/50 truncate hidden md:inline" style={{ fontFamily: 'var(--b)' }}>
              — {data.nextIndustry.subtitle}
            </span>
          </div>
          <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] text-[#F2EDE6] flex items-center justify-center shrink-0 transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
