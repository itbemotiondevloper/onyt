'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ABOUT_PAGE_DATA } from './aboutData';

export default function AboutInsights() {
  const { insights } = ABOUT_PAGE_DATA;
  const sectionRef = useRef<HTMLElement>(null);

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
          '.insights-header',
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-auto min-h-screen py-12 lg:py-0 lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1000px] flex items-center justify-center px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Studio Insights and Research"
    >
      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-center">
        {/* Section Header */}
        <div className="insights-header mb-4 lg:mb-6">
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[2.6vw] xl:text-[3rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
            style={{ fontFamily: 'var(--d)' }}
          >
            {insights.headline}
          </h2>
        </div>

        {/* Publication-Style Asymmetrical Composition (Fitted within 1 Screen) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch border-t border-white/10 pt-4 lg:pt-6">
          {/* Left Column: Featured Long-Form Essay */}
          <div className="lg:col-span-7 flex flex-col">
            <Link
              href={insights.featured.href}
              className="group flex flex-col justify-between h-full p-4 sm:p-5 lg:p-6 rounded-xl border border-white/10 bg-white/[0.01] hover:border-[#FF4D00]/50 transition-all duration-300"
            >
              <div>
                <div className="relative w-full aspect-[21/9] sm:aspect-[16/8] max-h-[220px] rounded-lg overflow-hidden border border-white/10 bg-black mb-3.5">
                  <Image
                    src={insights.featured.image}
                    alt={insights.featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover grayscale contrast-110 brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 font-mono text-[9.5px] text-white/80 bg-black/60 px-2.5 py-1 rounded border border-white/10">
                    {insights.featured.num}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-1.5 font-mono text-xs text-[#FF4D00]">
                  <span>{insights.featured.category}</span>
                  <span className="text-white/40">{insights.featured.readTime}</span>
                </div>

                <h3
                  className="font-display text-lg sm:text-xl lg:text-[1.3rem] xl:text-[1.45rem] font-bold text-[#F2EDE6] uppercase group-hover:text-white transition-colors leading-snug mb-1.5"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {insights.featured.title}
                </h3>

                <p
                  className="font-body text-xs sm:text-sm text-white/60 leading-relaxed mb-3 line-clamp-2"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {insights.featured.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-white/40 group-hover:text-[#FF4D00] transition-colors pt-2 border-t border-white/[0.06]">
                <span>READ COMPLETE ESSAY</span>
                <span className="text-sm group-hover:translate-x-1 transition-transform">↗</span>
              </div>
            </Link>
          </div>

          {/* Right Column: Stacked Editorial Articles */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-3.5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/40 block pb-1.5 border-b border-white/10">
              MORE RESEARCH ARCHIVES //
            </span>

            {insights.articles.map((art, idx) => (
              <Link
                key={idx}
                href={art.href}
                className="group flex-1 flex flex-col justify-between p-4 sm:p-4.5 rounded-xl border border-white/10 bg-white/[0.01] hover:border-[#FF4D00]/50 hover:bg-white/[0.02] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5 font-mono text-[11px]">
                    <span className="text-[#FF4D00]">{art.num}</span>
                    <span className="text-white/40">{art.readTime}</span>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 block mb-1">
                    {art.category}
                  </span>

                  <h4
                    className="font-display text-sm sm:text-base lg:text-[15px] xl:text-[1.08rem] font-bold text-[#F2EDE6] uppercase group-hover:text-white transition-colors leading-snug mb-2"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {art.title}
                  </h4>
                </div>

                <div className="flex items-center justify-end text-white/40 group-hover:text-[#FF4D00] transition-colors text-base">
                  <span className="group-hover:translate-x-1 transition-transform">↗</span>
                </div>
              </Link>
            ))}

            <div className="pt-1">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#FF4D00] uppercase tracking-wider hover:underline"
              >
                <span>VIEW ALL STUDIO ESSAYS</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
