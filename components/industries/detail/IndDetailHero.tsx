'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IndustryDetailData } from './industryDetailData';

export default function IndDetailHero({ data }: { data: IndustryDetailData }) {
  const sectionRef = useRef<HTMLElement>(null);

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
              <span className="relative inline-block text-[#FF4D00] pb-2">
                {data.heroTitleLine2}
                <svg
                  viewBox="0 0 320 14"
                  fill="none"
                  className="absolute left-0 bottom-0 w-full h-3 pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 2 9 Q 80 2, 160 8 T 318 6"
                    stroke="url(#indHeroUnderline)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="indHeroUnderline" x1="0" y1="0" x2="100%" y2="0">
                      <stop offset="0%" stopColor="#FF4D00" />
                      <stop offset="100%" stopColor="#FF944D" />
                    </linearGradient>
                  </defs>
                </svg>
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

          {/* Right FIG. 01 Stepped Growth Chart SVG Card */}
          <div className="lg:col-span-6 ind-hero-stagger">
            <div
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
                  {data.pipelineLabel}
                </span>
              </div>

              {/* Stepped Growth Chart SVG */}
              <svg viewBox="0 0 464 275" className="w-full h-auto select-none" fill="none">
                <defs>
                  <linearGradient id="steppedLineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#FF8540" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="barColGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Subtle Vertical Bar Columns behind each node */}
                {nodes.map((n, i) => (
                  <rect
                    key={i}
                    x={n.x - 18}
                    y={n.y}
                    width="36"
                    height={265 - n.y}
                    rx="6"
                    fill="url(#barColGrad)"
                    stroke="rgba(255,77,0,0.16)"
                    strokeWidth="1"
                  />
                ))}

                {/* Connecting Trajectory Curve */}
                <path
                  d={`M ${nodes.map((n) => `${n.x} ${n.y}`).join(' L ')}`}
                  stroke="url(#steppedLineGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />

                {/* 5 Glowing Concentric Target Nodes */}
                {nodes.map((n, i) => (
                  <g key={i} className="ind-chart-node" style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
                    <circle cx={n.x} cy={n.y} r="16" fill="rgba(255,77,0,0.14)" />
                    <circle cx={n.x} cy={n.y} r="9" fill="#0c0a08" stroke="#FF4D00" strokeWidth="2" />
                    <circle cx={n.x} cy={n.y} r="3.5" fill="#F2EDE6" />
                  </g>
                ))}
              </svg>

              {/* 5 Pill Labels along bottom */}
              <div className="grid grid-cols-5 gap-1.5 pt-3 border-t border-white/10">
                {data.pipelineNodes.map((node) => (
                  <div
                    key={node}
                    className="flex items-center justify-center gap-1.5 py-1.5 px-1 rounded-full bg-white/[0.03] border border-white/10 font-mono text-[9.5px] sm:text-[10px] text-white/80 truncate"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] flex-shrink-0" />
                    <span className="truncate">{node}</span>
                  </div>
                ))}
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
