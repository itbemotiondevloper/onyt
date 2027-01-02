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
      } catch { }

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

  const modalContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPlayingModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlayingModal]);

  const openModal = () => {
    setIsPlayingModal(true);
    setTimeout(() => {
      if (modalContainerRef.current?.requestFullscreen) {
        modalContainerRef.current.requestFullscreen().catch(() => {});
      }
      if (modalVideoRef.current) {
        modalVideoRef.current.play().catch(() => {});
      }
    }, 60);
  };

  const closeModal = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsPlayingModal(false);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] lg:h-[100svh] lg:max-h-[1020px] flex items-center !py-12 sm:!py-14 !px-6 sm:!px-10 lg:!px-16 border-b border-[var(--ln)] overflow-hidden bg-[var(--bg)]"
      aria-label="onyt Studio Reel"
    >
      <div className="max-w-[1440px] w-full !mx-auto flex flex-col gap-6 sm:gap-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--ln)] pb-5">
          <div>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.98]"
              style={{ fontFamily: 'var(--d)' }}
            >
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
            <p
              className="font-body text-sm sm:text-base text-[var(--mut)] leading-relaxed"
              style={{ fontFamily: 'var(--b)' }}
            >
              {studioReel.subtitle}
            </p>
          </div>
        </div>

        {/* 16:9 Original-Aspect Video Stage Fitting in One Screen */}
        <div className="relative flex items-center justify-center">
          <div
            ref={frameRef}
            onClick={openModal}
            className="group relative w-full h-[54vh] sm:h-[66vh] lg:h-[74vh] rounded-2xl overflow-hidden border border-[var(--ln)] bg-black cursor-pointer shadow-2xl transition-all duration-500 hover:border-[var(--ac)]/60"
          >
            {/* Full-Width 1920x1080 Video */}
            <video
              ref={videoRef}
              src={studioReel.videoSrc}
              poster="/logomotion-poster.jpg"
              preload="auto"
              muted
              loop
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Subtle Corner Fullscreen Trigger */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/15 group-hover:border-[#FF4D00] transition-all duration-300 opacity-80 group-hover:opacity-100">
              <span className="w-2 h-2 rounded-full bg-[#FF4D00]" />
              <span className="font-mono text-[10.5px] uppercase tracking-widest text-white font-medium">
                Expand ↗
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* True Fullscreen Video Modal */}
      {isPlayingModal && (
        <div
          ref={modalContainerRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9999] w-screen h-screen bg-black flex items-center justify-center"
        >
          <button
            onClick={closeModal}
            className="fixed top-6 right-6 z-[10000] px-5 py-2.5 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white font-mono text-xs uppercase tracking-wider hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors cursor-pointer"
          >
            CLOSE [ESC]
          </button>

          <video
            ref={modalVideoRef}
            src={studioReel.videoSrc}
            controls
            autoPlay
            loop
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      )}
    </section>
  );
}
