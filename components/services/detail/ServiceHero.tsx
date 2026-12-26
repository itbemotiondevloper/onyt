'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceHeroProps {
  data: ServiceDetailData;
}

export default function ServiceHero({ data }: ServiceHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const subcopyRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const arcGlowRef = useRef<SVGGElement>(null);

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initHeroAnimation = async () => {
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
        // Entrance Master Timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // 1. Reveal breadcrumb & meta
        tl.fromTo(
          '.hero-breadcrumb',
          { opacity: 0, y: -15 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.1
        );

        // 2. Vertical clip-path title reveal
        if (titleLine1Ref.current && titleLine2Ref.current) {
          tl.fromTo(
            [titleLine1Ref.current, titleLine2Ref.current],
            { y: '115%', opacity: 0 },
            { y: '0%', opacity: 1, duration: 1.0, stagger: 0.12, ease: 'power4.out' },
            0.2
          );
        }

        // 3. Supporting subcopy & tags fade-up
        if (subcopyRef.current) {
          tl.fromTo(
            subcopyRef.current,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.8 },
            0.45
          );
        }

        if (tagsRef.current) {
          tl.fromTo(
            tagsRef.current.children,
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.6, stagger: 0.08 },
            0.6
          );
        }

        // 4. Glowing Arc & Kinetic Node
        if (arcGlowRef.current) {
          tl.fromTo(
            arcGlowRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' },
            0.3
          );
        }

        // 5. Scroll Indicator
        if (scrollIndicatorRef.current) {
          tl.fromTo(
            scrollIndicatorRef.current,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.6 },
            0.8
          );
        }

        // Scroll Parallax Timeline
        gsap.to('.hero-parallax-bg', {
          y: -100,
          opacity: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.hero-title-cluster', {
          y: -60,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }, sectionRef);
    };

    initHeroAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  // Split title into two lines for dynamic words
  const titleParts = data.title.split(' ');
  const line1 = titleParts[0] || data.title;
  const line2 = titleParts.slice(1).join(' ');

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1050px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-24 sm:pt-28 pb-8 sm:pb-12 border-b border-white/[0.08] overflow-hidden bg-[#070605] select-none"
      aria-label={`${data.title} Service Hero`}
    >
      {/* Dynamic Background Ambient Glow */}
      <div className="absolute top-1/4 right-[5%] -translate-y-1/2 w-[650px] h-[550px] bg-[#FF4D00]/[0.08] blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-10 left-[15%] w-[450px] h-[350px] bg-[#FF6002]/[0.04] blur-[140px] rounded-full pointer-events-none z-0" />

      {/* SVG Kinetic 3D Curved Wave & Golden Arc with Radiant Node */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 hero-parallax-bg">
        <svg
          viewBox="0 0 1440 900"
          className="w-full h-full object-cover"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="heroArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.05" />
              <stop offset="45%" stopColor="#FF4D00" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#FF6002" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="heroRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#510F01" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#070605" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="35%" stopColor="#FF6002" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#FF4D00" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g ref={arcGlowRef}>
            {/* Architectural Dimensional Mesh Wave Curves (Reference Inspiration) */}
            <path
              d="M 280 820 C 450 780 620 620 850 560 C 1050 510 1280 540 1440 600"
              stroke="rgba(255, 77, 0, 0.2)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M 320 830 C 490 770 660 610 890 550 C 1090 500 1310 530 1440 580"
              stroke="rgba(255, 77, 0, 0.15)"
              strokeWidth="0.8"
              strokeDasharray="4 4"
              fill="none"
            />
            <path
              d="M 360 840 C 530 760 700 600 930 540 C 1130 490 1340 520 1440 560"
              stroke="rgba(255, 77, 0, 0.25)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M 400 850 C 570 750 740 590 970 530 C 1170 480 1370 510 1440 540"
              stroke="url(#heroRibbonGrad)"
              strokeWidth="24"
              fill="none"
              opacity="0.4"
            />

            {/* Signature Dominant Glowing Sweeping Arc */}
            <path
              d="M 420 860 C 650 650 880 260 960 50"
              stroke="url(#heroArcGrad)"
              strokeWidth="2.5"
              fill="none"
              className="drop-shadow-[0_0_15px_rgba(255,77,0,0.8)]"
            />

            {/* Glowing Radiant Focal Node */}
            <circle cx="960" cy="50" r="16" fill="url(#nodeGlow)" className="animate-pulse" />
            <circle cx="960" cy="50" r="4.5" fill="#ffffff" />
            <circle cx="960" cy="50" r="7" stroke="#FF4D00" strokeWidth="1.5" fill="none" />
          </g>
        </svg>
      </div>

      {/* Hero Content Stage */}
      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-between">
        
        {/* Top Row: Breadcrumb & Right Subcopy Cluster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
          
          {/* Breadcrumb Left */}
          <div className="lg:col-span-6 hero-breadcrumb">
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs tracking-widest uppercase text-white/50">
              <Link href="/services" className="hover:text-white transition-colors">
                SERVICES
              </Link>
              <span className="text-[#FF4D00]">/</span>
              <span className="text-white/80 font-semibold">{data.title}</span>
            </div>
          </div>

          {/* Subcopy & Bracketed Tags Right */}
          <div className="lg:col-span-6 flex flex-col items-start lg:items-end space-y-5">
            <div
              ref={subcopyRef}
              className="flex items-start gap-3 max-w-md text-left lg:text-left"
            >
              <span className="text-[#FF4D00] text-sm font-mono mt-0.5 select-none">—</span>
              <p
                className="font-body text-sm sm:text-base text-white/75 leading-relaxed"
                style={{ fontFamily: 'var(--b)' }}
              >
                {data.subcopy}
              </p>
            </div>

            {/* Supporting Bracketed Tags */}
            <div
              ref={tagsRef}
              className="flex flex-wrap gap-2 sm:gap-3 font-mono text-[11px] tracking-wider text-white/45"
            >
              {data.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="hover:text-white/80 transition-colors"
                >
                  [ {tag} ]
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Center / Bottom: Oversized Display Title */}
        <div className="my-auto py-6 sm:py-8 hero-title-cluster">
          <h1
            className="font-display text-[12vw] sm:text-[10vw] lg:text-[7.2vw] xl:text-[7.6rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.88] select-none"
            style={{ fontFamily: 'var(--d)' }}
          >
            <div className="overflow-hidden">
              <span ref={titleLine1Ref} className="block will-change-transform">
                {line1}
              </span>
            </div>
            {line2 && (
              <div className="overflow-hidden">
                <span ref={titleLine2Ref} className="block text-[#F2EDE6] will-change-transform">
                  {line2}
                  <span className="text-[#FF4D00] inline-block ml-1">.</span>
                </span>
              </div>
            )}
          </h1>
        </div>

        {/* Bottom Bar: Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="flex items-center justify-between pt-4 border-t border-white/[0.08]"
        >
          <div className="flex items-center gap-3">
            {/* Custom Mouse Pill Scroll Indicator */}
            <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5 bg-black/40">
              <div className="w-1 h-2 rounded-full bg-[#FF4D00] animate-bounce" />
            </div>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-white/40">
              SCROLL TO EXPLORE
            </span>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-wider text-white/30 hidden sm:block">
            ONYT STUDIO // CAPABILITY SPRINT
          </div>
        </div>

      </div>
    </section>
  );
}

