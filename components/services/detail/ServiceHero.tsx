'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

export default function ServiceHero({ data }: { data: ServiceDetailData }) {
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
          '.svc-hero-stagger',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out' }
        );
      }, sectionRef);
    };
    run();
    return () => { if (ctx) ctx.revert(); };
  }, [data.slug]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[92vh] lg:h-[100svh] lg:min-h-[650px] lg:max-h-[980px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 sm:pt-32 pb-8 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
    >
      <div className="absolute top-1/3 right-[8%] w-[560px] h-[420px] bg-[#FF4D00]/[0.06] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-between gap-6">
        {/* Top Row: Breadcrumb + Tags */}
        <div className="svc-hero-stagger flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
            <span className="text-[#FF4D00]">/</span>
            <Link href="/services" className="hover:text-white transition-colors">SERVICES</Link>
            <span className="text-[#FF4D00]">/</span>
            <span className="text-white/85 font-semibold">{data.title}</span>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px] text-white/45">
            {data.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.02]">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 12-Col Split: Left Headline + Right FIG. 02 Wireframe Browser Diagram */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1
              className="svc-hero-stagger font-display text-4xl sm:text-5xl lg:text-[4.4vw] xl:text-[4.8rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.92]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span className="block">{data.heroTitleLine1}</span>
              <span className="relative inline-block text-[#FF4D00] pb-2">
                {data.heroTitleLine2}
                <svg viewBox="0 0 320 14" fill="none" className="absolute left-0 bottom-0 w-full h-3" preserveAspectRatio="none">
                  <path d="M 2 9 Q 80 2, 160 8 T 318 6" stroke="#FF4D00" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="svc-hero-stagger font-body text-sm sm:text-base text-white/75 leading-relaxed max-w-lg" style={{ fontFamily: 'var(--b)' }}>
              {data.subcopy}
            </p>

            <div className="svc-hero-stagger flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all shadow-[0_0_24px_rgba(255,77,0,0.35)]"
              >
                <span>Discuss your project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#build"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/20 hover:border-white/50 text-white/85 font-mono text-xs uppercase tracking-wider transition-all"
              >
                <span>See what we build</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right FIG. 02 Wireframe Browser + Conversion Cart Diagram */}
          <div className="lg:col-span-6 svc-hero-stagger">
            <div
              className="relative rounded-3xl border border-white/15 bg-[#0c0a08] p-5 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10.5px] uppercase tracking-widest text-white/50 px-3 py-1 rounded-full border border-white/10 bg-black/60">
                  FIG. 02 · SERVICE
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-[#FF4D00] px-3 py-1 rounded-full border border-[#FF4D00]/30 bg-[#FF4D00]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-ping" />
                  LIVE SYSTEM
                </span>
              </div>

              <svg viewBox="0 0 460 265" className="w-full h-auto select-none" fill="none">
                {/* Browser Window */}
                <rect x="14" y="18" width="275" height="205" rx="14" fill="#120f0d" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
                <line x1="14" y1="44" x2="289" y2="44" stroke="rgba(255,255,255,0.1)" />
                <circle cx="32" cy="31" r="3.5" fill="#FF4D00" />
                <circle cx="44" cy="31" r="3.5" fill="rgba(255,255,255,0.2)" />
                <circle cx="56" cy="31" r="3.5" fill="rgba(255,255,255,0.2)" />

                {/* 3 Product / Feature Cards inside Browser */}
                {[0, 1, 2].map((c) => (
                  <g key={c}>
                    <rect
                      x={28 + c * 84}
                      y="60"
                      width="74"
                      height="82"
                      rx="8"
                      fill={c === 1 ? 'rgba(255,77,0,0.14)' : 'rgba(255,255,255,0.03)'}
                      stroke={c === 1 ? '#FF4D00' : 'rgba(255,255,255,0.12)'}
                    />
                    <rect x={36 + c * 84} y="70" width="58" height="36" rx="5" fill={c === 1 ? 'rgba(255,77,0,0.22)' : 'rgba(255,255,255,0.06)'} />
                    <rect x={36 + c * 84} y="114" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.35)" />
                    <rect x={36 + c * 84} y="125" width="32" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
                  </g>
                ))}

                {/* Wavy Growth Curve across bottom of browser */}
                <path d="M 28 198 Q 95 190, 145 170 T 272 152" stroke="#FF4D00" strokeWidth="2.5" strokeLinecap="round" />

                {/* Trajectory Arcs Flying into Conversion Target / Cart */}
                <path d="M 289 96 C 325 76, 345 76, 368 96" stroke="#FF4D00" strokeWidth="1.8" strokeDasharray="4 4" />
                <path d="M 289 136 C 325 148, 345 148, 368 128" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Right Wireframe Cart / Conversion Box */}
                <rect x="358" y="64" width="88" height="92" rx="16" fill="#140e0b" stroke="#FF4D00" strokeWidth="1.8" />
                <rect x="374" y="84" width="24" height="24" rx="5" fill="rgba(255,77,0,0.25)" stroke="#FF4D00" />
                <rect x="404" y="84" width="24" height="24" rx="5" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
                <rect x="374" y="116" width="54" height="22" rx="6" fill="rgba(255,77,0,0.15)" />

                {/* Green/Orange Checkmark Badge */}
                <circle cx="436" cy="68" r="13" fill="#FF4D00" />
                <path d="M 430 68 L 434 72 L 442 64" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                {/* Checkout Confirmation Pill below */}
                <rect x="336" y="176" width="110" height="38" rx="19" fill="#120f0d" stroke="rgba(255,255,255,0.16)" />
                <rect x="350" y="191" width="50" height="7" rx="3.5" fill="rgba(255,255,255,0.28)" />
                <circle cx="424" cy="195" r="9" fill="#FF4D00" />
                <path d="M 420 195 L 423 198 L 428 192" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[10px] text-white/50">
                <span>• {data.title.toUpperCase()}</span>
                <span className="text-[#FF4D00]">CONVERSION READY ✓</span>
              </div>
            </div>
          </div>
        </div>

        <div className="svc-hero-stagger flex items-center justify-between pt-4 border-t border-white/[0.08] font-mono text-[11px] uppercase tracking-widest text-white/40">
          <span>SCROLL</span>
          <span>SCROLL TO EXPLORE ~&gt;</span>
        </div>
      </div>
    </section>
  );
}
