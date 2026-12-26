'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ABOUT_PAGE_DATA } from './aboutData';

export default function AboutWorkProof() {
  const { workProof } = ABOUT_PAGE_DATA;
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
          '.work-header',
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

  const featured = workProof.projects[0];
  const secondary = workProof.projects.slice(1);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden bg-[#070605]"
      aria-label="Our Work and Proof"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="work-header mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.98]">
              {workProof.headline}
            </h2>
            <p className="font-body text-base text-white/60 max-w-md">
              {workProof.subtext}
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Portfolio Showcase */}
        <div className="space-y-10 border-t border-white/10 pt-10">
          {/* Featured Primary Case: Large 16:9 Editorial Showcase */}
          <Link
            href={featured.href}
            className="group block relative w-full rounded-xl overflow-hidden border border-white/10 bg-white/[0.01] hover:border-[#FF4D00]/60 transition-all duration-500"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10">
              {/* Media Frame */}
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-black">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover grayscale contrast-110 brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              </div>

              {/* Case Details */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2 font-mono text-xs text-[#FF4D00]">
                    <span>{featured.num}</span>
                    <span>·</span>
                    <span className="text-white/40">{featured.category}</span>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-widest text-white/60 block mb-1">
                    {featured.client}
                  </span>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EDE6] uppercase group-hover:text-white transition-colors leading-tight mb-4">
                    {featured.title}
                  </h3>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-white/40 block mb-1">
                    COMMERCIAL IMPACT //
                  </span>
                  <div className="font-display text-2xl font-bold text-[#FF4D00]">
                    {featured.metrics}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-white/60 group-hover:text-[#FF4D00] transition-colors font-mono text-xs uppercase tracking-wider">
                  <span>EXPLORE CASE ARCHITECTURE</span>
                  <span className="text-base group-hover:translate-x-1 transition-transform">↗</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Secondary 2-Column Editorial Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondary.map((proj, idx) => (
              <Link
                key={idx}
                href={proj.href}
                className="group flex flex-col justify-between p-6 sm:p-8 rounded-xl border border-white/10 bg-white/[0.01] hover:border-[#FF4D00]/50 transition-all duration-500"
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-white/10 bg-black mb-6">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover grayscale contrast-110 brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-[#FF4D00] mb-2">
                    <span>{proj.num}</span>
                    <span>·</span>
                    <span className="text-white/40">{proj.category}</span>
                  </div>

                  <h4 className="font-display text-2xl font-bold text-[#F2EDE6] uppercase group-hover:text-white transition-colors leading-snug mb-2">
                    {proj.title}
                  </h4>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-[#FF4D00]">
                    {proj.metrics}
                  </span>
                  <span className="text-white/40 group-hover:text-[#FF4D00] group-hover:translate-x-1 transition-all text-xl">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
