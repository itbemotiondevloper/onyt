'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Four Collage Photo Panels
  const panelARef = useRef<HTMLDivElement>(null); // Architectural light
  const panelBRef = useRef<HTMLDivElement>(null); // Shadowed studio
  const panelCRef = useRef<HTMLDivElement>(null); // Motion silhouette
  const panelDRef = useRef<HTMLDivElement>(null); // Studio workspace

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initHeroInteractions = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const gsapModule = await import('gsap');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      if (!gsap || !isMounted) return;

      ctx = gsap.context(() => {
        // Subtle mouse parallax depth on desktop (images stay 100% visible at all times from start)
        const hasPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (hasPointer && sectionRef.current) {
          const moveX_A = gsap.quickTo(panelARef.current, 'x', { duration: 0.8, ease: 'power2.out' });
          const moveY_A = gsap.quickTo(panelARef.current, 'y', { duration: 0.8, ease: 'power2.out' });

          const moveX_B = gsap.quickTo(panelBRef.current, 'x', { duration: 0.7, ease: 'power2.out' });
          const moveY_B = gsap.quickTo(panelBRef.current, 'y', { duration: 0.7, ease: 'power2.out' });

          const moveX_C = gsap.quickTo(panelCRef.current, 'x', { duration: 0.6, ease: 'power2.out' });
          const moveY_C = gsap.quickTo(panelCRef.current, 'y', { duration: 0.6, ease: 'power2.out' });

          const moveX_D = gsap.quickTo(panelDRef.current, 'x', { duration: 0.75, ease: 'power2.out' });
          const moveY_D = gsap.quickTo(panelDRef.current, 'y', { duration: 0.75, ease: 'power2.out' });

          const handleMouseMove = (e: MouseEvent) => {
            const { innerWidth, innerHeight } = window;
            const normX = (e.clientX / innerWidth - 0.5) * 2;
            const normY = (e.clientY / innerHeight - 0.5) * 2;

            moveX_A(normX * 4);
            moveY_A(normY * 4);

            moveX_B(normX * -5);
            moveY_B(normY * -5);

            moveX_C(normX * 8);
            moveY_C(normY * 8);

            moveX_D(normX * -6);
            moveY_D(normY * 6);
          };

          window.addEventListener('mousemove', handleMouseMove, { passive: true });
          return () => {
            window.removeEventListener('mousemove', handleMouseMove);
          };
        }
      }, sectionRef);
    };

    initHeroInteractions();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <header
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1080px] overflow-hidden bg-[#070605] border-b border-white/[0.08]"
      aria-label="About ONYT Hero"
    >
      {/* =========================================================================
          DESKTOP CANVAS (lg: 1024px+): Exact 1:1 Pixel Match to Approved Reference
          ========================================================================= */}
      <div className="hidden lg:block relative w-full h-full select-none">
        {/* Main Left Headline (Alabaster + Kinetic Flame Italic) */}
        <div className="absolute left-[5.2%] top-[20%] z-30 max-w-[48vw]">
          <h1 className="font-display font-bold text-[#F2EDE6] text-4xl sm:text-6xl md:text-7xl lg:text-[4.8vw] xl:text-[5.2vw] 2xl:text-[5.6rem] uppercase leading-[0.92] tracking-[-0.035em] mb-1 sm:mb-2">
            <span className="block">WE DON’T JUST</span>
            <span className="block">MAKE THINGS</span>
            <span className="block">LOOK GOOD.</span>
          </h1>

          <div className="font-display font-bold text-[#FF4D00] text-4xl sm:text-6xl md:text-7xl lg:text-[4.8vw] xl:text-[5.2vw] 2xl:text-[5.6rem] uppercase leading-[0.92] tracking-[-0.035em]">
            <span className="block">WE MAKE</span>
            <span className="block italic hover:translate-x-1.5 transition-transform duration-300 cursor-default">
              THEM MATTER.
            </span>
          </div>
        </div>

        {/* 3. Lower-Left Indicator: SCROLL / TO EXPLORE ↓ */}
        <div className="absolute left-[5.2%] bottom-[6.5%] z-30 flex flex-col items-start font-mono text-[10px] uppercase tracking-widest text-white/40">
          <span>SCROLL</span>
          <span>TO EXPLORE</span>
          <span className="text-xs mt-1 animate-bounce">↓</span>
        </div>

        {/* 4. Upper-Right Narrative: Paragraph + Signature Orange Bar */}
        <div className="absolute right-[8.5%] top-[21.5%] z-30 max-w-[320px] text-left">
          <p className="font-body text-[14px] text-white/80 leading-relaxed">
            A creative growth studio where performance, brand and technology come together to turn ideas into measurable impact.
          </p>
          <div className="w-8 h-[2px] bg-[#FF4D00] mt-3.5" aria-hidden="true" />
        </div>

        {/* 5. Lower-Right Category Labels: Divider + Stacked Labels */}
        <div className="absolute right-[8.5%] bottom-[12.5%] z-30 flex flex-col items-start text-left">
          <span className="w-6 h-[1.5px] bg-white/40 mb-3" aria-hidden="true" />
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/50 leading-relaxed flex flex-col gap-0.5">
            <span>PERFORMANCE</span>
            <span>BRAND</span>
            <span>ENGINEERING</span>
          </div>
        </div>

        {/* 6. THE FOUR COLLAGE PHOTO PANELS (Exact Ground Truth Coordinates) */}
        {/* Panel B: Shadowed Studio (Plant Silhouette) */}
        <div
          ref={panelBRef}
          className="absolute shadow-2xl border border-white/10 bg-[#0c0a09] overflow-hidden"
          style={{
            left: '49.94%',
            top: '36.03%',
            width: '8.31%',
            height: '42.51%',
            zIndex: 10,
          }}
        >
          <Image
            src="/onyt_about_hero_reference_assets/02_shadowed_studio_panel.png"
            alt="Studio interior with plant silhouette and shadows"
            fill
            sizes="10vw"
            className="object-cover w-full h-full contrast-115 brightness-90"
            priority
          />
        </div>

        {/* Panel A: Architectural Light (Concrete Column with Diagonal Sun) */}
        <div
          ref={panelARef}
          className="absolute shadow-2xl border border-white/10 bg-[#0c0a09] overflow-hidden"
          style={{
            left: '57.72%',
            top: '16.05%',
            width: '12.68%',
            height: '72.37%',
            zIndex: 12,
          }}
        >
          <Image
            src="/onyt_about_hero_reference_assets/01_architectural_light_panel.png"
            alt="Architectural concrete with diagonal sunlight"
            fill
            sizes="15vw"
            className="object-cover w-full h-full contrast-110 brightness-95"
            priority
          />
        </div>

        {/* Panel D: Studio Workspace (Monitors & Sunlight on Desk) */}
        <div
          ref={panelDRef}
          className="absolute shadow-2xl border border-white/10 bg-[#0c0a09] overflow-hidden"
          style={{
            left: '33.79%',
            top: '78.64%',
            width: '17.70%',
            height: '21.25%',
            zIndex: 14,
          }}
        >
          <Image
            src="/onyt_about_hero_reference_assets/04_studio_workspace_panel.png"
            alt="Creative studio workstation with monitors and window light"
            fill
            sizes="20vw"
            className="object-cover w-full h-full contrast-110 brightness-95"
            priority
          />
        </div>

        {/* Panel C: Human Movement (Motion Silhouette Behind Ribbed Glass - FOREGROUND) */}
        <div
          ref={panelCRef}
          className="absolute shadow-[0_25px_60px_rgba(0,0,0,0.9)] border border-white/15 bg-[#0c0a09] overflow-hidden"
          style={{
            left: '64.71%',
            top: '45.27%',
            width: '18.06%',
            height: '54.62%',
            zIndex: 20,
          }}
        >
          <Image
            src="/onyt_about_hero_reference_assets/03_motion_silhouette_panel.png"
            alt="Motion silhouette walking behind ribbed fluted glass"
            fill
            sizes="22vw"
            className="object-cover w-full h-full contrast-110 brightness-100"
            priority
          />
        </div>
      </div>

      {/* =========================================================================
          MOBILE & TABLET CANVAS (< 1024px): Seamless Adaptive Flow
          ========================================================================= */}
      <div className="block lg:hidden w-full h-full overflow-y-auto px-6 py-20 flex flex-col justify-between">
        {/* Headline */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-[#F2EDE6] text-3xl sm:text-5xl uppercase leading-[0.95] tracking-tight mb-2">
            <span>WE DON’T JUST</span>
            <br />
            <span>MAKE THINGS</span>
            <br />
            <span>LOOK GOOD.</span>
          </h1>

          <div className="font-display font-bold text-[#FF4D00] text-3xl sm:text-5xl uppercase leading-[0.95] tracking-tight">
            <span>WE MAKE</span>
            <br />
            <span className="italic">THEM MATTER.</span>
          </div>
        </div>

        {/* 4-Panel Collage Adaptive Layout */}
        <div className="relative w-full aspect-[16/10] my-4 rounded overflow-hidden">
          <div className="grid grid-cols-12 gap-2 h-full">
            <div className="col-span-4 relative h-full rounded border border-white/10 overflow-hidden">
              <Image
                src="/onyt_about_hero_reference_assets/01_architectural_light_panel.png"
                alt="Architectural light"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-5 relative h-full rounded border border-white/15 overflow-hidden z-10 shadow-xl">
              <Image
                src="/onyt_about_hero_reference_assets/03_motion_silhouette_panel.png"
                alt="Motion silhouette"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-3 flex flex-col gap-2 h-full">
              <div className="relative flex-1 rounded border border-white/10 overflow-hidden">
                <Image
                  src="/onyt_about_hero_reference_assets/02_shadowed_studio_panel.png"
                  alt="Studio atmosphere"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative flex-1 rounded border border-white/10 overflow-hidden">
                <Image
                  src="/onyt_about_hero_reference_assets/04_studio_workspace_panel.png"
                  alt="Creative studio workstation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Copy */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="font-body text-sm text-white/80 leading-relaxed mb-3">
            A creative growth studio where performance, brand and technology come together to turn ideas into measurable impact.
          </p>
          <div className="w-8 h-[2px] bg-[#FF4D00]" />
        </div>
      </div>
    </header>
  );
}
