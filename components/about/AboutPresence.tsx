'use client';

import React, { useState, useEffect, useRef } from 'react';

interface GlobalHub {
  id: string;
  city: string;
  country: string;
  region: string;
  timezone: string;
  offset: string;
  x: number;
  y: number;
  overlap: string;
  focus: string;
  isHQ?: boolean;
}

const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: 'hq',
    city: 'India Studio HQ',
    country: 'Kolkata / NCR',
    region: 'South Asia (Apex Node)',
    timezone: 'Asia/Kolkata',
    offset: 'UTC +5:30',
    x: 842,
    y: 238,
    overlap: 'Core Operations & Engineering Flagship',
    focus: 'Full Multidisciplinary Team',
    isHQ: true,
  },
  {
    id: 'sf',
    city: 'San Francisco',
    country: 'United States',
    region: 'North America',
    timezone: 'America/Los_Angeles',
    offset: 'UTC -8:00',
    x: 162,
    y: 168,
    overlap: '4.5 Hours Daily Real-Time Overlap',
    focus: 'AI Platforms & Venture Scaleups',
  },
  {
    id: 'nyc',
    city: 'New York',
    country: 'United States',
    region: 'North America',
    timezone: 'America/New_York',
    offset: 'UTC -5:00',
    x: 318,
    y: 162,
    overlap: '5 Hours Daily Real-Time Overlap',
    focus: 'B2B SaaS & Growth Marketing',
  },
  {
    id: 'lon',
    city: 'London',
    country: 'United Kingdom',
    region: 'Europe / UK',
    timezone: 'Europe/London',
    offset: 'UTC +0:00',
    x: 560,
    y: 118,
    overlap: '6.5 Hours Full Workday Co-Creation',
    focus: 'Brand Systems & Luxury Flagships',
  },
  {
    id: 'ber',
    city: 'Berlin',
    country: 'Germany',
    region: 'Central Europe',
    timezone: 'Europe/Berlin',
    offset: 'UTC +1:00',
    x: 604,
    y: 116,
    overlap: '6 Hours Full Workday Alignment',
    focus: 'Digital Engineering & E-Commerce',
  },
  {
    id: 'dxb',
    city: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    timezone: 'Asia/Dubai',
    offset: 'UTC +4:00',
    x: 742,
    y: 214,
    overlap: '7.5 Hours Near-Total Alignment',
    focus: 'Enterprise Web & Modern FinTech',
  },
  {
    id: 'sin',
    city: 'Singapore',
    country: 'Singapore',
    region: 'Asia-Pacific',
    timezone: 'Asia/Singapore',
    offset: 'UTC +8:00',
    x: 926,
    y: 298,
    overlap: '8 Hours Full Synchronous Overlap',
    focus: 'Cross-Border Scale & Web3 Commerce',
  },
];

