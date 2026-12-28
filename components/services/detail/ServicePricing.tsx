'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

function SignalBars({ level }: { level: number }) {
  return (
    <svg viewBox="0 0 28 20" className="w-7 h-5" fill="none">
      <rect x="2" y="12" width="5" height="6" rx="1.5" fill={level >= 1 ? '#FF4D00' : 'rgba(255,255,255,0.18)'} />
      <rect x="11" y="7" width="5" height="11" rx="1.5" fill={level >= 2 ? '#FF4D00' : 'rgba(255,255,255,0.18)'} />
      <rect x="20" y="2" width="5" height="16" rx="1.5" fill={level >= 3 ? '#FF4D00' : 'rgba(255,255,255,0.18)'} />
    </svg>
  );
}

export default function ServicePricing({ data }: { data: ServiceDetailData }) {
  return (
    <section
      id="pricing"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            {data.pricingTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="relative inline-block text-[#FF4D00] pb-2">
              {data.pricingTitle.split(' ').slice(-1)[0]}
              <svg viewBox="0 0 180 12" fill="none" className="absolute left-0 bottom-0 w-full h-2.5" preserveAspectRatio="none">
                <path d="M 2 8 Q 45 2, 90 7 T 178 5" stroke="#FF4D00" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 max-w-md" style={{ fontFamily: 'var(--b)' }}>
            ~&gt; {data.pricingSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {data.pricingTiers.map((tier, idx) => (
            <div
              key={tier.num}
              className={`p-8 rounded-3xl border flex flex-col justify-between min-h-[320px] transition-all ${
                tier.recommended
                  ? 'border-[#FF4D00] bg-[#140d09] shadow-[0_18px_45px_rgba(255,77,0,0.18)] lg:-translate-y-2'
                  : 'border-white/10 bg-[#0c0a08] hover:border-white/25'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold">
                      {tier.num} · SCOPE
                    </span>
                    {tier.recommended && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D00] text-white font-mono text-[10px] uppercase tracking-wider font-bold">
                        • RECOMMENDED
                      </span>
                    )}
                  </div>
                  <SignalBars level={idx + 1} />
                </div>

                <h3
                  className="font-display text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-2"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {tier.name}
                </h3>

                <p className="font-mono text-xs text-white/55 mb-4">~&gt; {tier.subtitle}</p>
                <p className="font-body text-sm text-white/70 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                  {tier.description}
                </p>
              </div>

              <div className="pt-8 mt-6 border-t border-white/10 flex items-center justify-between">
                <span className="font-display text-lg font-bold text-[#F2EDE6]" style={{ fontFamily: 'var(--d)' }}>
                  Let&apos;s talk
                </span>
                <Link
                  href="/contact"
                  className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all ${
                    tier.recommended
                      ? 'bg-[#FF4D00] hover:bg-[#FF6002] text-white'
                      : 'border border-white/20 hover:border-[#FF4D00] text-white/85 hover:text-[#FF4D00]'
                  }`}
                >
                  <span>Discuss this scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="font-mono text-xs text-white/40 uppercase tracking-wider">
          Final pricing depends on your exact scope.
        </p>
      </div>
    </section>
  );
}
