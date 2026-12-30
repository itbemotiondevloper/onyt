'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ABOUT_PAGE_DATA } from './aboutData';

export default function AboutPeople() {
  const { people } = ABOUT_PAGE_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  // Refs for floating spatial elements
  const item1Ref = useRef<HTMLDivElement>(null); // Founder portrait (foreground z-30)
  const item2Ref = useRef<HTMLDivElement>(null); // Creative Quote card (foreground z-30)
  const item3Ref = useRef<HTMLDivElement>(null); // Tech lead portrait (foreground z-30)
  const item4Ref = useRef<HTMLDivElement>(null); // Sub-second metric card (foreground z-30)
  const item5Ref = useRef<HTMLDivElement>(null); // Creative lead portrait (foreground z-30)
  const item6Ref = useRef<HTMLDivElement>(null); // Studio creed card (foreground z-30)
  const item7Ref = useRef<HTMLDivElement>(null); // Growth discipline pill (foreground z-30)
  const item8Ref = useRef<HTMLDivElement>(null); // WebGL discipline pill (foreground z-30)
  const item9Ref = useRef<HTMLDivElement>(null); // Capital efficiency bio chip (foreground z-30)
  const item10Ref = useRef<HTMLDivElement>(null); // Studio environment workspace (foreground z-30)
  const endIndicatorRef = useRef<HTMLDivElement>(null); // Bottom footer status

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

      if (!isMounted || !sectionRef.current || !stageRef.current) return;

      ctx = gsap.context(() => {
        // Continuous scrubbing timeline over 150% scroll distance with zero dead zones
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=150%',
            pin: stageRef.current,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const DURATION = 1; // Uniform duration across all tweens so nothing stops early

        // 1. Giant Central Background Typography
        // STAYS PINNED IN PLACE (Shifted higher up, blurred into atmospheric backdrop)
        if (titleRef.current) {
          tl.fromTo(
            titleRef.current,
            { y: 0, opacity: 0.45, scale: 1 },
            { y: 0, opacity: 0.45, scale: 1, ease: 'none', duration: DURATION },
            0
          );
        }

        // 2. Main Focus Floating Cards (100% Unblurred, Crisp, Razor-Sharp)
        // These cards are the main focus — rising up and floating across the blurred background text

        // Item 1: Founder Portrait Card (Crisp, unblurred, sweeps past left)
        if (item1Ref.current) {
          tl.fromTo(
            item1Ref.current,
            { y: '75vh', x: 0, rotate: -2, opacity: 1 },
            { y: '-135vh', x: -35, rotate: 2, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 2: Creative Director Quote Card (Crisp, unblurred, sweeps right)
        if (item2Ref.current) {
          tl.fromTo(
            item2Ref.current,
            { y: '85vh', x: 0, rotate: 1, opacity: 1 },
            { y: '-130vh', x: 30, rotate: -1, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 3: Tech Lead Portrait (Crisp, unblurred, sweeps right-mid)
        if (item3Ref.current) {
          tl.fromTo(
            item3Ref.current,
            { y: '95vh', x: 0, rotate: 2, opacity: 1 },
            { y: '-140vh', x: 35, rotate: -2, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 4: Sub-Second Metric Card (Crisp, unblurred, floats top-left)
        if (item4Ref.current) {
          tl.fromTo(
            item4Ref.current,
            { y: '50vh', x: 0, rotate: -1, opacity: 1 },
            { y: '-125vh', x: -20, rotate: 2, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 5: Creative Lead Portrait (Crisp, unblurred, rises center-left)
        if (item5Ref.current) {
          tl.fromTo(
            item5Ref.current,
            { y: '100vh', x: 0, rotate: -1.5, opacity: 1 },
            { y: '-135vh', x: -20, rotate: 1, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 6: Studio Creed Statement (Crisp, unblurred, hero card over center)
        if (item6Ref.current) {
          tl.fromTo(
            item6Ref.current,
            { y: '110vh', x: 0, rotate: 1, opacity: 1 },
            { y: '-140vh', x: 20, rotate: -0.5, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 7: Discipline Pill 1 (Crisp, unblurred)
        if (item7Ref.current) {
          tl.fromTo(
            item7Ref.current,
            { y: '70vh', x: 0, opacity: 1 },
            { y: '-125vh', x: -30, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 8: Discipline Pill 2 (Crisp, unblurred)
        if (item8Ref.current) {
          tl.fromTo(
            item8Ref.current,
            { y: '55vh', x: 0, opacity: 1 },
            { y: '-130vh', x: 25, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 9: Capital Efficiency Bio Chip (Crisp, unblurred)
        if (item9Ref.current) {
          tl.fromTo(
            item9Ref.current,
            { y: '120vh', x: 0, opacity: 1 },
            { y: '-125vh', x: -15, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Item 10: Studio Environment Workspace (Crisp, unblurred)
        if (item10Ref.current) {
          tl.fromTo(
            item10Ref.current,
            { y: '105vh', x: 0, rotate: 1, opacity: 1 },
            { y: '-130vh', x: 25, rotate: -1, opacity: 0, ease: 'none', duration: DURATION },
            0
          );
        }

        // Bottom status indicator gentle reveal in final stretch
        if (endIndicatorRef.current) {
          tl.fromTo(
            endIndicatorRef.current,
            { opacity: 0.4 },
            { opacity: 1, ease: 'none', duration: 0.25 },
            0.75
          );
        }
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  const founder = people.members.find((m) => m.id === 'founder') || people.members[0];
  const creative = people.members.find((m) => m.id === 'creative') || people.members[1];
  const engineering = people.members.find((m) => m.id === 'engineering') || people.members[2];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#070605] text-[#F2EDE6]"
      aria-label="The People Behind The Momentum"
    >
      {/* Pinned Spatial Viewport Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-[100svh] min-h-[680px] overflow-hidden flex flex-col justify-between bg-[#070605]"
      >
        {/* Subtle Ambient Glow (Strictly Background z-0) */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[#FF4D00]/[0.03] blur-[150px] rounded-full" />
        </div>

        {/* Top Bar */}
        <div className="relative z-40 pt-8 sm:pt-10 px-6 sm:px-10 lg:px-16 flex items-center justify-end border-b border-white/[0.06] pb-4 bg-[#070605]/90 backdrop-blur-sm">
          <div className="hidden sm:flex items-center gap-4 font-mono text-[11px] text-white/40 tracking-wider">
            <span>SCROLL TO TRAVERSE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-pulse" />
          </div>
        </div>

        {/* SPATIAL CANVAS CONTAINER */}
        <div className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden">
          {/* ======================================================== */}
          {/* MAIN BACKGROUND TYPOGRAPHY (Shifted MORE UP, Bricolage Grotesque) */}
          {/* ======================================================== */}
          <div
            ref={titleRef}
            className="absolute z-10 w-full px-4 text-center select-none pointer-events-none will-change-transform -translate-y-16 sm:-translate-y-24 lg:-translate-y-28 opacity-40"
          >
            <h2
              className="font-display font-bold tracking-tight uppercase leading-[0.88] text-[13vw] sm:text-[11vw] md:text-[9.5vw] lg:text-[8.5vw] xl:text-[8vw]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span className="block text-[#F2EDE6]">THE PEOPLE</span>
              <span className="block text-[#F2EDE6]">BEHIND THE</span>
              <span
                className="block text-[#FF4D00] italic tracking-tight drop-shadow-[0_0_40px_rgba(255,77,0,0.3)]"
                style={{ fontFamily: 'var(--d)' }}
              >
                MOMENTUM.
              </span>
            </h2>
          </div>

          {/* ======================================================== */}
          {/* MAIN FOCUS FLOATING CARDS (100% UNBLURRED, CRISP, z-30) */}
          {/* ======================================================== */}

          {/* Item 1: Founder Portrait Card (Crisp, Solid, Sharp) */}
          <div
            ref={item1Ref}
            className="absolute z-30 left-[4%] sm:left-[8%] top-[30%] w-[160px] sm:w-[220px] will-change-transform"
          >
            <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 bg-[#0e0d0b] shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
              <Image
                src={founder.image}
                alt={founder.role}
                fill
                sizes="(max-width: 768px) 160px, 220px"
                className="object-cover grayscale-0 contrast-110 brightness-100 group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3 font-mono text-[10px] text-white bg-black/80 px-2.5 py-1 rounded-md border border-white/20">
                01 // LEAD
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF4D00] block mb-0.5 font-bold">
                  LEADERSHIP
                </span>
                <span className="font-display text-sm sm:text-base font-bold text-[#F2EDE6] block leading-tight">
                  GROWTH ARCHITECTURE
                </span>
              </div>
            </div>
          </div>

          {/* Item 2: Creative Director Quote Card (Crisp, Solid, Sharp) */}
          <div
            ref={item2Ref}
            className="absolute z-30 left-[58%] sm:left-[64%] lg:left-[68%] top-[25%] w-[260px] sm:w-[320px] will-change-transform"
          >
            <div className="p-5 rounded-2xl bg-[#0e0d0b] border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-[#FF4D00] uppercase tracking-widest font-bold">
                  02 // BRAND DIRECTION
                </span>
                <span className="w-2 h-2 rounded-full bg-[#FF4D00]" />
              </div>
              <p className="font-display text-sm sm:text-base text-[#F2EDE6] font-medium leading-snug italic mb-3">
                &ldquo;{creative.quote.replace(/[“”]/g, '')}&rdquo;
              </p>
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <span className="font-mono text-[10px] text-white/70 uppercase tracking-wider">
                  MOTION PHYSICS &bull; SYSTEMS
                </span>
              </div>
            </div>
          </div>

          {/* Item 3: Tech Lead Portrait & System Chip (Crisp, Solid, Sharp) */}
          <div
            ref={item3Ref}
            className="absolute z-30 left-[68%] sm:left-[74%] lg:left-[76%] top-[38%] w-[150px] sm:w-[210px] will-change-transform"
          >
            <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 bg-[#0e0d0b] shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
              <Image
                src={engineering.image}
                alt={engineering.role}
                fill
                sizes="(max-width: 768px) 150px, 210px"
                className="object-cover grayscale-0 contrast-110 brightness-100 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/80 px-2.5 py-1 rounded-md border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono text-[9px] text-white font-medium">EDGE ACTIVE</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF4D00] block mb-0.5 font-bold">
                  ENGINEERING
                </span>
                <span className="font-display text-sm sm:text-base font-bold text-[#F2EDE6] block leading-tight">
                  SYSTEMS ARCHITECTURE
                </span>
              </div>
            </div>
          </div>

          {/* Item 4: Sub-Second Metric Card (Crisp, Solid, Sharp) */}
          <div
            ref={item4Ref}
            className="absolute z-30 left-[14%] sm:left-[20%] top-[14%] w-[145px] sm:w-[175px] will-change-transform"
          >
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#0e0d0b] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-[#FF4D00]">↑ 99.8%</span>
                <div className="w-5 h-5 rounded-full bg-[#FF4D00]/20 flex items-center justify-center border border-[#FF4D00]/40">
                  <span className="font-mono text-[10px] text-[#FF4D00]">&bull;</span>
                </div>
              </div>
              <span className="font-display text-xs sm:text-sm font-bold text-[#F2EDE6] block leading-tight mb-1">
                SUB-SECOND EDGE
              </span>
              <span className="font-mono text-[9px] text-white/70 uppercase tracking-wider block">
                0ms RUNTIME JANK
              </span>
            </div>
          </div>

          {/* Item 5: Creative Lead Portrait (Crisp, Solid, Sharp) */}
          <div
            ref={item5Ref}
            className="absolute z-30 left-[28%] sm:left-[35%] top-[42%] w-[150px] sm:w-[190px] will-change-transform"
          >
            <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 bg-[#0e0d0b] shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
              <Image
                src={creative.image}
                alt={creative.role}
                fill
                sizes="(max-width: 768px) 150px, 190px"
                className="object-cover grayscale-0 contrast-110 brightness-100 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#FF4D00] block font-bold">
                  BRAND LEAD
                </span>
                <span className="font-display text-xs font-bold text-[#F2EDE6] block truncate">
                  KINETIC DESIGN
                </span>
              </div>
            </div>
          </div>

          {/* Item 6: Studio Creed Statement Card (Main Hero Card, Crisp, Illuminated) */}
          <div
            ref={item6Ref}
            className="absolute z-30 left-[34%] sm:left-[42%] lg:left-[46%] top-[50%] w-[240px] sm:w-[320px] will-change-transform"
          >
            <div className="p-5 rounded-2xl bg-[#0e0d0b] border border-[#FF4D00]/50 shadow-[0_25px_60px_rgba(255,77,0,0.18)]">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
                <span className="font-mono text-[10px] text-[#FF4D00] uppercase tracking-widest font-bold">
                  onyt STUDIO STANDARD
                </span>
              </div>
              <p className="font-display text-sm sm:text-base font-semibold text-[#F2EDE6] leading-snug mb-3">
                Zero account managers playing telephone. You collaborate directly with senior leads.
              </p>
              <div className="flex items-center justify-between pt-2.5 border-t border-white/10 font-mono text-[10px] text-white/70">
                <span>DIRECT CO-CREATION</span>
                <span className="text-[#FF4D00] font-bold">100% OWNERSHIP</span>
              </div>
            </div>
          </div>

          {/* Item 7: Discipline Pill 1 (Crisp, Solid) */}
          <div
            ref={item7Ref}
            className="absolute z-30 left-[6%] sm:left-[12%] top-[62%] will-change-transform hidden sm:block"
          >
            <div className="px-4 py-2 rounded-full bg-[#141311] border border-white/20 shadow-xl flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
              <span className="font-mono text-[11px] text-white uppercase tracking-widest font-medium">
                CAC MODELING // CRO FRAMEWORKS
              </span>
            </div>
          </div>

          {/* Item 8: Discipline Pill 2 (Crisp, Solid) */}
          <div
            ref={item8Ref}
            className="absolute z-30 left-[52%] sm:left-[56%] top-[18%] will-change-transform"
          >
            <div className="px-3.5 py-1.5 rounded-full bg-[#141311] border border-white/20 shadow-xl flex items-center gap-2">
              <span className="font-mono text-[10px] text-[#FF4D00] font-bold">&gt;</span>
              <span className="font-mono text-[11px] text-white uppercase tracking-widest font-medium">
                NEXT.JS 15 // EDGE PLATFORMS
              </span>
            </div>
          </div>

          {/* Item 9: Capital Efficiency Bio Chip (Crisp, Solid) */}
          <div
            ref={item9Ref}
            className="absolute z-30 left-[18%] sm:left-[24%] top-[72%] w-[220px] sm:w-[270px] will-change-transform"
          >
            <div className="p-4 rounded-xl bg-[#0e0d0b] border border-white/20 shadow-xl">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#FF4D00] block mb-1 font-bold">
                COMMERCIAL MODEL // 01
              </span>
              <p className="font-body text-xs text-[#F2EDE6] leading-relaxed">
                Full-funnel media models engineered for capital efficiency across venture-backed scaleups.
              </p>
            </div>
          </div>

          {/* Item 10: Studio Workspace Environment Tile (Crisp, Solid) */}
          <div
            ref={item10Ref}
            className="absolute z-30 left-[76%] sm:left-[80%] top-[55%] w-[160px] sm:w-[210px] will-change-transform hidden md:block"
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/20 bg-[#0e0d0b] shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
              <Image
                src="/hero-workspace.jpg"
                alt="onyt Studio Workspace"
                fill
                sizes="210px"
                className="object-cover contrast-110 brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                <span className="font-mono text-[9px] text-white uppercase tracking-wider font-medium">
                  STUDIO LABS
                </span>
                <span className="font-mono text-[9px] text-[#FF4D00] font-bold">GURUGRAM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Phase D: Settled Baseline / Footer State */}
        <div
          ref={endIndicatorRef}
          className="relative z-40 pb-8 sm:pb-10 px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06] pt-4 bg-[#070605]/90 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-white/50">
              SENIOR COLLECTIVE
            </span>
            <span className="text-white/20">&bull;</span>
            <span className="font-mono text-[11px] text-[#FF4D00]">
              PERFORMANCE &bull; BRAND &bull; ENGINEERING
            </span>
          </div>

          <div className="font-mono text-[11px] text-white/40 tracking-wider">
            CONTINUE TO PARTNERSHIP PHILOSOPHY ↓
          </div>
        </div>
      </div>
    </section>
  );
}