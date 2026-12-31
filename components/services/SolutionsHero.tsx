'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface HeroNode {
  id: string;
  label: string;
  metric: string;
  highlight: string;
  kpi: string;
  curve: string;
  area: string;
  bars: number[];
  wireY: number;
}

const HERO_NODES: HeroNode[] = [
  {
    id: 'strategy',
    label: 'STRATEGY',
    metric: 'Search Visibility',
    highlight: 'Top 1% Rank',
    kpi: '3.2x Pipeline',
    curve: 'M 8 122 Q 92 116, 172 16',
    area: 'M 8 122 Q 92 116, 172 16 L 172 132 L 8 132 Z',
    bars: [16, 22, 28, 36, 44, 56, 68, 78, 90, 100],
    wireY: 38,
  },
  {
    id: 'brand',
    label: 'BRAND',
    metric: 'Brand Recall',
    highlight: '94% Lift',
    kpi: '+180% Direct',
    curve: 'M 8 118 C 60 112, 106 58, 172 22',
    area: 'M 8 118 C 60 112, 106 58, 172 22 L 172 132 L 8 132 Z',
    bars: [24, 34, 42, 52, 64, 70, 78, 86, 94, 98],
    wireY: 88,
  },
  {
    id: 'engineering',
    label: 'ENGINEERING',
    metric: 'Core Web Vitals',
    highlight: '99+ Score',
    kpi: '0.4s LCP',
    curve: 'M 8 124 C 76 120, 118 42, 172 14',
    area: 'M 8 124 C 76 120, 118 42, 172 14 L 172 132 L 8 132 Z',
    bars: [28, 40, 50, 64, 74, 84, 90, 94, 98, 100],
    wireY: 138,
  },
  {
    id: 'performance',
    label: 'PERFORMANCE',
    metric: 'Paid & CRO',
    highlight: '22x Peak ROAS',
    kpi: '-27% CPL',
    curve: 'M 8 125 Q 112 118, 172 15',
    area: 'M 8 125 Q 112 118, 172 15 L 172 132 L 8 132 Z',
    bars: [14, 20, 32, 46, 60, 74, 84, 90, 96, 100],
    wireY: 188,
  },
];

