'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceFAQProps {
  data: ServiceDetailData;
}

export default function ServiceFAQ({ data }: ServiceFAQProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initAnimation = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      const ScrollTrigger = stModule.ScrollTrigger || stModule.default;

      if (!gsap || !ScrollTrigger) return;
      try {
        gsap.registerPlugin(ScrollTrigger);
      } catch {}

      if (!isMounted || !sectionRef.current) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          '.faq-industry-grid',
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="service-faqs"
      className="relative w-full h-auto min-h-screen py-20 lg:py-24 lg:min-h-[720px] flex items-center justify-center px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Frequently Asked Questions"
    >
      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-center">
        
        {/* 3-COLUMN INTEGRATED SECTION GRID (From Industry Page) */}
        <div className="faq-industry-grid grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: Title & Highlight Word
              ========================================================================= */}
          <div className="lg:col-span-4 space-y-3">
            <div className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold">
              FAQs
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.6vw] xl:text-[3.2rem] font-bold leading-[1.02] tracking-tight uppercase"
              style={{ fontFamily: 'var(--d)', color: '#F2EDE6' }}
            >
              <span>QUESTIONS &amp;</span>
              <span className="text-[#FF4D00] block">CLARITY.</span>
            </h2>

            <p
              className="font-body text-xs sm:text-sm text-white/60 leading-relaxed max-w-xs pt-1"
              style={{ fontFamily: 'var(--b)' }}
            >
              Direct, transparent answers on how we structure sprints, track unit economics, and accelerate growth.
            </p>
          </div>

          {/* =========================================================================
              CENTER COLUMN: FAQ Accordion Rows
              ========================================================================= */}
          <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
            {data.faqs.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={idx} className="transition-colors duration-200">
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-sm sm:text-base font-bold tracking-tight transition-colors duration-200 ${
                        isOpen ? 'text-[#FF4D00]' : 'text-[#F2EDE6] group-hover:text-[#FF4D00]'
                      }`}
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`w-6 h-6 rounded-full border border-white/15 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#FF4D00] text-[#FF4D00] bg-[#FF4D00]/10'
                          : 'text-white/50 group-hover:border-[#FF4D00] group-hover:text-[#FF4D00]'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p
                      className="text-xs sm:text-[13px] leading-relaxed pr-6 text-white/65"
                      style={{ fontFamily: 'var(--b)' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* =========================================================================
              RIGHT COLUMN: Studio Testimonial Card (From Industry Page)
              ========================================================================= */}
          <div
            className="lg:col-span-3 flex flex-col justify-between p-6 sm:p-7 rounded-3xl border border-white/15 min-h-[300px] sm:min-h-[320px] shadow-xl relative overflow-hidden bg-[#100D0B]"
          >
            {/* Ambient Orange Micro Glow */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#FF4D00]/10 blur-2xl pointer-events-none rounded-full" />

            <div>
              {/* Kinetic Orange Double Quote */}
              <div
                className="text-[44px] font-serif leading-none select-none mb-2 text-[#FF4D00]"
                style={{ fontFamily: 'var(--d)' }}
              >
                “
              </div>

              <blockquote
                className="text-sm sm:text-base font-medium italic leading-snug tracking-tight text-[#F2EDE6]"
                style={{ fontFamily: 'var(--d)' }}
              >
                &ldquo;ONYT transformed our acquisition efficiency within 60 days. Zero agency fluff, just relentless engineering and clear ROI.&rdquo;
              </blockquote>
            </div>

            {/* Author Block */}
            <div className="pt-6 flex items-center gap-3 border-t border-white/10 mt-4">
              <div
                className="w-9 h-9 rounded-full border flex items-center justify-center text-xs font-bold uppercase tracking-wider flex-shrink-0 bg-[#FF4D00]/15 border-[#FF4D00]/40 text-[#FF4D00]"
              >
                ON
              </div>
              <div className="text-xs">
                <div
                  className="font-bold text-[#F2EDE6]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  Marcus Vance
                </div>
                <div
                  className="font-medium text-[11px] text-white/50"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  VP Growth, Scaleup Flagship
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
