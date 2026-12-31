'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailHero({ data }: { data: IndustryDetailData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setActiveStep(4);
  }, [data.slug]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2800);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    let ctx: any;
    const run = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
      const gsapModule = await import('gsap');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      if (!gsap || !sectionRef.current) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          '.ind-hero-stagger',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out' }
        );
        gsap.fromTo(
          '.ind-chart-node',
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.55, stagger: 0.09, delay: 0.3, ease: 'back.out(1.7)' }
        );
      }, sectionRef);
    };
    run();
    return () => { if (ctx) ctx.revert(); };
  }, [data.slug]);

  const nodes = [
    { x: 64, y: 230 },
    { x: 148, y: 185 },
    { x: 232, y: 145 },
    { x: 316, y: 102 },
    { x: 400, y: 58 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[92vh] lg:h-[100svh] lg:min-h-[650px] lg:max-h-[980px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 sm:pt-32 pb-8 border-b border-white/[0.08] bg-[#070605] overflow-hidden"
    >
      <div className="absolute top-1/3 right-[8%] w-[560px] h-[420px] bg-[#FF4D00]/[0.06] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-between gap-6">
        {/* Breadcrumb */}
        <div className="ind-hero-stagger flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/45">
          <Link href="/" className="hover:text-white transition-colors">HOME</Link>
          <span className="text-[#FF4D00]">/</span>
          <Link href="/industries" className="hover:text-white transition-colors">INDUSTRIES</Link>
          <span className="text-[#FF4D00]">/</span>
          <span className="text-white/85 font-semibold">{data.name}</span>
        </div>

        {/* 12-Col Split: Left Copy + Right FIG. 01 Stepped Growth Chart */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1
              className="ind-hero-stagger font-display text-4xl sm:text-5xl lg:text-[4.4vw] xl:text-[4.8rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.92]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span className="block">{data.heroTitleLine1}</span>
              <span className="text-[#FF4D00]">
                {data.heroTitleLine2}
              </span>
            </h1>

            <p className="ind-hero-stagger font-body text-sm sm:text-base text-white/75 leading-relaxed max-w-lg" style={{ fontFamily: 'var(--b)' }}>
              {data.heroSubcopy}
            </p>

            <div className="ind-hero-stagger flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all shadow-[0_0_24px_rgba(255,77,0,0.35)]"
              >
                <span>Discuss your project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#map"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/20 hover:border-white/50 text-white/85 font-mono text-xs uppercase tracking-wider transition-all"
              >
                <span>See how it connects</span>
              </a>
            </div>
          </div>

          {/* Right Interactive FIG. 01 Stepped Growth Chart SVG Card */}
          <div className="lg:col-span-6 ind-hero-stagger">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative rounded-3xl border border-white/15 bg-[#0c0a08] p-5 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            >
              {/* Top Floating Badges */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10.5px] uppercase tracking-widest text-white/50 px-3 py-1 rounded-full border border-white/10 bg-black/60">
                  FIG. 01 · {data.name.toUpperCase()}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-[#FF4D00] px-3 py-1 rounded-full border border-[#FF4D00]/30 bg-[#FF4D00]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
                  STAGE 0{activeStep + 1} · {data.pipelineNodes[activeStep] || data.pipelineLabel}
                </span>
              </div>

              {/* Interactive Stepped Growth Chart SVG */}
              <svg viewBox="0 0 464 275" className="w-full h-auto select-none overflow-visible" fill="none">
                <defs>
                  <linearGradient id="steppedLineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#FF8540" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="barColGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="barColActiveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.06" />
                  </linearGradient>
                </defs>

                {/* Base Dashed Trajectory Line */}
                <path
                  d={`M ${nodes.map((n) => `${n.x} ${n.y}`).join(' L ')}`}
                  stroke="rgba(255,77,0,0.28)"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                {/* Active Highlighted Trajectory up to Active Step */}
                {activeStep > 0 && (
                  <path
                    d={`M ${nodes.slice(0, activeStep + 1).map((n) => `${n.x} ${n.y}`).join(' L ')}`}
                    stroke="url(#steppedLineGrad)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                )}

                {/* Animated Data Pulse along Active Trajectory */}
                {activeStep > 0 && (
                  <circle r="3" fill="#FFFFFF">
                    <animateMotion
                      dur="1.6s"
                      repeatCount="indefinite"
                      path={`M ${nodes.slice(0, activeStep + 1).map((n) => `${n.x} ${n.y}`).join(' L ')}`}
                    />
                  </circle>
                )}

                {/* Interactive Vertical Bar Columns & Target Nodes */}
                {nodes.map((n, i) => {
                  const isActive = i === activeStep;
                  const isReached = i <= activeStep;
                  return (
                    <g
                      key={i}
                      onMouseEnter={() => setActiveStep(i)}
                      onClick={() => setActiveStep(i)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={n.x - 19}
                        y={n.y}
                        width="38"
                        height={265 - n.y}
                        rx="6"
                        fill={isActive ? 'url(#barColActiveGrad)' : 'url(#barColGrad)'}
                        stroke={isActive ? '#FF4D00' : isReached ? 'rgba(255,77,0,0.28)' : 'rgba(255,255,255,0.08)'}
                        strokeWidth={isActive ? '1.5' : '1'}
                        className="transition-all duration-300"
                      />

                      <g className="ind-chart-node" style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={isActive ? '22' : '15'}
                          fill={isActive ? 'rgba(255,77,0,0.22)' : 'rgba(255,77,0,0.1)'}
                          className="transition-all duration-300"
                        />
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={isActive ? '10' : '8.5'}
                          fill="#0c0a08"
                          stroke={isReached ? '#FF4D00' : 'rgba(255,255,255,0.35)'}
                          strokeWidth={isActive ? '2.5' : '1.8'}
                          className="transition-all duration-300"
                        />
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={isActive ? '4.2' : '3'}
                          fill={isActive ? '#FFFFFF' : '#F2EDE6'}
                          className="transition-all duration-300"
                        />
                      </g>

                      {/* Floating Stage Tag above Active Node */}
                      {isActive && (
                        <g transform={`translate(${Math.min(Math.max(n.x, 54), 410)}, ${Math.max(24, n.y - 30)})`}>
                          <rect
                            x="-46"
                            y="-12"
                            width="92"
                            height="22"
                            rx="11"
                            fill="#16110e"
                            stroke="#FF4D00"
                            strokeWidth="1"
                          />
                          <text
                            x="0"
                            y="3"
                            textAnchor="middle"
                            fill="#F2EDE6"
                            fontSize="9.5"
                            fontFamily="monospace"
                            fontWeight="600"
                          >
                            {`0${i + 1} · ${(data.pipelineNodes[i] || '').slice(0, 10)}`}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* 5 Interactive Stage Pill Selectors along bottom */}
              <div className="grid grid-cols-5 gap-1.5 pt-3 border-t border-white/10">
                {data.pipelineNodes.map((node, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={node}
                      type="button"
                      onMouseEnter={() => setActiveStep(idx)}
                      onClick={() => setActiveStep(idx)}
                      className={`flex items-center justify-center gap-1.5 py-1.5 px-1 rounded-full border font-mono text-[9.5px] sm:text-[10px] truncate transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#FF4D00]/15 border-[#FF4D00] text-white font-semibold shadow-[0_0_12px_rgba(255,77,0,0.25)]'
                          : 'bg-white/[0.03] border-white/10 text-white/65 hover:border-[#FF4D00]/50 hover:text-white'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-transform ${
                          isActive ? 'bg-[#FF4D00] scale-125' : 'bg-[#FF4D00]/60'
                        }`}
                      />
                      <span className="truncate">{node}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="ind-hero-stagger flex items-center justify-between pt-4 border-t border-white/[0.08] font-mono text-[11px] uppercase tracking-widest text-white/40">
          <span>SCROLL</span>
          <span>SCROLL TO EXPLORE ~&gt;</span>
        </div>
      </div>
    </section>
  );
}