export default function SolutionsHero() {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const visualWrapperRef = useRef<HTMLDivElement>(null);
  const primaryImgRef = useRef<HTMLDivElement>(null);
  const layerAnalyticsRef = useRef<HTMLDivElement>(null);
  const layerSeoRef = useRef<HTMLDivElement>(null);
  const layerCodeRef = useRef<HTMLDivElement>(null);
  const sideTextRef = useRef<HTMLDivElement>(null);

  const [activeNodeIdx, setActiveNodeIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle interactive nodes unless user is hovering/interacting
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveNodeIdx((prev) => (prev + 1) % HERO_NODES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeNode = HERO_NODES[activeNodeIdx];

  // Mount intro animation + subtle Parallax
  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const run = async () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (!heroRef.current) return;

      ctx = gsap.context(() => {
        // Intro Timeline
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(line1Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' }, 0.25)
          .fromTo(line2Ref.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' }, 0.5)
          .fromTo(bodyRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 0.7)
          .fromTo(ctaRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 0.85)
          .fromTo(visualWrapperRef.current, { opacity: 0, scale: 0.96, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power4.out' }, 0.4)
          .fromTo(sideTextRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.0);

        // Smooth Parallax on Scroll (No sticky pinning to avoid whitespace voids)
        if (window.innerWidth >= 1024 && heroRef.current) {
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });

          if (primaryImgRef.current) {
            scrollTl.to(primaryImgRef.current, { y: 25, ease: 'none' }, 0);
          }
          if (layerAnalyticsRef.current) {
            scrollTl.to(layerAnalyticsRef.current, { y: -35, x: -10, ease: 'none' }, 0);
          }
          if (layerSeoRef.current) {
            scrollTl.to(layerSeoRef.current, { y: 30, x: 10, ease: 'none' }, 0);
          }
          if (layerCodeRef.current) {
            scrollTl.to(layerCodeRef.current, { y: -40, ease: 'none' }, 0);
          }
        }
      }, heroRef);
    };

    run();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full bg-[var(--bg)] text-[var(--fg)] border-b border-[var(--ln)] overflow-hidden pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24"
      aria-label="Ideas to Impact"
    >
      {/* Right-edge vertical indicator */}
      <div
        ref={sideTextRef}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden xl:flex flex-col items-center gap-6 opacity-0 pointer-events-none"
        aria-hidden
      >
        <span
          className="text-[10px] tracking-[0.22em] text-[var(--mut)] uppercase select-none"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            fontFamily: 'var(--b)',
          }}
        >
          Digital Solutions — Ideas to Impact.
        </span>
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-px h-8 bg-[var(--ln)] relative overflow-hidden">
            <div className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-[var(--ac)]" />
          </div>
          <span className="text-[9px] tracking-[0.18em] text-[var(--mut)] uppercase">Scroll</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ── LEFT COLUMN (Typography) ── */}
          <div className="lg:col-span-6 flex flex-col gap-6 z-20">
            {/* Headline */}
            <h1
              className="font-bold text-[var(--fg)] leading-[0.92] tracking-[-0.04em]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span className="block overflow-hidden pb-1">
                <span
                  ref={line1Ref}
                  className="block opacity-0"
                  style={{ fontSize: 'clamp(54px, 7.5vw, 120px)' }}
                >
                  Ideas to
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  ref={line2Ref}
                  className="block opacity-0 text-[var(--ac)]"
                  style={{ fontSize: 'clamp(58px, 8vw, 130px)' }}
                >
                  Impact.
                </span>
              </span>
            </h1>

            {/* Body */}
            <div ref={bodyRef} className="opacity-0 max-w-[460px]">
              <p
                className="text-[16px] leading-relaxed text-[var(--mut)] font-normal"
                style={{ fontFamily: 'var(--b)' }}
              >
                Strategy, creativity, technology and data &mdash;<br className="hidden sm:inline" />
                brought together to help your business grow sustainably.
              </p>
            </div>

            {/* CTA + Social Proof */}
            <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-[var(--ac)] text-white text-[13px] font-semibold rounded-full px-7 py-3.5 hover:bg-[var(--a2)] transition-all duration-200 shadow-md shadow-[var(--ac)]/25 group"
                style={{ fontFamily: 'var(--b)' }}
              >
                Let&apos;s Talk
                <span className="text-[15px] group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['#ff4d00', '#ff6002', '#510f01', '#8f8780'].map((bg, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-[var(--cd)] shadow-xs"
                      style={{ background: bg }}
                    />
                  ))}
                </div>
                <span
                  className="text-[11.5px] text-[var(--mut)] font-medium"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  Integrated Digital Capabilities
                </span>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN — Layered Spatial Visual Ecosystem ── */}
          <div
            ref={visualWrapperRef}
            className="lg:col-span-6 relative flex items-center justify-center opacity-0 mt-4 lg:mt-0"
          >
            <div className="relative w-full max-w-[580px] aspect-[4/3]">

              {/* Background technical code fragment layer */}
              <div
                ref={layerCodeRef}
                className="absolute -top-4 -right-4 w-[56%] p-4 bg-[var(--cd)] text-[var(--fg)] rounded-xl shadow-2xl z-0 transform rotate-[-2deg] border border-[var(--ln)] hidden sm:block"
              >
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  <span className="text-[9px] text-[var(--mut)] ml-2 font-mono">architecture.ts</span>
                </div>
                <pre className="text-[10px] font-mono leading-tight text-[var(--mut)]">
                  <code>
                    <span className="text-[var(--ac)]">export const</span> system = &#123;<br />
                    &nbsp;&nbsp;strategy: <span className="text-emerald-500">&apos;outcomes&apos;</span>,<br />
                    &nbsp;&nbsp;stack: [<span className="text-emerald-500">&apos;web&apos;</span>, <span className="text-emerald-500">&apos;seo&apos;</span>, <span className="text-emerald-500">&apos;ai&apos;</span>]<br />
                    &#125;;
                  </code>
                </pre>
              </div>

              {/* Secondary Analytics Panel layer (behind, left offset) */}
              <div
                ref={layerAnalyticsRef}
                className="absolute bottom-4 -left-4 w-[60%] p-4 bg-[var(--cd)]/95 backdrop-blur-md rounded-xl shadow-2xl border border-[var(--ln)] z-10 hidden sm:block transform rotate-[1deg]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-[var(--fg)] uppercase tracking-wider">Organic Growth</span>
                  <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">+142% YoY</span>
                </div>
                <div className="h-14 w-full flex items-end gap-1.5 pt-2">
                  {[35, 45, 40, 65, 55, 80, 75, 95, 90, 110].map((val, idx) => (
                    <div
                      key={idx}
                      className="flex-1 bg-[var(--fg)] rounded-t-xs transition-all duration-300"
                      style={{ height: `${val}%`, opacity: 0.25 + (idx / 10) * 0.75 }}
                    />
                  ))}
                </div>
              </div>

              {/* Primary Browser Surface (Front layer) */}
              <div
                ref={primaryImgRef}
                className="relative z-20 w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-[var(--ln)] bg-[var(--cd)] transform transition-transform duration-500"
              >
                {/* Browser top header */}
                <div className="w-full bg-[var(--cd)] px-4 py-2.5 flex items-center justify-between border-b border-[var(--ln)]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--ln)]" />
                  </div>
                  <div className="bg-[var(--bg)] px-4 py-1 rounded-md text-[10px] font-mono text-[var(--mut)] tracking-wide border border-[var(--ln)]">
                    onyt.in / services
                  </div>
                  <div className="w-12" />
                </div>

                {/* Interactive SVG & Live Growth Ecosystem */}
                <div
                  className="relative w-full h-[calc(100%-37px)] bg-[var(--bg)] p-4 sm:p-5 flex items-center justify-between gap-2 select-none overflow-hidden"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  {/* Subtle Engineering Blueprint Grid */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, var(--ln) 1px, transparent 1px), linear-gradient(to bottom, var(--ln) 1px, transparent 1px)',
                      backgroundSize: '26px 26px',
                    }}
                  />

                  {/* Left Column: 4 Interactive Capability Nodes */}
                  <div className="relative z-10 w-[44%] flex flex-col gap-2.5">
                    {HERO_NODES.map((node, idx) => {
                      const isActive = idx === activeNodeIdx;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onMouseEnter={() => setActiveNodeIdx(idx)}
                          onClick={() => setActiveNodeIdx(idx)}
                          className={`group relative flex items-center justify-between px-3 py-2.5 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'bg-[var(--cd)] border-[var(--ac)] shadow-[0_0_18px_rgba(255,77,0,0.22)]'
                              : 'bg-[var(--cd)]/70 border-[var(--ln)] hover:border-[var(--ac)]/50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {/* Crisp SVG Icon */}
                            <svg
                              viewBox="0 0 24 24"
                              className={`w-4 h-4 shrink-0 transition-colors ${
                                isActive ? 'text-[var(--ac)]' : 'text-[var(--fg)]/75'
                              }`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              {idx === 0 && (
                                <>
                                  <path d="M12 3L4 19h16L12 3z" />
                                  <path d="M12 9v10M8 14l4-3 4 3" />
                                </>
                              )}
                              {idx === 1 && (
                                <>
                                  <path d="M5 5l14 14M19 5L5 19" />
                                  <rect x="9" y="9" width="6" height="6" rx="1" />
                                </>
                              )}
                              {idx === 2 && (
                                <>
                                  <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5 12 3" />
                                  <circle cx="12" cy="12" r="2.5" />
                                </>
                              )}
                              {idx === 3 && (
                                <>
                                  <path d="M4 18L10 12L14 15L20 6" />
                                  <path d="M16 6h4v4" />
                                </>
                              )}
                            </svg>
                            <span
                              className={`font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider truncate transition-colors ${
                                isActive ? 'text-[var(--fg)]' : 'text-[var(--mut)] group-hover:text-[var(--fg)]'
                              }`}
                            >
                              {node.label}
                            </span>
                          </div>

                          {/* Terminal Dot */}
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 transition-all duration-300 ${
                              isActive
                                ? 'bg-[var(--ac)] shadow-[0_0_8px_#FF4D00] scale-110'
                                : 'bg-[var(--ac)]/40'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Center SVG Wire Routing Hub */}
                  <div className="relative z-10 w-[12%] h-[226px] flex items-center justify-center pointer-events-none">
                    <svg viewBox="0 0 60 226" className="w-full h-full overflow-visible">
                      {HERO_NODES.map((node, idx) => {
                        const isActive = idx === activeNodeIdx;
                        const pathD = `M 0 ${node.wireY} C 26 ${node.wireY}, 20 113, 34 113`;
                        return (
                          <g key={node.id}>
                            <path
                              d={pathD}
                              fill="none"
                              stroke={isActive ? '#FF4D00' : 'var(--ln)'}
                              strokeWidth={isActive ? '1.8' : '1'}
                              className="transition-all duration-300"
                            />
                            {isActive && (
                              <circle r="2.5" fill="#FF4D00">
                                <animateMotion dur="1.1s" repeatCount="indefinite" path={pathD} />
                              </circle>
                            )}
                          </g>
                        );
                      })}
                      {/* Hub to Chart Output Line */}
                      <path
                        d="M 34 113 L 60 113"
                        fill="none"
                        stroke="#FF4D00"
                        strokeWidth="1.8"
                      />
                      {/* Central Hub Node */}
                      <circle cx="34" cy="113" r="8" fill="var(--cd)" stroke="var(--ln)" strokeWidth="1" />
                      <circle cx="34" cy="113" r="3.5" fill="#FF4D00" />
                    </svg>
                  </div>

                  {/* Right Column: Live Interactive Growth Chart */}
                  <div className="relative z-10 w-[44%] h-[226px] rounded-xl border border-[var(--ln)] bg-[var(--cd)]/90 p-3 flex flex-col justify-between overflow-hidden">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--mut)] truncate">
                        {activeNode.label}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[var(--ac)]">
                        {activeNode.kpi}
                      </span>
                    </div>

                    {/* SVG Growth Curve */}
                    <svg viewBox="0 0 180 135" className="w-full flex-1 overflow-visible">
                      <defs>
                        <linearGradient id="heroChartArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Subtle Y-axis ticks */}
                      {[25, 55, 85, 115].map((y) => (
                        <line
                          key={y}
                          x1="6"
                          y1={y}
                          x2="174"
                          y2={y}
                          stroke="var(--ln)"
                          strokeWidth="0.6"
                          strokeDasharray="2 3"
                        />
                      ))}
                      <path
                        d={activeNode.area}
                        fill="url(#heroChartArea)"
                        className="transition-all duration-500"
                      />
                      <path
                        d={activeNode.curve}
                        fill="none"
                        stroke="#FF4D00"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                      <circle
                        cx="172"
                        cy={activeNodeIdx === 0 ? 16 : activeNodeIdx === 1 ? 22 : activeNodeIdx === 2 ? 14 : 15}
                        r="3.2"
                        fill="#FF4D00"
                      />
                    </svg>

                    {/* Bottom Mini Bars */}
                    <div className="h-7 w-full flex items-end gap-1 pt-1">
                      {activeNode.bars.map((val, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t-[2px] transition-all duration-500"
                          style={{
                            height: `${val}%`,
                            background: idx >= 7 ? 'var(--ac)' : 'var(--ln)',
                            opacity: idx >= 7 ? 0.95 : 0.65,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Live Metric Pill (front right overlay) */}
              <div
                ref={layerSeoRef}
                className="absolute -bottom-3 right-6 z-30 bg-[var(--cd)]/95 backdrop-blur-md px-4 py-2.5 rounded-full shadow-xl border border-[var(--ln)] flex items-center gap-3 transition-all duration-300"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--ac)] animate-pulse" />
                <span className="text-[11px] font-semibold text-[var(--fg)]">
                  {activeNode.metric}: <span className="text-[var(--ac)]">{activeNode.highlight}</span>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
