'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function AboutStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Region A: The Idea
  const ideasTextRef = useRef<HTMLHeadingElement>(null);
  const areNothingRef = useRef<HTMLDivElement>(null);

  // Region B: The Creative Artifacts (Paper Planes)
  const plane1Ref = useRef<HTMLDivElement>(null);
  const plane2Ref = useRef<HTMLDivElement>(null);
  const orbitPathRef = useRef<SVGPathElement>(null);
  const orbitNodeRef = useRef<SVGGElement>(null);

  // Region C: The Movement
  const untilTheyRef = useRef<HTMLDivElement>(null);
  const moveTextRef = useRef<HTMLHeadingElement>(null);

  // Lower Editorial Band
  const lowerDividerRef = useRef<HTMLDivElement>(null);
  const lowerBandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initOriginAnimation = async () => {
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

        if (isDesktop && stageRef.current) {
          // =========================================================================
          // DESKTOP: 4-STAGE PINNED SCROLL-DRIVEN NARRATIVE TIMELINE
          // =========================================================================
          // Entrance as section enters viewport from the video section (prevents blank gap)
          gsap.fromTo(
            [ideasTextRef.current, areNothingRef.current],
            { x: -35, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 72%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=95%',
              pin: stageRef.current,
              scrub: 0.5,
              anticipatePin: 1,
            },
          });

          // Prep Orbital Path Stroke for Drawing
          if (orbitPathRef.current) {
            const length = orbitPathRef.current.getTotalLength();
            gsap.set(orbitPathRef.current, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          }

          // Initial States for pinned kinetic sequence
          gsap.set(plane1Ref.current, { x: -70, y: -35, opacity: 0, scale: 0.92 });
          gsap.set(plane2Ref.current, { x: 70, y: 35, opacity: 0, scale: 0.92 });
          gsap.set(untilTheyRef.current, { y: 20, opacity: 0 });
          gsap.set(moveTextRef.current, { x: 90, opacity: 0 });
          gsap.set(orbitNodeRef.current, { scale: 0, opacity: 0 });
          gsap.set(lowerDividerRef.current, { scaleX: 0, transformOrigin: 'left center' });
          gsap.set(lowerBandRef.current, { y: 28, opacity: 0 });

          // ----------------------------------------------------
          // STAGE 01: The Idea (0.0 -> 0.25)
          // "IDEAS" reveals horizontally, followed by "ARE NOTHING"
          // ----------------------------------------------------
          tl.to(
            ideasTextRef.current,
            { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' },
            0.0
          );
          tl.to(
            areNothingRef.current,
            { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
            0.1
          );

          // ----------------------------------------------------
          // STAGE 02: Creative Process & Artifacts Assembly (0.2 -> 0.6)
          // Paper planes slide into place diagonally; orbit draws
          // ----------------------------------------------------
          tl.to(
            plane1Ref.current,
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' },
            0.2
          );
          tl.to(
            plane2Ref.current,
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' },
            0.25
          );

          if (orbitPathRef.current) {
            tl.to(
              orbitPathRef.current,
              { strokeDashoffset: 0, duration: 0.4, ease: 'power1.inOut' },
              0.25
            );
          }
          if (orbitNodeRef.current) {
            tl.to(
              orbitNodeRef.current,
              { scale: 1, opacity: 1, duration: 0.2, ease: 'back.out(2)' },
              0.55
            );
          }

          // ----------------------------------------------------
          // STAGE 03: Kinetic Moment (0.55 -> 0.8)
          // "UNTIL THEY" reveals, "MOVE." sweeps in with orange dominance
          // ----------------------------------------------------
          tl.to(
            untilTheyRef.current,
            { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
            0.55
          );
          tl.to(
            moveTextRef.current,
            { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' },
            0.6
          );

          // ----------------------------------------------------
          // STAGE 04: Meaning and Resolution (0.75 -> 1.0)
          // Lower band and studio creed settle into static approved design
          // ----------------------------------------------------
          tl.to(
            lowerDividerRef.current,
            { scaleX: 1, duration: 0.25, ease: 'power2.out' },
            0.75
          );
          tl.to(
            lowerBandRef.current,
            { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' },
            0.8
          );
        } else {
          // Mobile & Tablet fallback: crisp scroll entrance without full-page pinning
          gsap.fromTo(
            [ideasTextRef.current, areNothingRef.current, plane1Ref.current, plane2Ref.current, untilTheyRef.current, moveTextRef.current, lowerBandRef.current],
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      }, sectionRef);
    };

    initOriginAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--bg)] overflow-hidden"
      aria-label="Section 03: Our Origin — Ideas Are Nothing Until They Move"
    >
      {/* Pinned Desktop Viewport Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-[100svh] min-h-[600px] max-h-[1080px] flex flex-col justify-between overflow-hidden px-6 sm:px-10 lg:px-16"
      >
        {/* =========================================================================
            DESKTOP 1:1 REPRODUCTION CANVAS (lg: 1024px+)
            Exact Ground-Truth Coordinates Shifted Up to Fit Single Viewport Comfortably
            ========================================================================= */}
        <div className="hidden lg:block relative w-full h-full select-none">
          {/* Region A: The Idea (Left - Shifted up) */}
          <div className="absolute left-[8.2%] top-[11%] z-30">
            <h2
              ref={ideasTextRef}
              className="font-display font-bold text-[var(--fg)] text-[6vw] xl:text-[6.4rem] 2xl:text-[7.4rem] uppercase italic leading-none tracking-[-0.035em] drop-shadow-md"
            >
              IDEAS
            </h2>

            <div
              ref={areNothingRef}
              className="flex items-center gap-3 mt-2.5 ml-1 font-mono text-xs sm:text-[13px] uppercase tracking-[0.28em] text-[var(--mut)]"
            >
              <span>ARE NOTHING</span>
              <span className="w-8 h-[1px] bg-white/25" aria-hidden="true" />
            </div>
          </div>

          {/* Region B: The Creative Artifacts & Kinetic Orbital Loop (Center - Shifted up) */}
          <div className="absolute inset-0 pointer-events-none">
            {/* SVG Kinetic Orbital Wireframe Trajectory */}
            <svg
              viewBox="0 0 1672 941"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full absolute inset-0"
            >
              <defs>
                <linearGradient id="originOrbitGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="#FF6002" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.3" />
                </linearGradient>
                <filter id="originNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g transform="translate(0, -110)">
                {/* Orbital Ellipse Trajectory Path */}
                <path
                  ref={orbitPathRef}
                  d="M 380 640 C 290 620 340 440 590 320 C 820 210 1140 160 1264 214 C 1380 270 1240 480 940 580 C 720 650 490 655 380 640"
                  stroke="url(#originOrbitGrad)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Radiant Orange Apex Node (Exact x=1264.6, y=214.4) */}
                <g ref={orbitNodeRef}>
                  <circle cx="1264.6" cy="214.4" r="5" fill="#FF4D00" filter="url(#originNodeGlow)" />
                  <circle cx="1264.6" cy="214.4" r="2" fill="#FFFFFF" />
                </g>
              </g>
            </svg>

            {/* Plane 1: Strategy Paper Notes (Left Plane - Shifted up) */}
            <div
              ref={plane1Ref}
              className="absolute pointer-events-auto"
              style={{
                left: '35.59%',
                top: '0%',
                width: '21.5%',
                height: '58%',
                zIndex: 10,
              }}
            >
              <div className="relative w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                <Image
                  src="/onyt_origin_design_and_image_references/plane_1_transparent.png"
                  alt="Creative strategy paper notes with handwritten brand, performance, engineering items"
                  fill
                  sizes="25vw"
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            </div>

            {/* Plane 2: Paper & Kinetic Lightning Symbol (Right Plane, Overlapping - Shifted up) */}
            <div
              ref={plane2Ref}
              className="absolute pointer-events-auto"
              style={{
                left: '44.86%',
                top: '3.5%',
                width: '21.8%',
                height: '55%',
                zIndex: 15,
              }}
            >
              <div className="relative w-full h-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]">
                <Image
                  src="/onyt_origin_design_and_image_references/plane_2_transparent.png"
                  alt="Tactile creative paper with onyt kinetic lightning symbol"
                  fill
                  sizes="25vw"
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Region C: The Movement (Right - Shifted up) */}
          <div className="absolute left-[64.53%] top-[21.5%] z-30">
            <div
              ref={untilTheyRef}
              className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.28em] text-[var(--mut)] ml-1 mb-2"
            >
              UNTIL THEY
            </div>

            <h2
              ref={moveTextRef}
              className="font-display font-bold text-[#FF4D00] text-[6vw] xl:text-[6.4rem] 2xl:text-[7.4rem] uppercase italic leading-none tracking-[-0.035em] drop-shadow-md"
            >
              MOVE.
            </h2>
          </div>

          {/* Lower Architectural Divider Line (Shifted up to 63%) */}
          <div
            ref={lowerDividerRef}
            className="absolute left-[5.2%] right-[5.2%] top-[63%] h-[1px] bg-[var(--ln)] z-20"
            aria-hidden="true"
          />

          {/* Lower Editorial Band (Three Structured Columns - Shifted up to 66%) */}
          <div
            ref={lowerBandRef}
            className="absolute left-[5.2%] right-[5.2%] top-[66%] z-30 grid grid-cols-12 gap-8 items-start"
          >
            {/* Column 1: The Way We Think */}
            <div className="col-span-3 flex flex-col items-start">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--mut)]">
                THE WAY WE THINK
              </span>
              <span className="w-6 h-[2px] bg-[#FF4D00] mt-2.5" aria-hidden="true" />
            </div>

            {/* Column 2: Pretty isn't enough */}
            <div className="col-span-5 pr-4 border-r border-[var(--ln)]">
              <p className="font-body text-[13.5px] text-[var(--mut)] leading-relaxed">
                Pretty isn&apos;t enough. A great logo means little if nobody sees it. A busy campaign means little if it doesn&apos;t sell. We connect creativity with business sense, so every idea has a reason behind it and a goal in front of it.
              </p>
            </div>

            {/* Column 3: Built to bring it all together */}
            <div className="col-span-4 pl-2">
              <blockquote className="font-body text-[13.5px] italic text-[var(--fg)] leading-relaxed">
                “A brand today has to look good, show up online and turn attention into sales. onyt brings them together, with one team that takes responsibility for it.”
              </blockquote>
              <div className="mt-2 font-mono text-[10px] text-[#FF4D00] uppercase tracking-widest">
                — BUILT TO BRING IT ALL TOGETHER
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE & TABLET CANVAS (< 1024px): Vertical Editorial Adaptation
            ========================================================================= */}
        <div className="block lg:hidden w-full h-full overflow-y-auto py-12 flex flex-col justify-between">
          {/* Stage 1: IDEAS ARE NOTHING */}
          <div className="mb-6">
            <h2 className="font-display font-bold text-5xl sm:text-7xl text-[var(--fg)] uppercase italic leading-none tracking-tight">
              IDEAS
            </h2>
            <div className="flex items-center gap-2 mt-2 font-mono text-xs uppercase tracking-widest text-[var(--mut)]">
              <span>ARE NOTHING</span>
              <span className="w-6 h-[1px] bg-white/20" />
            </div>
          </div>

          {/* Stage 2: Central Tactile Paper Plane Imagery */}
          <div className="relative w-full aspect-[4/3] my-4 rounded border border-[var(--ln)] bg-[var(--cd)] overflow-hidden shadow-2xl">
            <Image
              src="/onyt_origin_design_and_image_references/00_approved_origin_design_reference.png"
              alt="Creative strategy paper notes and onyt kinetic symbol"
              fill
              sizes="100vw"
              className="object-cover contrast-110"
            />
          </div>

          {/* Stage 3: UNTIL THEY MOVE. */}
          <div className="my-6 text-right">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--mut)] mb-1">
              UNTIL THEY
            </div>
            <h2 className="font-display font-bold text-5xl sm:text-7xl text-[#FF4D00] uppercase italic leading-none tracking-tight">
              MOVE.
            </h2>
          </div>

          {/* Stage 4: Lower Creed and Conviction */}
          <div className="pt-6 border-t border-[var(--ln)] space-y-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--mut)] block mb-1">
                THE WAY WE THINK //
              </span>
              <p className="font-body text-sm text-[var(--mut)] leading-relaxed">
                Pretty isn&apos;t enough. A great logo means little if nobody sees it. A busy campaign means little if it doesn&apos;t sell. We connect creativity with business sense, so every idea has a reason behind it and a goal in front of it.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--ln)]">
              <p className="font-body text-sm italic text-[var(--fg)] leading-relaxed">
                “A brand today has to look good, show up online and turn attention into sales. onyt brings them together, with one team that takes responsibility for it.”
              </p>
              <div className="mt-1 font-mono text-[10px] text-[#FF4D00] uppercase tracking-widest">
                — BUILT TO BRING IT ALL TOGETHER
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
