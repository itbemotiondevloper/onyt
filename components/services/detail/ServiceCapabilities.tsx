'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceCapabilitiesProps {
  data: ServiceDetailData;
}

export default function ServiceCapabilities({ data }: ServiceCapabilitiesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const activeItem = data.capabilities[activeIndex] || data.capabilities[0];

  // Keep ref in sync for scroll callbacks
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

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

      if (!isMounted || !sectionRef.current || !pinStageRef.current) return;

      ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;
        const totalItems = data.capabilities.length;

        if (isDesktop && totalItems > 1) {
          // Pinned Scroll-Driven Capability Progression
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${totalItems * 80}%`,
            pin: pinStageRef.current,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = Math.min(totalItems - 1, Math.floor(p * totalItems));
              if (idx !== activeIndexRef.current) {
                setActiveIndex(idx);
                
                // Animate dominant text transition
                gsap.fromTo(
                  '.capability-dominant-content',
                  { opacity: 0.3, y: 18 },
                  { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
                );
              }
            },
          });
        }
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, [data.capabilities.length]);

  return (
    <section
      ref={sectionRef}
      id="service-capabilities"
      className="relative w-full bg-[#070605] border-b border-white/[0.08]"
      aria-label="Capabilities Architecture"
    >
      {/* Pinned Stage Container */}
      <div
        ref={pinStageRef}
        className="w-full h-auto min-h-screen lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1050px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-14 relative overflow-hidden"
      >
        {/* Ambient Warm Atmosphere */}
        <div className="absolute top-1/3 left-[20%] w-[600px] h-[450px] bg-[#FF4D00]/[0.025] blur-[170px] rounded-full pointer-events-none z-0" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-between h-full my-auto">
          
          {/* =========================================================================
              TOP ARCHITECTURAL STRIP: Section Title & Navigation Index
              ========================================================================= */}
          <div className="w-full flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse" />
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F2EDE6] uppercase"
                style={{ fontFamily: 'var(--d)' }}
              >
                WHAT WE DO.
              </h2>
            </div>

            {/* Capability Direct Clickable Pills */}
            <div className="flex items-center gap-2 sm:gap-3">
              {data.capabilities.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all duration-300 cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#FF4D00] text-black font-bold shadow-[0_0_15px_rgba(255,77,0,0.5)]'
                      : 'bg-white/[0.03] text-white/50 border border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                  aria-label={`Jump to capability ${item.title}`}
                >
                  {item.number}
                </button>
              ))}
            </div>
          </div>

          {/* =========================================================================
              MAIN INTERACTIVE CAPABILITY THEATER (Occupies dominant viewport)
              ========================================================================= */}
          <div className="w-full my-auto py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* LEFT: Dominant Active Capability Presentation */}
            <div className="lg:col-span-7 flex flex-col justify-center capability-dominant-content">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold">
                  CAPABILITY // {activeItem.number}
                </span>
                <span className="text-white/20">|</span>
                <span className="font-mono text-xs text-white/40 uppercase tracking-wider">
                  CORE DELIVERABLE
                </span>
              </div>

              {/* Dominant Headline */}
              <h3
                className="font-display text-4xl sm:text-6xl lg:text-[4.2vw] xl:text-[4.8rem] font-bold text-[#F2EDE6] uppercase tracking-tight leading-[0.92] mb-6"
                style={{ fontFamily: 'var(--d)' }}
              >
                {activeItem.title}
              </h3>

              {/* Expansive Editorial Copy */}
              <p
                className="font-body text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed max-w-xl mb-8 font-light"
                style={{ fontFamily: 'var(--b)' }}
              >
                {activeItem.description}
              </p>

              {/* Primary Action Button */}
              <div>
                <Link
                  href={activeItem.link || '/contact'}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-white/20 bg-white/[0.02] text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-[0_4px_20px_rgba(255,77,0,0.15)] group"
                >
                  <span>DISCUSS {activeItem.title}</span>
                  <span className="text-base group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            {/* RIGHT: Interactive Architecture Selector & Deliverables List */}
            <div className="lg:col-span-5 flex flex-col space-y-3.5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/40 block pb-2 border-b border-white/10">
                CAPABILITY MATRIX // SELECT OR SCROLL
              </span>

              {data.capabilities.map((item, idx) => {
                const isActive = activeIndex === idx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`group p-4 sm:p-5 rounded-2xl cursor-pointer transition-all duration-400 border flex items-center justify-between ${
                      isActive
                        ? 'bg-[#120F0C] border-[#FF4D00] shadow-[0_10px_30px_rgba(255,77,0,0.15)] -translate-x-1'
                        : 'bg-white/[0.015] border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive ? 'text-[#FF4D00]' : 'text-white/40 group-hover:text-white/70'
                        }`}
                      >
                        {item.number}
                      </span>
                      <div>
                        <h4
                          className={`font-display text-base sm:text-lg font-bold uppercase tracking-tight transition-colors ${
                            isActive ? 'text-[#F2EDE6]' : 'text-white/60 group-hover:text-white'
                          }`}
                          style={{ fontFamily: 'var(--d)' }}
                        >
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
                      )}
                      <span
                        className={`text-sm transition-transform duration-300 ${
                          isActive
                            ? 'text-[#FF4D00] translate-x-1'
                            : 'text-white/30 group-hover:text-white'
                        }`}
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* =========================================================================
              BOTTOM PROGRESS RAIL (Synchronized with Active State)
              ========================================================================= */}
          <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between text-white/40 font-mono text-[11px]">
            <span>SCROLL OR CLICK TO CYCLE CAPABILITIES</span>
            <div className="flex items-center gap-1.5">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <span>/</span>
              <span>{String(data.capabilities.length).padStart(2, '0')}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