export default function AboutPresence() {
  const sectionRef = useRef<HTMLElement>(null);
  const [istTime, setIstTime] = useState<string>('--:--:--');
  const [selectedHub, setSelectedHub] = useState<GlobalHub>(GLOBAL_HUBS[0]);
  const [hoveredHub, setHoveredHub] = useState<GlobalHub | null>(null);

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        };
        setIstTime(new Intl.DateTimeFormat('en-GB', options).format(now));
      } catch {
        setIstTime('20:00:00');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Fade-in on Scroll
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
          '.presence-fade',
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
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

  const activeDisplayHub = hoveredHub || selectedHub;

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen lg:h-[100svh] lg:min-h-[700px] lg:max-h-[1020px] flex items-center justify-center px-6 sm:px-10 lg:px-16 pt-20 pb-10 lg:pt-24 lg:pb-8 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Our Studio Location and Global Presence"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#FF4D00]/[0.03] blur-[160px] rounded-full pointer-events-none z-0" />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-center gap-5 sm:gap-6">
        
        {/* =========================================================================
            TOP ROW: Heading on Left, Supporting Copy on Right
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end presence-fade">
          <div className="lg:col-span-7 flex flex-col justify-end">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
              <span>KOLKATA &bull; GURUGRAM &bull; WORLDWIDE</span>
            </div>

            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.6vw] xl:text-[3.1rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.94]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span>ROOTED IN CRAFT.</span>
              <br />
              <span className="text-[#FF4D00]">CONNECTED EVERYWHERE.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end lg:justify-end">
            <p
              className="font-body text-sm sm:text-[15px] text-white/70 leading-relaxed max-w-lg"
              style={{ fontFamily: 'var(--b)' }}
            >
              Physical distance is obsolete when communication is continuous. From our engineering and brand design studios in India, we partner with venture-backed scaleups, enterprise leaders, and founders across North America, Europe, the Middle East, and APAC.
            </p>
          </div>
        </div>

        {/* =========================================================================
            FULL-WIDTH INTERACTIVE MAP BELOW
            ========================================================================= */}
        <div className="w-full relative presence-fade">
          <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0a0908] shadow-[0_25px_60px_rgba(0,0,0,0.85)] p-3.5 sm:p-5">
            
            {/* Header Telemetry Strip inside Map Card */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.08] font-mono text-[10px] text-white/40">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
                <span className="text-white/70 uppercase tracking-wider">
                  GLOBAL COLLABORATION MAP // 7 NODES
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline">IST {istTime}</span>
                <span className="text-[#FF4D00]">LIVE CONNECTIVITY</span>
              </div>
            </div>

            {/* SVG WORLD MAP & KINETIC ARCS (Full Width Stage) */}
            <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[46vh] min-h-[280px] max-h-[450px] bg-[#070605] rounded-xl overflow-hidden border border-white/[0.06] flex items-center justify-center">
                
                {/* SVG Visual Stage */}
                <svg
                  viewBox="0 0 1200 480"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full select-none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Beam Glow Gradients from India HQ */}
                    <linearGradient id="arcBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#FF6002" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.25" />
                    </linearGradient>

                    <radialGradient id="hqPulseGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.9" />
                      <stop offset="40%" stopColor="#FF6002" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
                    </radialGradient>

                    {/* Subtle Architectural Dot Pattern for Continents */}
                    <pattern id="mapDotGrid" width="8" height="8" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="0.9" fill="rgba(242,237,230,0.16)" />
                    </pattern>
                  </defs>

                  {/* Architectural Latitude / Longitude Subtle Grid */}
                  <g opacity="0.11">
                    <line x1="0" y1="80" x2="1200" y2="80" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="160" x2="1200" y2="160" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="240" x2="1200" y2="240" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="320" x2="1200" y2="320" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="400" x2="1200" y2="400" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />

                    <line x1="150" y1="0" x2="150" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="300" y1="0" x2="300" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="450" y1="0" x2="450" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="600" y1="0" x2="600" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="750" y1="0" x2="750" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="900" y1="0" x2="900" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="1050" y1="0" x2="1050" y2="480" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                  </g>

                  {/* Crisp Geographic World Continent Silhouettes (1200x480 Equirectangular Projection) */}
                  <g fill="url(#mapDotGrid)" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" strokeLinejoin="round">
                    {/* North America + Central America */}
                    <path d="M 78 96 L 118 74 L 185 62 L 265 56 L 334 68 L 368 88 L 348 118 L 360 138 L 330 162 L 306 184 L 274 202 L 246 206 L 236 226 L 254 248 L 268 258 L 258 266 L 236 248 L 210 226 L 182 198 L 164 176 L 148 150 L 112 132 L 78 114 Z" />
                    {/* Greenland */}
                    <path d="M 382 32 L 444 26 L 474 44 L 448 76 L 404 78 L 378 56 Z" />
                    {/* South America */}
                    <path d="M 272 266 L 312 254 L 356 268 L 392 296 L 386 332 L 364 366 L 338 402 L 316 442 L 298 446 L 288 412 L 282 368 L 268 326 L 260 288 Z" />
                    {/* UK & Ireland */}
                    <path d="M 548 104 L 564 98 L 568 122 L 552 128 L 544 116 Z" />
                    {/* Continental Europe & Scandinavia */}
                    <path d="M 576 108 L 598 76 L 626 54 L 656 58 L 664 84 L 642 98 L 668 104 L 682 126 L 658 148 L 628 154 L 604 152 L 584 158 L 562 152 L 556 132 L 574 124 Z" />
                    {/* Africa */}
                    <path d="M 556 174 L 608 168 L 654 178 L 688 194 L 708 228 L 728 242 L 706 278 L 686 322 L 660 368 L 634 388 L 610 364 L 598 320 L 586 284 L 548 262 L 534 232 L 542 198 Z" />
                    {/* Madagascar */}
                    <path d="M 712 332 L 726 328 L 724 362 L 708 360 Z" />
                    {/* Middle East, India & Eurasia */}
                    <path d="M 672 104 L 730 72 L 824 62 L 938 66 L 1044 82 L 1098 106 L 1066 138 L 1018 150 L 998 178 L 976 206 L 946 238 L 924 268 L 906 254 L 882 228 L 856 268 L 842 292 L 828 264 L 806 226 L 774 224 L 748 242 L 716 218 L 696 184 L 672 156 Z" />
                    {/* Japan */}
                    <path d="M 1034 146 L 1054 134 L 1062 156 L 1042 178 L 1026 170 Z" />
                    {/* Maritime Southeast Asia (Indonesia / Philippines) */}
                    <path d="M 914 294 L 942 288 L 968 302 L 948 318 L 916 310 Z" />
                    <path d="M 982 298 L 1014 296 L 1022 316 L 990 318 Z" />
                    {/* Australia & New Zealand */}
                    <path d="M 962 344 L 1022 334 L 1072 350 L 1084 388 L 1056 420 L 1004 424 L 962 402 L 948 370 Z" />
                    <path d="M 1112 408 L 1128 398 L 1122 432 L 1106 428 Z" />
                  </g>

                  {/* Curved Trajectory Connection Lines from India HQ (842, 238) */}
                  <g className="kinetic-arcs">
                    {/* Arc to San Francisco (162, 168) */}
                    <path
                      d="M 842 238 Q 500 32 162 168"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'sf' ? 1 : 0.45}
                    />
                    {/* Arc to New York (318, 162) */}
                    <path
                      d="M 842 238 Q 570 46 318 162"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'nyc' ? 1 : 0.45}
                    />
                    {/* Arc to London (560, 118) */}
                    <path
                      d="M 842 238 Q 700 80 560 118"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'lon' ? 1 : 0.55}
                    />
                    {/* Arc to Berlin (604, 116) */}
                    <path
                      d="M 842 238 Q 720 88 604 116"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'ber' ? 1 : 0.55}
                    />
                    {/* Arc to Dubai (742, 214) */}
                    <path
                      d="M 842 238 Q 792 184 742 214"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'dxb' ? 1 : 0.55}
                    />
                    {/* Arc to Singapore (926, 298) */}
                    <path
                      d="M 842 238 Q 896 254 926 298"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'sin' ? 1 : 0.55}
                    />
                  </g>

                  {/* Global Hub City Nodes */}
                  {GLOBAL_HUBS.map((hub) => {
                    const isSelected = activeDisplayHub.id === hub.id;
                    const isHQ = hub.isHQ;

                    const labelX =
                      hub.id === 'lon' || hub.id === 'sf' || hub.id === 'dxb'
                        ? hub.x - 12
                        : hub.x + 12;
                    const labelY =
                      hub.id === 'dxb'
                        ? hub.y + 18
                        : hub.id === 'sf'
                        ? hub.y + 16
                        : hub.id === 'sin'
                        ? hub.y + 16
                        : hub.y - 10;
                    const anchor =
                      hub.id === 'lon' || hub.id === 'sf' || hub.id === 'dxb'
                        ? 'end'
                        : 'start';

                    return (
                      <g
                        key={hub.id}
                        className="cursor-pointer transition-transform duration-300"
                        onMouseEnter={() => setHoveredHub(hub)}
                        onMouseLeave={() => setHoveredHub(null)}
                        onClick={() => setSelectedHub(hub)}
                      >
                        {/* HQ Special Radiant Radar Rings */}
                        {isHQ && (
                          <>
                            <circle cx={hub.x} cy={hub.y} r="28" fill="url(#hqPulseGrad)" className="animate-ping" opacity="0.35" />
                            <circle cx={hub.x} cy={hub.y} r="18" fill="none" stroke="#FF4D00" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
                          </>
                        )}

                        {/* Interactive Node Outer Target */}
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r={isHQ ? 8 : isSelected ? 7 : 5}
                          fill={isHQ ? '#FF4D00' : isSelected ? '#FF4D00' : '#1a1815'}
                          stroke={isHQ ? '#ffffff' : isSelected ? '#ffffff' : 'rgba(255,255,255,0.45)'}
                          strokeWidth={isSelected || isHQ ? 2 : 1.2}
                          className="transition-all duration-200"
                        />

                        {/* Inner Core Dot */}
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r={isHQ ? 3.2 : 2}
                          fill="#ffffff"
                        />

                        {/* City Label */}
                        <text
                          x={labelX}
                          y={labelY}
                          textAnchor={anchor}
                          fill={isSelected ? '#FF4D00' : isHQ ? '#F2EDE6' : 'rgba(255,255,255,0.78)'}
                          fontFamily="var(--mono)"
                          fontSize={isHQ ? '12' : '10.5'}
                          fontWeight={isSelected || isHQ ? '600' : '400'}
                          letterSpacing="0.06em"
                          className="select-none transition-colors duration-200"
                        >
                          {hub.city} {isHQ && '★'}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Floating Active Node Inspection Card (Top-Left of map viewport) */}
                <div className="absolute top-2.5 left-2.5 max-w-[240px] p-2.5 rounded-lg bg-[#0e0d0b]/95 border border-white/20 backdrop-blur-md shadow-2xl pointer-events-none transition-all duration-300">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-mono text-[9px] text-[#FF4D00] uppercase tracking-wider font-bold">
                      {activeDisplayHub.isHQ ? '★ APEX STUDIO' : 'CONNECTED REGION'}
                    </span>
                    <span className="font-mono text-[8.5px] text-white/50">
                      {activeDisplayHub.offset}
                    </span>
                  </div>
                  <h4 className="font-display text-xs font-bold text-[#F2EDE6] leading-tight mb-0.5">
                    {activeDisplayHub.city}, {activeDisplayHub.country}
                  </h4>
                  <p className="font-body text-[10.5px] text-white/70 leading-snug">
                    {activeDisplayHub.overlap}
                  </p>
                </div>

                {/* Bottom Center Indicator */}
                <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between font-mono text-[8.5px] text-white/40 pointer-events-none">
                  <span>TAP OR HOVER HUBS TO INSPECT SYNCHRONIZATION</span>
                  <span className="text-white/60">ONYT GLOBAL MESH</span>
                </div>
              </div>

              {/* Bottom Quick-Select City Pills */}
              <div className="flex flex-wrap gap-1.5 pt-3 mt-2.5 border-t border-white/[0.08]">
                {GLOBAL_HUBS.map((hub) => {
                  const isActive = activeDisplayHub.id === hub.id;
                  return (
                    <button
                      key={hub.id}
                      onClick={() => setSelectedHub(hub)}
                      onMouseEnter={() => setHoveredHub(hub)}
                      onMouseLeave={() => setHoveredHub(null)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                        isActive
                          ? 'bg-[#FF4D00] text-white font-semibold shadow-[0_0_15px_rgba(255,77,0,0.4)]'
                          : 'bg-white/[0.03] text-white/60 border border-white/10 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {hub.isHQ ? '★ ' : ''}{hub.city}
                    </button>
                  );
                })}
              </div>

            </div>
          </div>
      </div>
    </section>
  );
}