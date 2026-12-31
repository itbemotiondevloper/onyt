'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';

interface Discipline {
  id: string;
  num: string;
  line1: string;
  line2: string;
  title: string;
  desc: string;
  link: string;
  startAngle: number;
  endAngle: number;
  midAngle: number;
}

const DISCIPLINES: Discipline[] = [
  {
    id: 'branding',
    num: '01',
    line1: 'BRAND',
    line2: 'IDENTITY',
    title: 'BRANDING',
    desc: 'We create identities people remember and keep them consistent on screen, in print and on the street.',
    link: '/services/brand-identity',
    startAngle: -90,
    endAngle: -18,
    midAngle: -54,
  },
  {
    id: 'digital-marketing',
    num: '02',
    line1: 'DIGITAL',
    line2: 'MARKETING',
    title: 'DIGITAL MARKETING',
    desc: 'We help you show up where your audience is searching and scrolling, with campaigns built around real business goals.',
    link: '/services/performance-marketing',
    startAngle: -18,
    endAngle: 54,
    midAngle: 18,
  },
  {
    id: 'web-app-development',
    num: '03',
    line1: 'WEB & APP',
    line2: 'DEVELOPMENT',
    title: 'WEB & APP DEVELOPMENT',
    desc: 'We design and develop fast, easy to use websites and apps that turn visitors into customers.',
    link: '/services/website-development',
    startAngle: 54,
    endAngle: 126,
    midAngle: 90,
  },
  {
    id: 'scaling-cro',
    num: '04',
    line1: 'SCALING',
    line2: '& CRO',
    title: 'SCALING & CRO',
    desc: 'We find where customers drop off, test what works and improve every step so your business can grow smarter.',
    link: '/services/scaling-cro',
    startAngle: 126,
    endAngle: 198,
    midAngle: 162,
  },
  {
    id: 'cyber-security',
    num: '05',
    line1: 'CYBER',
    line2: 'SECURITY',
    title: 'CYBER SECURITY',
    desc: 'We find weak spots and help secure your website, data and systems before problems reach your business.',
    link: '/services/cyber-security',
    startAngle: 198,
    endAngle: 270,
    midAngle: 234,
  },
];

// Helper to calculate SVG annular sector wedge paths
function getSectorPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  a1Deg: number,
  a2Deg: number
): string {
  const a1 = (a1Deg * Math.PI) / 180;
  const a2 = (a2Deg * Math.PI) / 180;

  const x1Out = cx + rOut * Math.cos(a1);
  const y1Out = cy + rOut * Math.sin(a1);
  const x2Out = cx + rOut * Math.cos(a2);
  const y2Out = cy + rOut * Math.sin(a2);

  const x1In = cx + rIn * Math.cos(a1);
  const y1In = cy + rIn * Math.sin(a1);
  const x2In = cx + rIn * Math.cos(a2);
  const y2In = cy + rIn * Math.sin(a2);

  const largeArc = Math.abs(a2Deg - a1Deg) <= 180 ? 0 : 1;

  return [
    `M ${x1In.toFixed(2)} ${y1In.toFixed(2)}`,
    `L ${x1Out.toFixed(2)} ${y1Out.toFixed(2)}`,
    `A ${rOut} ${rOut} 0 ${largeArc} 1 ${x2Out.toFixed(2)} ${y2Out.toFixed(2)}`,
    `L ${x2In.toFixed(2)} ${y2In.toFixed(2)}`,
    `A ${rIn} ${rIn} 0 ${largeArc} 0 ${x1In.toFixed(2)} ${y1In.toFixed(2)}`,
    'Z',
  ].join(' ');
}

