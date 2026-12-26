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
    id: 'performance-marketing',
    num: '01',
    line1: 'PERFORMANCE',
    line2: 'MARKETING',
    title: 'PERFORMANCE MARKETING',
    desc: 'Turn attention into measurable growth with data-driven, creative campaigns that deliver real business impact.',
    link: '/services/performance-marketing',
    startAngle: -95,
    endAngle: 25,
    midAngle: -35,
  },
  {
    id: 'brand-identity',
    num: '02',
    line1: 'BRAND',
    line2: 'IDENTITY',
    title: 'BRAND IDENTITY',
    desc: 'Build distinctive brand systems and memorable experiences that create long-term value.',
    link: '/services',
    startAngle: 25,
    endAngle: 145,
    midAngle: 85,
  },
  {
    id: 'digital-engineering',
    num: '03',
    line1: 'DIGITAL',
    line2: 'ENGINEERING',
    title: 'DIGITAL ENGINEERING',
    desc: 'Create scalable, high-performance digital experiences engineered for modern businesses.',
    link: '/services/custom-technology-development',
    startAngle: 145,
    endAngle: 265,
    midAngle: 205,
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
      // Map index (0, 1, 2) smoothly into the pinned scroll duration
      const scrollFraction = index === 0 ? 0.05 : index === 1 ? 0.48 : 0.92;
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
        // 2. Desktop Pinned Scroll-Driven Discipline Progression
        // -----------------------------------------------------------------
        if (isDesktop && stageRef.current) {
          const pinTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=190%',
              pin: stageRef.current,
              scrub: 0.65,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                let nextIndex = 0;
                if (p >= 0.64) nextIndex = 2;
                else if (p >= 0.32) nextIndex = 1;
                else nextIndex = 0;

                if (nextIndex !== activeSectorRef.current) {
                  activeSectorRef.current = nextIndex;
                  setActiveSector(nextIndex);
                }
              },
            },
          });

          scrollTriggerRef.current = pinTl.scrollTrigger;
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
      className="relative w-full bg-[#070605] border-b border-white/[0.08] overflow-hidden"
      aria-label="Section 04: Our Disciplines — Three Disciplines, One Momentum"
    >
      {/* Viewport Stage: Pinned on Desktop (100svh), Fluid on Mobile */}
      <div
        ref={stageRef}
        className="relative w-full min-h-[100svh] lg:h-[100svh] lg:max-h-[1080px] flex items-center justify-center px-6 sm:px-10 lg:px-12 xl:px-16 py-16 lg:py-0"
      >
        <div className="w-full max-w-[1640px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 xl:gap-8 items-center lg:-translate-y-14 xl:-translate-y-20">
          {/* =========================================================================
              LEFT REGION: Editorial Introduction and Selector (lg:col-span-4 xl:col-span-4)
              ========================================================================= */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col justify-center select-none z-20">
            {/* Dominant Display Heading (Scaled Up) */}
            <h2
              ref={headingRef}
              className="font-display font-bold text-5xl sm:text-6xl xl:text-[4.6rem] 2xl:text-[5.2rem] text-[#F2EDE6] uppercase leading-[0.93] tracking-[-0.035em] mb-6"
            >
              THREE
              <br />
              DISCIPLINES.
              <br />
              <span className="text-[#FF4D00] italic">ONE MOMENTUM.</span>
            </h2>

            {/* Supporting Copy (Scaled Up) */}
            <p
              ref={supportRef}
              className="font-body text-[15px] sm:text-base text-white/70 leading-relaxed max-w-[420px] mb-8 sm:mb-10"
            >
              Performance, brand and engineering aren&apos;t separate services for us — they&apos;re connected
              disciplines that move business forward together.
            </p>

            {/* Interactive Numbered Selector (Scaled Up) */}
            <div
              ref={selectorRef}
              role="tablist"
              aria-label="Discipline Selector"
              className="flex flex-col space-y-4 sm:space-y-5 max-w-[380px]"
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
                    className="group flex items-center gap-4 text-left py-2 focus:outline-none transition-all duration-300"
                  >
                    {/* Concentric Double-Ring / Hollow Circle Indicator */}
                    <div className="relative flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center">
                      {isActive ? (
                        <div className="w-5 h-5 rounded-full border border-[#FF4D00] flex items-center justify-center shadow-[0_0_10px_rgba(255,77,0,0.5)]">
                          <div className="w-2 h-2 rounded-full bg-[#FF4D00]" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-white/30 group-hover:border-white/60 transition-colors" />
                      )}
                    </div>

                    {/* Number */}
                    <span
                      className={`font-mono text-sm tracking-widest transition-colors ${
                        isActive ? 'text-[#FF4D00] font-semibold' : 'text-white/40 group-hover:text-white/70'
                      }`}
                    >
                      {item.num}
                    </span>

                    {/* Discipline Name */}
                    <span
                      className={`font-mono text-[13px] sm:text-[13.5px] tracking-wider uppercase transition-colors ${
                        isActive ? 'text-[#F2EDE6] font-semibold' : 'text-white/50 group-hover:text-white/85'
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
            className="lg:col-span-5 xl:col-span-5 flex items-center justify-center relative select-none py-6 lg:py-0 lg:translate-x-8 xl:translate-x-14"
          >
            <div className="relative w-[380px] h-[380px] sm:w-[460px] sm:h-[460px] xl:w-[530px] xl:h-[530px] 2xl:w-[580px] 2xl:h-[580px] flex items-center justify-center">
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
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />

                {/* 2. Three 120-Degree Annular Sector Paths */}
                {DISCIPLINES.map((item, idx) => {
                  const isActive = activeSector === idx;
                  const isHovered = hoveredSector === idx;
                  const sectorPath = getSectorPath(250, 250, 42, 210, item.startAngle, item.endAngle);
                  const textCoord = getPolarCoord(250, 250, 138, item.midAngle);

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
                            : 'rgba(16,13,11,0.5)'
                        }
                        stroke={
                          isActive
                            ? '#FF4D00'
                            : isHovered
                            ? 'rgba(255,77,0,0.5)'
                            : 'rgba(255,255,255,0.1)'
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
                          fill={isActive ? '#FF8540' : 'rgba(255,255,255,0.45)'}
                          className="font-mono text-[12px] sm:text-[13px] tracking-widest font-semibold"
                        >
                          {item.num}
                        </tspan>

                        {/* Title Line 1 */}
                        <tspan
                          x={textCoord.x}
                          dy="18"
                          fill={isActive ? '#F2EDE6' : 'rgba(255,255,255,0.85)'}
                          className="font-display font-bold uppercase italic text-[14px] sm:text-[15.5px] tracking-tight"
                        >
                          {item.line1}
                        </tspan>

                        {/* Title Line 2 */}
                        <tspan
                          x={textCoord.x}
                          dy="17"
                          fill={isActive ? '#F2EDE6' : 'rgba(255,255,255,0.85)'}
                          className="font-display font-bold uppercase italic text-[14px] sm:text-[15.5px] tracking-tight"
                        >
                          {item.line2}
                        </tspan>
                      </text>
                    </g>
                  );
                })}

                {/* 3. Subtle Internal Sector Divider Lines */}
                {[-95, 25, 145].map((angle, idx) => {
                  const ptIn = getPolarCoord(250, 250, 42, angle);
                  const ptOut = getPolarCoord(250, 250, 210, angle);
                  return (
                    <line
                      key={idx}
                      x1={ptIn.x}
                      y1={ptIn.y}
                      x2={ptOut.x}
                      y2={ptOut.y}
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* 4. Kinetic Orbital Wire Arc & Radiant Orange Apex Node */}
                <g
                  style={{
                    transform: `rotate(${activeSector * 120}deg)`,
                    transformOrigin: '250px 250px',
                    transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="pointer-events-none"
                >
                  {/* Subtle Curved Wire Arc slightly outside the active sector */}
                  <path
                    d={`M ${getPolarCoord(250, 250, 226, -95).x} ${
                      getPolarCoord(250, 250, 226, -95).y
                    } A 226 226 0 0 1 ${getPolarCoord(250, 250, 226, -62.5).x} ${
                      getPolarCoord(250, 250, 226, -62.5).y
                    }`}
                    fill="none"
                    stroke="#FF6002"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.85"
                  />

                  {/* Orange Glowing Apex Node Dot */}
                  <g
                    transform={`translate(${getPolarCoord(250, 250, 226, -62.5).x}, ${
                      getPolarCoord(250, 250, 226, -62.5).y
                    })`}
                  >
                    <circle cx="0" cy="0" r="4.5" fill="#FF4D00" filter="url(#apexNodeGlow)" />
                    <circle cx="0" cy="0" r="2" fill="#FFFFFF" />
                  </g>
                </g>

                {/* 5. Central Hub with ONYT Kinetic Lightning Bolt */}
                <g
                  style={{
                    transform: `rotate(${activeSector * 24}deg)`,
                    transformOrigin: '250px 250px',
                    transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="pointer-events-none"
                >
                  {/* Hub Background Disc */}
                  <circle
                    cx="250"
                    cy="250"
                    r="40"
                    fill="url(#hubRadial)"
                    stroke="rgba(255,255,255,0.18)"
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

                  {/* Centered Kinetic Lightning Bolt Symbol */}
                  <g transform="translate(250, 250)">
                    <path
                      d="M 1 -14 L -6 0 H 0 L -3 14 L 6 -1 H 0 Z"
                      fill="#FFFFFF"
                      className="drop-shadow-[0_2px_8px_rgba(255,255,255,0.3)]"
                    />
                  </g>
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
              <span className="w-10 sm:w-14 h-[1px] bg-white/25" aria-hidden="true" />
            </div>

            {/* Active Discipline Title (Scaled Up) */}
            <h3 className="font-display font-bold text-3xl sm:text-4xl xl:text-[2.7rem] 2xl:text-[3.1rem] text-[#F2EDE6] uppercase tracking-tight leading-[1.04] mb-5">
              {activeData.line1}
              <br />
              {activeData.line2}
            </h3>

            {/* Active Discipline Description (Scaled Up) */}
            <p className="font-body text-[15px] sm:text-base text-white/75 leading-relaxed max-w-[320px] sm:max-w-[380px] mb-8 sm:mb-10">
              {activeData.desc}
            </p>

            {/* Direct Action Link with Fine Underline (Scaled Up) */}
            <div>
              <Link
                href={activeData.link}
                className="group inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] tracking-[0.22em] text-[#F2EDE6] uppercase pb-1.5 border-b border-white/35 hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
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
