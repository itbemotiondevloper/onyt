'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceWorkProps {
  data: ServiceDetailData;
}

export default function ServiceWork({ data }: ServiceWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const projects = data.projects;
  const currentProject = projects[activeProjectIdx] || projects[0];

  useEffect(() => {
    activeIdxRef.current = activeProjectIdx;
  }, [activeProjectIdx]);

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

      if (!isMounted || !sectionRef.current || !pinContainerRef.current) return;

      ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;
        const totalProjects = projects.length;

        if (isDesktop && totalProjects > 1) {
          // Pinned Scroll-Driven Project Window Progression
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${totalProjects * 85}%`,
            pin: pinContainerRef.current,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = Math.min(totalProjects - 1, Math.floor(p * totalProjects));

              if (idx !== activeIdxRef.current) {
                setActiveProjectIdx(idx);

                // Fluid image handoff animation
                gsap.fromTo(
                  '.project-window-image',
                  { opacity: 0.4, scale: 1.05 },
                  { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }
                );

                gsap.fromTo(
                  '.project-window-hud',
                  { opacity: 0.3, y: 15 },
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
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      id="service-work"
      className="relative w-full bg-[#070605] border-b border-white/[0.08]"
      aria-label="Cinematic Project Window"
    >
      {/* Pinned Stage Container */}
      <div
        ref={pinContainerRef}
        className="w-full h-auto min-h-screen lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1050px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-14 relative overflow-hidden"
      >
        {/* Right Ambient Flare */}
        <div className="absolute top-1/2 -right-[150px] -translate-y-1/2 w-[600px] h-[500px] bg-[#FF4D00]/[0.06] blur-[180px] rounded-full pointer-events-none z-0" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-between h-full my-auto">
          
          {/* =========================================================================
              TOP ARCHITECTURAL HEADER: Title & Quick Project Switcher
              ========================================================================= */}
          <div className="w-full flex items-center justify-between pb-6 border-b border-white/10">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold mb-1">
                PRODUCTION ARCHIVE
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.6vw] xl:text-[3.2rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-none"
                style={{ fontFamily: 'var(--d)' }}
              >
                SELECTED WORK.
              </h2>
            </div>

            {/* Quick Project Switcher */}
            <div className="flex items-center gap-2 sm:gap-4">
              {projects.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveProjectIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    activeProjectIdx === idx
                      ? 'bg-[#FF4D00] text-black font-bold shadow-[0_0_15px_rgba(255,77,0,0.4)]'
                      : 'bg-white/[0.03] text-white/50 border border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          {/* =========================================================================
              CENTER: MASSIVE CINEMATIC PROJECT WINDOW (Full-Width Visual Canvas)
              ========================================================================= */}
          <div className="w-full my-auto py-6 sm:py-8">
            <Link
              href={currentProject.link || '/contact'}
              className="group block relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[21/8.5] max-h-[480px] rounded-3xl overflow-hidden border border-white/15 bg-black shadow-[0_25px_60px_rgba(0,0,0,0.9)] cursor-pointer"
            >
              {/* Cinematic Full-Bleed Media */}
              <div className="relative w-full h-full overflow-hidden project-window-image">
                <Image
                  src={currentProject.image}
                  alt={currentProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  className="object-cover grayscale contrast-110 brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
                
                {/* Vignettes & Ambient Film Grain */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Glassmorphic HUD Over the Project */}
              <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pointer-events-none project-window-hud">
                <div>
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#FF4D00] uppercase tracking-wider font-semibold">
                    <span>{currentProject.category}</span>
                    <span>•</span>
                    <span className="text-white/60">PROJECT 0{activeProjectIdx + 1}</span>
                  </div>

                  <h3
                    className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F2EDE6] uppercase tracking-tight leading-none group-hover:text-white transition-colors"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {currentProject.title}
                  </h3>
                </div>

                <div className="pointer-events-auto">
                  <span className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/20 bg-black/60 backdrop-blur-md text-white font-mono text-xs uppercase tracking-widest font-semibold group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] group-hover:text-black transition-all duration-300 shadow-xl">
                    <span>EXPLORE PROJECT</span>
                    <span className="text-sm group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform">
                      ↗
                    </span>
                  </span>
                </div>
              </div>

              {/* Subtle Orange Glow Rim on Hover */}
              <div className="absolute inset-0 rounded-3xl border border-[#FF4D00]/0 group-hover:border-[#FF4D00]/50 transition-colors duration-500 pointer-events-none" />
            </Link>
          </div>

          {/* =========================================================================
              BOTTOM TELEMETRY STRIP: Project Counter & Scroll Directive
              ========================================================================= */}
          <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between text-white/40 font-mono text-[11px]">
            <span>SCROLL TO ADVANCE PROJECT ARCHIVE</span>
            <div className="flex items-center gap-2">
              <span className="text-[#FF4D00] font-bold">0{activeProjectIdx + 1}</span>
              <span>/</span>
              <span>0{projects.length}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
