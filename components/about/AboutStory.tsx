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
  const mobileStoryRef = useRef<HTMLDivElement>(null);
  const mobileIdeasRef = useRef<HTMLDivElement>(null);
  const mobilePlane1Ref = useRef<HTMLDivElement>(null);
  const mobilePlane2Ref = useRef<HTMLDivElement>(null);
  const mobileOrbitPathRef = useRef<SVGPathElement>(null);
  const mobileOrbitNodeRef = useRef<SVGGElement>(null);
  const mobileMoveRef = useRef<HTMLDivElement>(null);
  const mobileCreedRef = useRef<HTMLDivElement>(null);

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
              refreshPriority: 10,
              invalidateOnRefresh: true,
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
        } else if (stageRef.current && mobileStoryRef.current) {
          // Mobile & Tablet: pinned 4-stage scrubbed kinetic timeline
          const mobTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=85%',
              pin: stageRef.current,
              scrub: 0.5,
              anticipatePin: 1,
              refreshPriority: 10,
              invalidateOnRefresh: true,
            },
          });

          if (mobileOrbitPathRef.current) {
            const mLen = mobileOrbitPathRef.current.getTotalLength();
            gsap.set(mobileOrbitPathRef.current, {
              strokeDasharray: mLen,
              strokeDashoffset: mLen,
            });
          }

          gsap.set(mobilePlane1Ref.current, { x: -45, y: -20, opacity: 0, scale: 0.9 });
          gsap.set(mobilePlane2Ref.current, { x: 45, y: 20, opacity: 0, scale: 0.9 });
          gsap.set(mobileOrbitNodeRef.current, { scale: 0, opacity: 0 });
          gsap.set(mobileMoveRef.current, { x: 50, opacity: 0 });
          gsap.set(mobileCreedRef.current, { y: 20, opacity: 0 });

          mobTl.fromTo(
            mobileIdeasRef.current,
            { x: -24, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
            0.0
          );
          mobTl.to(
            mobilePlane1Ref.current,
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' },
            0.15
          );
          mobTl.to(
            mobilePlane2Ref.current,
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' },
            0.2
          );
          if (mobileOrbitPathRef.current) {
            mobTl.to(
              mobileOrbitPathRef.current,
              { strokeDashoffset: 0, duration: 0.35, ease: 'power1.inOut' },
              0.22
            );
          }
          if (mobileOrbitNodeRef.current) {
            mobTl.to(
              mobileOrbitNodeRef.current,
              { scale: 1, opacity: 1, duration: 0.18, ease: 'back.out(2)' },
              0.52
            );
          }
          mobTl.to(
            mobileMoveRef.current,
            { x: 0, opacity: 1, duration: 0.28, ease: 'power3.out' },
            0.55
          );
          mobTl.to(
            mobileCreedRef.current,
            { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' },
            0.75
          );
        }
        ScrollTrigger.refresh();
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
        className="relative w-full bg-[var(--bg)] lg:h-[100svh] lg:min-h-[600px] lg:max-h-[1080px] flex flex-col justify-between lg:overflow-hidden px-6 sm:px-10 lg:px-16"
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
        <div ref={mobileStoryRef} className="flex lg:hidden w-full h-[100svh] pt-20 pb-6 flex-col justify-between gap-2">
          {/* Stage 1: IDEAS ARE NOTHING */}
          <div ref={mobileIdeasRef}>
            <h2 className="font-display font-bold text-4xl sm:text-6xl text-[var(--fg)] uppercase italic leading-none tracking-tight">
              IDEAS
            </h2>
            <div className="flex items-center gap-2 mt-1.5 font-mono text-[11px] uppercase tracking-widest text-[var(--mut)]">
              <span>ARE NOTHING</span>
              <span className="w-6 h-[1px] bg-white/20" />
            </div>
          </div>

          {/* Stage 2: Central Tactile Paper Planes + Orbital Ring */}
          <div className="relative w-full h-[185px] sm:h-[260px] flex items-center justify-center">
            <svg
              viewBox="0 0 400 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <defs>
                <linearGradient id="originOrbitGradMobile" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#FF6002" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                ref={mobileOrbitPathRef}
                d="M 40 200 C 10 170 40 90 155 45 C 260 5 355 25 370 75 C 385 130 300 205 185 225 C 105 240 60 225 40 200"
                stroke="url(#originOrbitGradMobile)"
                strokeWidth="1.75"
                strokeLinecap="round"
                fill="none"
              />
              <g ref={mobileOrbitNodeRef}>
                <circle cx="370" cy="75" r="4.5" fill="#FF4D00" />
                <circle cx="370" cy="75" r="1.75" fill="#FFFFFF" />
              </g>
            </svg>
            <div ref={mobilePlane1Ref} className="relative w-[48%] h-[88%] -mr-4 -translate-y-2 drop-shadow-[0_16px_32px_rgba(0,0,0,0.75)] z-10">
              <Image
                src="/onyt_origin_design_and_image_references/plane_1_transparent.png"
                alt="Creative strategy paper notes"
                fill
                sizes="50vw"
                className="object-contain"
              />
            </div>
            <div ref={mobilePlane2Ref} className="relative w-[48%] h-[88%] -ml-4 translate-y-3 drop-shadow-[0_16px_32px_rgba(0,0,0,0.75)] z-20">
              <Image
                src="/onyt_origin_design_and_image_references/plane_2_transparent.png"
                alt="Paper and onyt kinetic symbol"
                fill
                sizes="50vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Stage 3: UNTIL THEY MOVE. */}
          <div ref={mobileMoveRef} className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--mut)] mb-0.5">
              UNTIL THEY
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-6xl text-[#FF4D00] uppercase italic leading-none tracking-tight">
              MOVE.
            </h2>
          </div>

          {/* Stage 4: Lower Creed and Conviction */}
          <div ref={mobileCreedRef} className="pt-3 border-t border-[var(--ln)] flex flex-col gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--mut)] block mb-1">
                THE WAY WE THINK //
              </span>
              <p className="font-body text-xs sm:text-sm text-[var(--mut)] leading-relaxed">
                Pretty isn&apos;t enough. A great logo means little if nobody sees it. A busy campaign means little if it doesn&apos;t sell. We connect creativity with business sense, so every idea has a reason behind it and a goal in front of it.
              </p>
            </div>

            <div className="pt-2.5 border-t border-[var(--ln)]">
              <p className="font-body text-xs sm:text-sm italic text-[var(--fg)] leading-relaxed">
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
