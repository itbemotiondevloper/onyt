'use client';

import React, { useEffect, useRef, useState } from 'react';
import { WORLD_LAND_PATH, HIGHLIGHT_COUNTRIES } from './worldMapPaths';

export default function AboutPresence() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCode, setActiveCode] = useState<string>('IND');
  const [istTime, setIstTime] = useState('14:30:00');

  const homeCountry = HIGHLIGHT_COUNTRIES.find((c) => c.isHome) || HIGHLIGHT_COUNTRIES[0];
  const activeCountry =
    HIGHLIGHT_COUNTRIES.find((c) => c.code === activeCode) || homeCountry;

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Asia/Kolkata',
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        );
      } catch {
        setIstTime('14:30:00');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let ctx: any;
    const initAnimations = async () => {
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.from('.presence-fade', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          });

          gsap.fromTo(
            '.presence-arc',
            { strokeDashoffset: 700 },
            {
              strokeDashoffset: 0,
              duration: 1.4,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 72%',
                once: true,
              },
            }
          );
        }, sectionRef);
      } catch {}
    };

    initAnimations();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="presence"
      className="relative w-full min-h-screen lg:h-[100svh] lg:min-h-[700px] lg:max-h-[1020px] flex items-center justify-center !px-6 sm:!px-10 lg:!px-16 !pt-20 !pb-10 lg:!pt-24 lg:!pb-8 border-b border-[var(--ln)] overflow-hidden bg-[var(--bg)]"
      aria-label="Global Presence — Rooted in India, Connected Everywhere"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[440px] bg-[var(--ac)]/[0.06] blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col gap-5 sm:gap-7">
        {/* TOP ROW: Heading Left + Narrative Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end presence-fade">
          <div className="lg:col-span-7 flex flex-col justify-end">
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.6vw] xl:text-[3.1rem] font-bold tracking-tight text-[var(--fg)] uppercase leading-[0.94]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span>ROOTED IN INDIA.</span>
              <br />
              <span className="text-[var(--ac)]">CONNECTED EVERYWHERE.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end lg:justify-end">
            <p
              className="font-body text-sm sm:text-[15px] text-[var(--mut)] leading-relaxed max-w-lg"
              style={{ fontFamily: 'var(--b)' }}
            >
              From our engineering and brand design studios in India, we partner with ambitious
              founders and enterprises across the UAE, UK, US, Norway, Greece, Australia, and Canada.
            </p>
          </div>
        </div>

        {/* BOTTOM ROW: Full-Width Accurate Natural Earth Map Stage */}
        <div className="w-full relative presence-fade">
          <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--ln)] bg-[var(--cd)] shadow-[0_25px_60px_rgba(0,0,0,0.16)] p-3.5 sm:p-5">
            {/* Header Telemetry Strip */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[var(--ln)] font-mono text-[10px] text-[var(--mut)]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ac)]" />
                <span className="text-[var(--fg)] uppercase tracking-wider">
                  GLOBAL PRESENCE // 8 COUNTRIES
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline">IST {istTime}</span>
                <span className="text-[var(--ac)]">LIVE CONNECTIVITY</span>
              </div>
            </div>

            {/* SVG World Map Viewport */}
            <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[46vh] min-h-[280px] max-h-[450px] bg-[var(--bg)] rounded-xl overflow-hidden border border-[var(--ln)] flex items-center justify-center">
              <svg
                viewBox="0 0 1000 480"
                className="w-full h-full object-contain px-2 sm:px-6 py-2"
                role="img"
                aria-label="World map highlighting India, UAE, UK, US, Norway, Greece, Australia, and Canada"
              >
                <defs>
                  <pattern
                    id="worldDotMuted"
                    width="5.5"
                    height="5.5"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2.2" cy="2.2" r="1.05" fill="var(--mut)" opacity="0.34" />
                  </pattern>

                  <pattern
                    id="worldDotActive"
                    width="5"
                    height="5"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2.2" cy="2.2" r="1.35" fill="#FF4D00" opacity="0.9" />
                  </pattern>

                  <filter id="onytNodeGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <linearGradient id="onytArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FF8540" stopOpacity="0.55" />
                  </linearGradient>
                </defs>

                {/* 1. Accurate Background Continents */}
                <path
                  d={WORLD_LAND_PATH}
                  fill="url(#worldDotMuted)"
                  stroke="var(--ln)"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />

                {/* 2. Highlighted Target Countries (Accurate Outlines + Orange Halftone Fill) */}
                {HIGHLIGHT_COUNTRIES.map((country) => {
                  const isSelected = activeCountry.code === country.code;
                  return (
                    <path
                      key={country.code}
                      d={country.d}
                      fill="url(#worldDotActive)"
                      stroke={isSelected || country.isHome ? '#FF4D00' : 'rgba(255, 77, 0, 0.72)'}
                      strokeWidth={isSelected || country.isHome ? '1.35' : '0.85'}
                      strokeLinejoin="round"
                      className="cursor-pointer transition-all duration-300"
                      style={{
                        opacity: isSelected ? 1 : 0.85,
                      }}
                      onMouseEnter={() => setActiveCode(country.code)}
                      onClick={() => setActiveCode(country.code)}
                    />
                  );
                })}

                {/* 3. Curved Trajectory Arcs from India (HOME) */}
                {HIGHLIGHT_COUNTRIES.filter((c) => !c.isHome).map((country) => {
                  const isSelected = activeCountry.code === country.code;
                  const mx = (homeCountry.x + country.x) / 2;
                  const dist = Math.hypot(country.x - homeCountry.x, country.y - homeCountry.y);
                  const lift = Math.min(130, Math.max(28, dist * 0.28));
                  const my = Math.min(homeCountry.y, country.y) - lift;
                  const arcD = `M ${homeCountry.x} ${homeCountry.y} Q ${mx} ${my} ${country.x} ${country.y}`;

                  return (
                    <path
                      key={`arc-${country.code}`}
                      d={arcD}
                      fill="none"
                      stroke="url(#onytArcGrad)"
                      strokeWidth={isSelected ? '1.9' : '1.15'}
                      strokeDasharray="700"
                      opacity={isSelected ? 1 : 0.68}
                      className="presence-arc pointer-events-none transition-all duration-300"
                    />
                  );
                })}

                {/* 4. Glowing Country Nodes & Labels */}
                {HIGHLIGHT_COUNTRIES.map((country) => {
                  const isSelected = activeCountry.code === country.code;
                  return (
                    <g
                      key={`node-${country.code}`}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveCode(country.code)}
                      onClick={() => setActiveCode(country.code)}
                    >
                      {(country.isHome || isSelected) && (
                        <circle
                          cx={country.x}
                          cy={country.y}
                          r={country.isHome ? 14 : 11}
                          fill="none"
                          stroke="#FF4D00"
                          strokeWidth="1"
                          opacity="0.45"
                        >
                          <animate
                            attributeName="r"
                            from={country.isHome ? '7' : '5'}
                            to={country.isHome ? '20' : '16'}
                            dur="2.4s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            from="0.7"
                            to="0"
                            dur="2.4s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}

                      <circle
                        cx={country.x}
                        cy={country.y}
                        r={country.isHome ? 7 : isSelected ? 6 : 4.5}
                        fill="rgba(255, 77, 0, 0.28)"
                      />

                      <circle
                        cx={country.x}
                        cy={country.y}
                        r={country.isHome ? 4 : isSelected ? 3.5 : 2.8}
                        fill={country.isHome || isSelected ? '#FF4D00' : '#FF8540'}
                        stroke="var(--bg)"
                        strokeWidth="1"
                        filter="url(#onytNodeGlow)"
                      />

                      <text
                        x={country.labelPos[0]}
                        y={country.labelPos[1]}
                        textAnchor="middle"
                        fill={isSelected || country.isHome ? 'var(--fg)' : 'var(--mut)'}
                        fontSize="9.5"
                        fontWeight={isSelected || country.isHome ? '700' : '500'}
                        letterSpacing="0.16em"
                        className="font-mono uppercase select-none transition-colors duration-200"
                      >
                        {country.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating Active Country Inspection Card */}
              <div className="absolute top-2.5 left-2.5 max-w-[230px] p-2.5 rounded-lg bg-[var(--cd)]/95 border border-[var(--ln)] backdrop-blur-md shadow-2xl pointer-events-none transition-all duration-300">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="font-mono text-[9px] text-[var(--ac)] uppercase tracking-wider font-bold">
                    {activeCountry.isHome ? '★ HOME STUDIO' : `${activeCountry.num} · CLIENT MARKET`}
                  </span>
                </div>
                <h4 className="font-display text-xs font-bold text-[var(--fg)] leading-tight">
                  {activeCountry.name}
                </h4>
              </div>

              {/* Bottom Watermark */}
              <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between font-mono text-[8.5px] text-[var(--mut)] pointer-events-none">
                <span>TAP OR HOVER COUNTRIES TO INSPECT</span>
                <span className="text-[var(--fg)]/70">onyt GLOBAL MESH</span>
              </div>
            </div>

            {/* Bottom Country Selector Pills */}
            <div className="flex flex-wrap gap-1.5 pt-3 mt-2.5 border-t border-[var(--ln)]">
              {HIGHLIGHT_COUNTRIES.map((country) => {
                const isActive = activeCountry.code === country.code;
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => setActiveCode(country.code)}
                    onMouseEnter={() => setActiveCode(country.code)}
                    className={`px-3 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#FF4D00] text-white font-semibold shadow-[0_0_15px_rgba(255,77,0,0.4)]'
                        : 'bg-[var(--fg)]/[0.04] text-[var(--mut)] border border-[var(--ln)] hover:border-[var(--ac)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {country.num} · {country.name}
                    {country.isHome ? ' (HOME)' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