// Helper to compute polar text coordinates
function getPolarCoord(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export default function AboutDisciplines() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wheelBorderRef = useRef<SVGCircleElement>(null);

  // Entrance animation refs
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);
  const selectorRef = useRef<HTMLDivElement>(null);
  const wheelContainerRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  // Active state management
  const [activeSector, setActiveSector] = useState<number>(0);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);

  // Sync refs to avoid stale closures in GSAP callbacks
  const activeSectorRef = useRef<number>(0);
  activeSectorRef.current = activeSector;

  const scrollTriggerRef = useRef<any>(null);

  // Synchronized Selection Handler (Scroll & Click Unified)
  const handleSelectDiscipline = useCallback((index: number) => {
    setActiveSector(index);
    activeSectorRef.current = index;

    if (scrollTriggerRef.current) {
      const st = scrollTriggerRef.current;
      // Map index (0..4) smoothly into the pinned scroll duration
      const scrollFraction = Math.min(0.95, Math.max(0.04, (index + 0.35) / DISCIPLINES.length));
      const targetScroll = st.start + scrollFraction * (st.end - st.start);
      if (typeof window !== 'undefined') {
        window.scrollTo({
          top: targetScroll,
          behavior: 'smooth',
        });
      }
    }
  }, []);

  // Keyboard navigation for accessible tabs
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      handleSelectDiscipline((index + 1) % DISCIPLINES.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSelectDiscipline((index - 1 + DISCIPLINES.length) % DISCIPLINES.length);
    }
  };

  // GSAP Animations and ScrollTrigger Setup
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
        const isDesktop = window.innerWidth >= 1024;

        // -----------------------------------------------------------------
        // 1. Initial Entrance Animation (When Section Enters Viewport)
        // -----------------------------------------------------------------
        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        });

        // Set wheel border strokeDash for SVG drawing
        if (wheelBorderRef.current) {
          const borderLength = wheelBorderRef.current.getTotalLength();
          gsap.set(wheelBorderRef.current, {
            strokeDasharray: borderLength,
            strokeDashoffset: borderLength,
          });
          entranceTl.to(
            wheelBorderRef.current,
            { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' },
            0.2
          );
        }

        entranceTl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.0
        );
        entranceTl.fromTo(
          headingRef.current,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          0.1
        );
        entranceTl.fromTo(
          supportRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          0.25
        );
        entranceTl.fromTo(
          selectorRef.current,
          { opacity: 0, x: -25 },
          { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out' },
          0.35
        );
        entranceTl.fromTo(
          wheelContainerRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
          0.2
        );
        entranceTl.fromTo(
          rightPanelRef.current,
          { opacity: 0, x: 25 },
          { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' },
          0.35
        );

        // -----------------------------------------------------------------
        // 2. Pinned Scroll-Driven Discipline Progression (Desktop & Mobile)
        // -----------------------------------------------------------------
        if (stageRef.current) {
          const pinTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: isDesktop ? '+=190%' : '+=140%',
              pin: stageRef.current,
              scrub: 0.65,
              anticipatePin: 1,
              refreshPriority: 5,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const nextIndex = Math.min(
                  DISCIPLINES.length - 1,
                  Math.max(0, Math.floor(p * DISCIPLINES.length))
                );

                if (nextIndex !== activeSectorRef.current) {
                  activeSectorRef.current = nextIndex;
                  setActiveSector(nextIndex);
                }
              },
            },
          });

          scrollTriggerRef.current = pinTl.scrollTrigger;
          ScrollTrigger.refresh();
        }
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  // Refined Editorial Content Transition when Active Sector Changes
  useEffect(() => {
    if (!rightPanelRef.current) return;
    const gsapModule = (window as any).gsap;
    if (gsapModule) {
      gsapModule.fromTo(
        rightPanelRef.current.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.05, ease: 'power2.out' }
      );
    }
  }, [activeSector]);

  const activeData = DISCIPLINES[activeSector];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--bg)] border-b border-[var(--ln)] overflow-hidden !py-0"
      aria-label="Section 04: Our Disciplines — Five Strengths, One Sharp Team"
    >
      {/* Viewport Stage: Pinned on Desktop & Mobile (100svh) */}
      <div
        ref={stageRef}
        className="relative w-full bg-[var(--bg)] h-[100svh] lg:max-h-[1080px] flex items-center lg:items-start justify-center px-5 sm:px-10 lg:px-12 xl:px-16 pt-20 pb-6 lg:!pt-20 xl:!pt-24 lg:!pb-8"
      >
        <div className="w-full max-w-[1640px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-4 xl:gap-8 items-center">
          {/* =========================================================================
              LEFT REGION: Editorial Introduction and Selector (lg:col-span-4 xl:col-span-4)
              ========================================================================= */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-center select-none z-20">
            {/* Dominant Display Heading */}
            <h2
              ref={headingRef}
              className="font-display font-bold text-2xl sm:text-4xl xl:text-[3.7rem] 2xl:text-[4.2rem] text-[var(--fg)] uppercase leading-[0.94] tracking-[-0.035em] mb-1.5 lg:mb-4"
            >
              FIVE
              <br />
              STRENGTHS.
              <br />
              <span className="text-[#FF4D00] italic">ONE SHARP TEAM.</span>
            </h2>

            {/* Supporting Copy */}
            <p
              ref={supportRef}
              className="hidden lg:block font-body text-[14.5px] sm:text-[15px] text-[var(--mut)] leading-relaxed max-w-[400px] mb-3"
            >
              Branding, digital marketing, websites &amp; apps, scaling &amp; CRO, and cyber security: everything your brand needs to stand out, sell, and stay protected.
            </p>

            <div className="mb-1 lg:mb-5">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--ac)] hover:text-[var(--fg)] transition-colors"
              >
                <span>Know More →</span>
              </Link>
            </div>

            {/* Interactive Numbered Selector */}
            <div
              ref={selectorRef}
              role="tablist"
              aria-label="Discipline Selector"
              className="hidden lg:flex flex-col gap-0.5 max-w-[380px]"
            >
              {DISCIPLINES.map((item, idx) => {
                const isActive = activeSector === idx;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    id={`discipline-tab-${idx}`}
                    aria-selected={isActive}
                    aria-controls={`discipline-panel-${idx}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleSelectDiscipline(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="group flex items-center gap-3 text-left py-0.5 focus:outline-none transition-all duration-300"
                  >
                    {/* Concentric Double-Ring / Hollow Circle Indicator */}
                    <div className="relative flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center">
                      {isActive ? (
                        <div className="w-4 h-4 rounded-full border border-[#FF4D00] flex items-center justify-center shadow-[0_0_10px_rgba(255,77,0,0.5)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-[var(--ln)] group-hover:border-[var(--fg)]/60 transition-colors" />
                      )}
                    </div>

                    {/* Number */}
                    <span
                      className={`font-mono text-sm tracking-widest transition-colors ${
                        isActive ? 'text-[var(--ac)] font-semibold' : 'text-[var(--mut)] group-hover:text-[var(--fg)]'
                      }`}
                    >
                      {item.num}
                    </span>

                    {/* Discipline Name */}
                    <span
                      className={`font-mono text-[13px] sm:text-[13.5px] tracking-wider uppercase transition-colors ${
                        isActive ? 'text-[var(--fg)] font-semibold' : 'text-[var(--mut)] group-hover:text-[var(--fg)]'
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =========================================================================
              CENTER REGION: Interactive Discipline Wheel (lg:col-span-5 xl:col-span-5 - Scaled Up & Shifted Right)
              ========================================================================= */}
          <div
            ref={wheelContainerRef}
            className="lg:col-span-5 xl:col-span-5 flex items-center justify-center relative select-none py-1 lg:py-0 lg:translate-x-8 xl:translate-x-14"
          >
            <div className="relative w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[460px] lg:h-[460px] xl:w-[530px] xl:h-[530px] 2xl:w-[580px] 2xl:h-[580px] flex items-center justify-center">
              {/* Outer Ambient Radial Glow */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none transition-all duration-700"
                style={{
                  background:
                    activeSector === 0
                      ? 'radial-gradient(circle, rgba(255,77,0,0.14) 0%, rgba(255,77,0,0) 70%)'
                      : activeSector === 1
                      ? 'radial-gradient(circle, rgba(255,96,2,0.14) 0%, rgba(255,96,2,0) 70%)'
                      : 'radial-gradient(circle, rgba(255,77,0,0.14) 0%, rgba(255,77,0,0) 70%)',
                }}
              />

              {/* Main Architectural SVG Wheel */}
              <svg
                viewBox="0 0 500 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full relative z-10 overflow-visible"
              >
                <defs>
                  {/* Active Sector Vibrant Orange Radial Gradient */}
                  <radialGradient id="activeSectorGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#7A2200" stopOpacity="0.8" />
                    <stop offset="55%" stopColor="#B33700" stopOpacity="0.9" />
                    <stop offset="85%" stopColor="#FF4D00" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FF6002" stopOpacity="1" />
                  </radialGradient>

                  {/* Active Sector Edge Glow Filter */}
                  <filter id="sectorGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Kinetic Orbital Apex Node Glow */}
                  <filter id="apexNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Center Hub Halo Glow */}
                  <radialGradient id="hubRadial" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1E1714" />
                    <stop offset="80%" stopColor="#100D0B" />
                    <stop offset="100%" stopColor="#0A0807" />
                  </radialGradient>
                </defs>

                {/* 1. Outer Architectural Border (Animated Draw on Entrance) */}
                <circle
                  ref={wheelBorderRef}
                  cx="250"
                  cy="250"
                  r="210"
                  fill="none"
                  stroke="var(--ln)"
                  strokeWidth="1"
                />

                {/* 2. Five 72-Degree Annular Sector Paths */}
                {DISCIPLINES.map((item, idx) => {
                  const isActive = activeSector === idx;
                  const isHovered = hoveredSector === idx;
                  const sectorPath = getSectorPath(250, 250, 42, 210, item.startAngle, item.endAngle);
                  const textCoord = getPolarCoord(250, 250, 140, item.midAngle);

                  return (
                    <g key={item.id} className="transition-all duration-500">
                      {/* Sector Interactive Wedge Hit Area & Fill */}
                      <path
                        d={sectorPath}
                        fill={
                          isActive
                            ? 'url(#activeSectorGrad)'
                            : isHovered
                            ? 'rgba(255,77,0,0.08)'
                            : 'var(--cd)'
                        }
                        stroke={
                          isActive
                            ? 'var(--ac)'
                            : isHovered
                            ? 'rgba(255,77,0,0.5)'
                            : 'var(--ln)'
                        }
                        strokeWidth={isActive ? 1.5 : 1}
                        filter={isActive ? 'url(#sectorGlow)' : undefined}
                        onClick={() => handleSelectDiscipline(idx)}
                        onMouseEnter={() => setHoveredSector(idx)}
                        onMouseLeave={() => setHoveredSector(null)}
                        className="cursor-pointer transition-colors duration-300"
                        role="button"
                        aria-label={`Select ${item.title}`}
                      />

                      {/* Sector Number and Name (Upright, Clean Vector Typography) */}
                      <text
                        x={textCoord.x}
                        y={textCoord.y}
                        textAnchor="middle"
                        className="pointer-events-none select-none"
                      >
                        {/* Number */}
                        <tspan
                          x={textCoord.x}
                          dy="-13"
                          fill={isActive ? '#fff' : 'var(--mut)'}
                          className="font-mono text-[12px] sm:text-[13px] tracking-widest font-semibold"
                        >
                          {item.num}
                        </tspan>

                        {/* Title Line 1 */}
                        <tspan
                          x={textCoord.x}
                          dy="16"
                          fill={isActive ? '#fff' : 'var(--fg)'}
                          className="font-display font-bold uppercase italic text-[11.5px] sm:text-[12.5px] tracking-tight"
                        >
                          {item.line1}
                        </tspan>

                        {/* Title Line 2 */}
                        <tspan
                          x={textCoord.x}
                          dy="15"
                          fill={isActive ? '#fff' : 'var(--fg)'}
                          className="font-display font-bold uppercase italic text-[11.5px] sm:text-[12.5px] tracking-tight"
                        >
                          {item.line2}
                        </tspan>
                      </text>
                    </g>
                  );
                })}

                {/* 3. Subtle Internal Sector Divider Lines */}
                {[-90, -18, 54, 126, 198].map((angle, idx) => {
                  const ptIn = getPolarCoord(250, 250, 42, angle);
                  const ptOut = getPolarCoord(250, 250, 210, angle);
                  return (
                    <line
                      key={idx}
                      x1={ptIn.x}
                      y1={ptIn.y}
                      x2={ptOut.x}
                      y2={ptOut.y}
                      stroke="var(--ln)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* 4. Kinetic Orbital Wire Arc & Radiant Orange Apex Node */}
                <g
                  style={{
                    transform: `rotate(${activeSector * 72}deg)`,
                    transformOrigin: '250px 250px',
                    transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="pointer-events-none"
                >
                  {/* Subtle Curved Wire Arc slightly outside the active sector */}
                  <path
                    d={`M ${getPolarCoord(250, 250, 226, -90).x} ${
                      getPolarCoord(250, 250, 226, -90).y
                    } A 226 226 0 0 1 ${getPolarCoord(250, 250, 226, -54).x} ${
                      getPolarCoord(250, 250, 226, -54).y
                    }`}
                    fill="none"
                    stroke="#FF6002"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.85"
                  />

                  {/* Orange Glowing Apex Node Dot */}
                  <g
                    transform={`translate(${getPolarCoord(250, 250, 226, -54).x}, ${
                      getPolarCoord(250, 250, 226, -54).y
                    })`}
                  >
                    <circle cx="0" cy="0" r="4.5" fill="#FF4D00" filter="url(#apexNodeGlow)" />
                    <circle cx="0" cy="0" r="2" fill="#FFFFFF" />
                  </g>
                </g>

                {/* 5. Central Hub with Straight onyt Logo */}
                <g className="pointer-events-none">
                  {/* Hub Background Disc */}
                  <circle
                    cx="250"
                    cy="250"
                    r="40"
                    fill="url(#hubRadial)"
                    stroke="var(--ln)"
                    strokeWidth="1.2"
                  />

                  {/* Inner Concentric Fine Ring */}
                  <circle
                    cx="250"
                    cy="250"
                    r="32"
                    fill="none"
                    stroke="rgba(255,77,0,0.3)"
                    strokeWidth="1"
                  />

                  {/* Straight Centered onyt Mark */}
                  <image
                    href="/onyt-square.png"
                    x="230"
                    y="230"
                    width="40"
                    height="40"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </g>
              </svg>
            </div>
          </div>

          {/* =========================================================================
              RIGHT REGION: Active Discipline Details (lg:col-span-3 xl:col-span-3 - Scaled Up)
              ========================================================================= */}
          <div
            ref={rightPanelRef}
            id={`discipline-panel-${activeSector}`}
            role="tabpanel"
            aria-labelledby={`discipline-tab-${activeSector}`}
            className="lg:col-span-3 xl:col-span-3 flex flex-col justify-center select-none z-20 pl-0 lg:pl-4 xl:pl-8"
          >
            {/* Active Number Indicator */}
            <div className="flex items-center gap-3.5 mb-5">
              <span className="font-mono text-base sm:text-lg text-[#FF4D00] font-semibold tracking-widest">
                {activeData.num}
              </span>
              <span className="w-10 sm:w-14 h-[1px] bg-[var(--ln)]" aria-hidden="true" />
            </div>

            {/* Active Discipline Title (Scaled Up) */}
            <h3 className="font-display font-bold text-3xl sm:text-4xl xl:text-[2.7rem] 2xl:text-[3.1rem] text-[var(--fg)] uppercase tracking-tight leading-[1.04] mb-5">
              {activeData.line1}
              <br />
              {activeData.line2}
            </h3>

            {/* Active Discipline Description (Scaled Up) */}
            <p className="font-body text-[15px] sm:text-base text-[var(--mut)] leading-relaxed max-w-[320px] sm:max-w-[380px] mb-8 sm:mb-10">
              {activeData.desc}
            </p>

            {/* Direct Action Link with Fine Underline (Scaled Up) */}
            <div>
              <Link
                href={activeData.link}
                className="group inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] tracking-[0.22em] text-[var(--fg)] uppercase pb-1.5 border-b border-[var(--ln)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors"
              >
                <span>EXPLORE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
