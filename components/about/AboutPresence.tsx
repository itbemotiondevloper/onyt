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
    x: 657,
    y: 195,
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
    x: 155,
    y: 145,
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
    x: 275,
    y: 140,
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
    x: 450,
    y: 105,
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
    x: 485,
    y: 102,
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
    x: 585,
    y: 180,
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
    x: 710,
    y: 250,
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
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1000px] flex items-center justify-center px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Our Studio Location and Global Presence"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[600px] h-[450px] bg-[#FF4D00]/[0.025] blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-center">
        {/* 2-Column Responsive Matrix (Fitted within 1 Screen) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* =========================================================================
              LEFT COLUMN: Heading & Paragraph (Positioned cleanly right below heading)
              ========================================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-center presence-fade">
            {/* Studio Location Eyebrow */}
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-widest font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
              <span>KOLKATA &bull; GURUGRAM &bull; WORLDWIDE</span>
            </div>

            {/* Main Dominant Heading */}
            <h2
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[2.9vw] xl:text-[3.4rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.93] mb-6"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span>ROOTED IN CRAFT.</span>
              <br />
              <span className="text-[#FF4D00]">CONNECTED EVERYWHERE.</span>
            </h2>

            {/* Supporting Paragraph — Right Below Heading */}
            <p
              className="font-body text-sm sm:text-base text-white/70 leading-relaxed max-w-lg"
              style={{ fontFamily: 'var(--b)' }}
            >
              Physical distance is obsolete when communication is continuous. From our engineering and brand design studios in India, we partner with venture-backed scaleups, enterprise category leaders, and modern founders across North America, Europe, the Middle East, and Asia-Pacific.
            </p>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: Bespoke Dark-Themed Interactive ONYT Studio Map
              ========================================================================= */}
          <div className="lg:col-span-7 relative w-full presence-fade">
            <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0a0908] shadow-[0_25px_60px_rgba(0,0,0,0.85)] p-4 sm:p-5">
              
              {/* Header Telemetry Strip inside Map Card */}
              <div className="flex items-center justify-between pb-3 mb-2.5 border-b border-white/[0.08] font-mono text-[10px] text-white/40">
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

              {/* SVG WORLD MAP & KINETIC ARCS */}
              <div className="relative w-full aspect-[16/9] min-h-[260px] sm:min-h-[300px] max-h-[360px] bg-[#070605] rounded-xl overflow-hidden border border-white/[0.06] flex items-center justify-center">
                
                {/* SVG Visual Stage */}
                <svg
                  viewBox="0 0 900 420"
                  className="w-full h-full select-none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Beam Glow Gradients from India HQ */}
                    <linearGradient id="arcBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#FF6002" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
                    </linearGradient>

                    <radialGradient id="hqPulseGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.9" />
                      <stop offset="40%" stopColor="#FF6002" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Architectural Latitude / Longitude Subtle Grid */}
                  <g opacity="0.12">
                    <line x1="0" y1="70" x2="900" y2="70" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="140" x2="900" y2="140" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="210" x2="900" y2="210" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="280" x2="900" y2="280" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="0" y1="350" x2="900" y2="350" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />

                    <line x1="150" y1="0" x2="150" y2="420" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="300" y1="0" x2="300" y2="420" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="450" y1="0" x2="450" y2="420" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="600" y1="0" x2="600" y2="420" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                    <line x1="750" y1="0" x2="750" y2="420" stroke="white" strokeWidth="0.5" strokeDasharray="4 6" />
                  </g>

                  {/* Stylized Minimal Continent Geometry */}
                  <g fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8">
                    {/* North America */}
                    <path d="M 80 80 Q 140 60 260 70 Q 300 110 280 180 Q 230 200 180 170 Q 140 190 120 140 Z" />
                    {/* South America */}
                    <path d="M 230 210 Q 280 220 290 280 Q 260 360 230 380 Q 200 320 210 250 Z" />
                    {/* Europe */}
                    <path d="M 420 80 Q 510 70 520 120 Q 480 150 420 140 Q 400 110 420 80 Z" />
                    {/* Africa */}
                    <path d="M 420 160 Q 520 150 540 220 Q 510 320 460 350 Q 410 270 420 160 Z" />
                    {/* Asia & India */}
                    <path d="M 530 80 Q 750 60 810 130 Q 760 210 680 200 Q 660 240 640 210 Q 550 180 530 80 Z" />
                    {/* Southeast Asia & Australia */}
                    <path d="M 680 220 Q 740 220 740 260 Q 690 270 680 220 Z" />
                    <path d="M 720 290 Q 820 280 830 340 Q 780 380 730 360 Q 710 320 720 290 Z" />
                  </g>

                  {/* Curved Trajectory Connection Lines from India HQ (657, 195) */}
                  <g className="kinetic-arcs">
                    {/* Arc to San Francisco (155, 145) */}
                    <path
                      d="M 657 195 Q 400 30 155 145"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'sf' ? 1 : 0.45}
                    />
                    {/* Arc to New York (275, 140) */}
                    <path
                      d="M 657 195 Q 460 40 275 140"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'nyc' ? 1 : 0.45}
                    />
                    {/* Arc to London (450, 105) */}
                    <path
                      d="M 657 195 Q 550 70 450 105"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'lon' ? 1 : 0.55}
                    />
                    {/* Arc to Berlin (485, 102) */}
                    <path
                      d="M 657 195 Q 570 75 485 102"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'ber' ? 1 : 0.55}
                    />
                    {/* Arc to Dubai (585, 180) */}
                    <path
                      d="M 657 195 Q 620 150 585 180"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                      fill="none"
                      opacity={activeDisplayHub.id === 'dxb' ? 1 : 0.55}
                    />
                    {/* Arc to Singapore (710, 250) */}
                    <path
                      d="M 657 195 Q 690 215 710 250"
                      stroke="url(#arcBeamGrad)"
                      strokeWidth="1.5"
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
                            <circle cx={hub.x} cy={hub.y} r="24" fill="url(#hqPulseGrad)" className="animate-ping" opacity="0.35" />
                            <circle cx={hub.x} cy={hub.y} r="15" fill="none" stroke="#FF4D00" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
                          </>
                        )}

                        {/* Interactive Node Outer Target */}
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r={isHQ ? 7.5 : isSelected ? 6.5 : 4.5}
                          fill={isHQ ? '#FF4D00' : isSelected ? '#FF4D00' : '#1a1815'}
                          stroke={isHQ ? '#ffffff' : isSelected ? '#ffffff' : 'rgba(255,255,255,0.4)'}
                          strokeWidth={isSelected || isHQ ? 2 : 1}
                          className="transition-all duration-200"
                        />

                        {/* Inner Core Dot */}
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r={isHQ ? 3 : 1.8}
                          fill="#ffffff"
                        />

                        {/* City Label */}
                        <text
                          x={hub.x + (hub.id === 'sin' ? 10 : hub.id === 'sf' ? -10 : 8)}
                          y={hub.y + (hub.id === 'dxb' ? 16 : hub.id === 'sf' ? 14 : -8)}
                          textAnchor={hub.id === 'sf' ? 'end' : 'start'}
                          fill={isSelected ? '#FF4D00' : isHQ ? '#F2EDE6' : 'rgba(255,255,255,0.7)'}
                          fontFamily="var(--mono)"
                          fontSize={isHQ ? '10.5' : '9'}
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
                      {hub.isHQ ? '🇮🇳 ' : ''}{hub.city}
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}