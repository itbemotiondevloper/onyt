'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceFinalCTAProps {
  data: ServiceDetailData;
}

export default function ServiceFinalCTA({ data }: ServiceFinalCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        });

        if (headlineRef.current) {
          tl.fromTo(
            headlineRef.current.children,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power4.out' }
          );
        }

        if (contentRef.current) {
          tl.fromTo(
            contentRef.current.children,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
            0.4
          );
        }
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
      id="service-final-cta"
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1050px] flex flex-col justify-center items-center text-center px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Start a Project CTA"
    >
      {/* Radiant Ambient Core Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#FF4D00]/[0.05] blur-[180px] rounded-full pointer-events-none z-0" />

      {/* SVG Subtle Horizon Curve Arc */}
      <div className="absolute bottom-0 inset-x-0 w-full h-[140px] pointer-events-none z-0">
        <svg
          viewBox="0 0 1440 140"
          className="w-full h-full object-cover"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 140 C 450 30 990 30 1440 140"
            stroke="url(#finalCtaHorizon)"
            strokeWidth="2"
            fill="none"
          />
          <defs>
            <linearGradient id="finalCtaHorizon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#FF4D00" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-[1200px] w-full mx-auto relative z-10 flex flex-col items-center justify-center my-auto">
        
        {/* Tiny Metadata Kicker */}
        <div className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold mb-6 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
          <span>INITIATE PARTNERSHIP</span>
        </div>

        {/* =========================================================================
            MASSIVE DOMINANT FULL-SCREEN CLOSING HEADLINE
            ========================================================================= */}
        <h2
          ref={headlineRef}
          className="font-display text-[8.5vw] sm:text-[7.5vw] lg:text-[6vw] xl:text-[6.8rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.88] select-none text-center mb-8"
          style={{ fontFamily: 'var(--d)' }}
        >
          <span className="block">{data.ctaTitleWhite}</span>
          <span className="block text-[#FF4D00]">{data.ctaTitleOrange}</span>
        </h2>

        {/* Supporting Narrative & Prominent Magnetic Action Button */}
        <div ref={contentRef} className="flex flex-col items-center space-y-8 max-w-xl mx-auto">
          <p
            className="font-body text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed font-light"
            style={{ fontFamily: 'var(--b)' }}
          >
            {data.ctaSubcopy}
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white font-mono text-xs sm:text-sm uppercase tracking-widest font-bold transition-all duration-300 shadow-[0_0_35px_rgba(255,77,0,0.4)] hover:shadow-[0_0_50px_rgba(255,77,0,0.65)] active:scale-[0.98]"
          >
            <span>{data.ctaButtonText || 'START A PROJECT'}</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}
