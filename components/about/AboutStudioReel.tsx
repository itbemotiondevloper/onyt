'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ABOUT_PAGE_DATA } from './aboutData';

export default function AboutStudioReel() {
  const { studioReel } = ABOUT_PAGE_DATA;
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlayingModal, setIsPlayingModal] = useState(false);

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initReelAnimation = async () => {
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

      if (!isMounted || !sectionRef.current || !frameRef.current) return;

      ctx = gsap.context(() => {
        // Locomotive-style cinematic frame expansion on scroll
        gsap.fromTo(
          frameRef.current,
          {
            scale: 0.94,
            opacity: 0.85,
            borderRadius: '16px',
          },
          {
            scale: 1,
            opacity: 1,
            borderRadius: '4px',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'center center',
              scrub: 0.5,
            },
          }
        );
      }, sectionRef);
    };

    initReelAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  const openModal = () => {
    setIsPlayingModal(true);
    setTimeout(() => {
      if (modalVideoRef.current) {
        modalVideoRef.current.play().catch(() => {});
      }
    }, 100);
  };

  const closeModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsPlayingModal(false);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-b border-[var(--ln)] overflow-hidden bg-[var(--bg)]"
      aria-label="onyt Studio Reel"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header with Duration & Studio Narrative */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[var(--fg)]">
              {(() => {
                const words = studioReel.title.trim().split(/\s+/);
                const splitCount = words.length > 2 ? 2 : 1;
                const prefix = words.slice(0, -splitCount).join(' ');
                const highlight = words.slice(-splitCount).join(' ');
                return (
                  <>
                    {prefix ? `${prefix} ` : ''}
                    <span className="text-[#FF4D00]">{highlight}</span>
                  </>
                );
              })()}
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-body text-sm sm:text-base text-[var(--mut)] leading-relaxed mb-2">
              {studioReel.subtitle}
            </p>
            <div className="flex items-center gap-4 font-mono text-xs text-[var(--mut)]">
              <span>DURATION // {studioReel.duration}</span>
              <span>·</span>
              <span className="text-[#FF4D00]">4K DIGITAL CINEMA</span>
            </div>
          </div>
        </div>

        {/* Large Cinematic Video Frame with Vertical Studio Reel Typography */}
        <div className="relative flex items-stretch gap-4 sm:gap-6">
          {/* Vertical Editorial Marker */}
          <div className="hidden lg:flex flex-col items-center justify-between py-6 border-l border-[var(--ln)] pl-3">
            <span
              className="font-mono text-[10px] uppercase tracking-widest text-[var(--mut)]"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              STUDIO REEL // 2026
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
          </div>

          {/* Main Media Frame */}
          <div
            ref={frameRef}
            onClick={openModal}
            className="group relative flex-1 aspect-[16/8.5] sm:aspect-[16/7.5] rounded-lg overflow-hidden border border-[var(--ln)] bg-black cursor-pointer shadow-2xl transition-all duration-500 hover:border-[var(--ac)]/50"
          >
            {/* Ambient Background Video */}
            <video
              ref={videoRef}
              src={studioReel.videoSrc}
              muted
              loop
              autoPlay
              playsInline
              className="w-full h-full object-cover grayscale contrast-125 brightness-75 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-95 transition-all duration-700 ease-out"
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

            {/* Centered Tactile Play Trigger Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center gap-4 px-6 py-3.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 group-hover:border-[#FF4D00] group-hover:scale-110 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
                <div className="w-3.5 h-3.5 flex items-center justify-center">
                  <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-[#FF4D00]" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-white font-medium">
                  PLAY REEL
                </span>
                <span className="font-mono text-[10px] text-white/40 tracking-wider">
                  [{studioReel.duration}]
                </span>
              </div>
            </div>

            {/* Frame Corner Registration Crosshairs */}
            <div className="absolute top-4 left-4 font-mono text-[10px] text-white/40 tracking-widest">
              [ 001 // REEL ]
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[10px] text-white/40 tracking-widest">
              onyt 2026 // 4K 60FPS
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      {isPlayingModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
        >
          <div className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden border border-white/20 shadow-2xl bg-black">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 px-4 py-2 rounded-full bg-black/70 border border-white/20 text-white font-mono text-xs uppercase tracking-wider hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
            >
              CLOSE [ESC]
            </button>

            <video
              ref={modalVideoRef}
              src={studioReel.videoSrc}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
