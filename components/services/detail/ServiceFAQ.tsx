'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, ArrowRight } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

export default function ServiceFAQ({ data }: { data: ServiceDetailData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold block">
            FAQ
          </span>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            {data.faqTitle}
          </h2>
          <p className="font-body text-sm sm:text-base text-white/60 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
            {data.faqSubtitle}
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#FF4D00] text-[#FF4D00] hover:bg-[#FF4D00] hover:text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all"
            >
              <span>Discuss this service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
          {data.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#FF4D00] font-semibold">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                        isOpen ? 'text-[#FF4D00]' : 'text-[#F2EDE6] group-hover:text-white'
                      }`}
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-45 border-[#FF4D00] text-[#FF4D00] bg-[#FF4D00]/10'
                        : 'border-white/15 text-white/50 group-hover:border-white/40'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden pl-8">
                    <p className="font-body text-sm sm:text-base text-white/65 leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
