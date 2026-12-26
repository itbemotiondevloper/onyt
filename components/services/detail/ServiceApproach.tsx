'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ServiceDetailData } from './serviceDetailData';

interface ServiceApproachProps {
  data: ServiceDetailData;
}

export default function ServiceApproach({ data }: ServiceApproachProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const activeStepRef = useRef(0);
  const steps = data.approachSteps;

  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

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

      if (!isMounted || !sectionRef.current || !pinContainerRef.current) return;

      ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;
        const totalSteps = steps.length;

        if (isDesktop && totalSteps > 1) {
          // Pinned Scroll-Driven Process Progression
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${totalSteps * 90}%`,
            pin: pinContainerRef.current,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const stepIdx = Math.min(totalSteps - 1, Math.floor(p * totalSteps));

              if (stepIdx !== activeStepRef.current) {
                setActiveStep(stepIdx);
              }

              // Animate conduit laser fill percentage
              const conduitLine = document.getElementById('approach-conduit-progress');
              if (conduitLine) {
                const maxDash = 760;
                const offset = maxDash * (1 - p);
                conduitLine.style.strokeDashoffset = `${offset}`;
              }
            },
          });
        }
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, [steps.length]);

  return (
    <section
      ref={sectionRef}
      id="service-approach"
      className="relative w-full bg-[#070605] border-b border-white/[0.08]"
      aria-label="Our Kinetic Approach and Process"
    >
      {/* Pinned Stage Container */}
      <div
        ref={pinContainerRef}
        className="w-full h-auto min-h-screen lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1050px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-14 relative overflow-hidden"
      >
        {/* Background Atmospheric Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#FF4D00]/[0.03] blur-[180px] rounded-full pointer-events-none z-0" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col justify-between h-full my-auto">
          
          {/* =========================================================================
              TOP ARCHITECTURAL HEADER: Process Header & Live Telemetry
              ========================================================================= */}
          <div className="w-full flex items-center justify-between pb-6 border-b border-white/10">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold mb-1">
                EXECUTION LIFECYCLE
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.6vw] xl:text-[3.2rem] font-bold tracking-tight text-[#F2EDE6] uppercase leading-none"
                style={{ fontFamily: 'var(--d)' }}
              >
                OUR APPROACH.
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-4 font-mono text-xs text-white/50">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF4D00] animate-ping" />
                STAGE {String(activeStep + 1).padStart(2, '0')}: {steps[activeStep]?.title || 'DISCOVER'}
              </span>
            </div>
          </div>

          {/* =========================================================================
              CENTER: EXPANSIVE KINETIC PROCESS GRAPHIC (Full-width Visual Centerpiece)
              ========================================================================= */}
          <div className="w-full my-auto py-8 sm:py-12 flex flex-col items-center justify-center">
            
            {/* SVG Visual Conduit Stage */}
            <div className="relative w-full max-w-[1100px] aspect-[16/5] min-h-[180px] sm:min-h-[220px] max-h-[280px] flex items-center justify-center">
              <svg
                viewBox="0 0 1000 240"
                className="w-full h-full select-none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="laserBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#FF6002" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                  </linearGradient>

                  <radialGradient id="phaseActivePulse" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                    <stop offset="35%" stopColor="#FF4D00" stopOpacity="0.9" />
                    <stop offset="70%" stopColor="#FF4D00" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Base Architectural Pathway */}
                <path
                  d="M 120 120 L 370 120 L 630 120 L 880 120"
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />

                {/* Animated Laser Progress Conduit */}
                <path
                  id="approach-conduit-progress"
                  d="M 120 120 L 370 120 L 630 120 L 880 120"
                  stroke="url(#laserBeamGrad)"
                  strokeWidth="3.5"
                  strokeDasharray="760"
                  strokeDashoffset="760"
                  className="transition-[stroke-dashoffset] duration-300 drop-shadow-[0_0_12px_rgba(255,77,0,0.8)]"
                />

                {/* 4 Process Nodes Across the Canvas */}
                {[
                  { cx: 120, label: '01' },
                  { cx: 370, label: '02' },
                  { cx: 630, label: '03' },
                  { cx: 880, label: '04' },
                ].map((node, i) => {
                  const isCurrent = activeStep === i;
                  const isCompleted = activeStep > i;

                  return (
                    <g
                      key={i}
                      className="cursor-pointer transition-all duration-500"
                      onClick={() => setActiveStep(i)}
                    >
                      {/* Active Radiant Pulsing Rings */}
                      {isCurrent && (
                        <>
                          <circle
                            cx={node.cx}
                            cy="120"
                            r="36"
                            fill="url(#phaseActivePulse)"
                            className="animate-ping opacity-40"
                          />
                          <circle
                            cx={node.cx}
                            cy="120"
                            r="28"
                            stroke="#FF4D00"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            className="animate-spin"
                            style={{ animationDuration: '8s' }}
                          />
                        </>
                      )}

                      {/* Outer Ring */}
                      <circle
                        cx={node.cx}
                        cy="120"
                        r={isCurrent ? 20 : 15}
                        fill={isCurrent || isCompleted ? '#FF4D00' : '#14120f'}
                        stroke={isCurrent ? '#ffffff' : isCompleted ? '#FF4D00' : 'rgba(255,255,255,0.25)'}
                        strokeWidth={isCurrent ? 2.5 : 1.5}
                        className="transition-all duration-300"
                      />

                      {/* Inner Dot / Number */}
                      <text
                        x={node.cx}
                        y="124"
                        textAnchor="middle"
                        fill={isCurrent ? '#000000' : isCompleted ? '#000000' : 'rgba(255,255,255,0.7)'}
                        fontFamily="var(--mono)"
                        fontSize="10"
                        fontWeight="bold"
                        className="select-none pointer-events-none"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Focused Active Stage Spotlight Narrative */}
            <div className="text-center max-w-xl mx-auto mt-4 px-4 min-h-[70px]">
              <h3
                className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE6] uppercase tracking-tight mb-2"
                style={{ fontFamily: 'var(--d)' }}
              >
                {steps[activeStep]?.title}
              </h3>
              <p
                className="font-body text-sm sm:text-base text-white/70 leading-relaxed font-light"
                style={{ fontFamily: 'var(--b)' }}
              >
                {steps[activeStep]?.description}
              </p>
            </div>

          </div>

          {/* =========================================================================
              BOTTOM 4-COLUMN HORIZONTAL OVERVIEW (Synchronized Clickable Grid)
              ========================================================================= */}
          <div className="w-full pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-start">
            {steps.map((st, idx) => {
              const isSelected = activeStep === idx;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-[#15120f] border-[#FF4D00] shadow-[0_4px_20px_rgba(255,77,0,0.15)] -translate-y-1'
                      : 'bg-transparent border-transparent hover:border-white/15 hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs">
                    <span className={isSelected ? 'text-[#FF4D00] font-bold' : 'text-white/40'}>
                      {st.number}
                    </span>
                    <span className={isSelected ? 'text-white' : 'text-white/30'}>//</span>
                    <span className={isSelected ? 'text-[#F2EDE6] font-bold' : 'text-white/50'}>
                      {st.title}
                    </span>
                  </div>

                  <p
                    className={`font-body text-xs leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-white/80' : 'text-white/40'
                    }`}
                    style={{ fontFamily: 'var(--b)' }}
                  >
                    {st.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
