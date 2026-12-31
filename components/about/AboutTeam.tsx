'use client';

import React, { useEffect, useRef } from 'react';

interface TeamMember {
  num: string;
  initial: string;
  name: string;
  role: string;
  archetype: string;
  bio: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    num: '01',
    initial: 'K',
    name: 'Krupa',
    role: 'MD - Business & Strategy',
    archetype: 'The Vision Setter',
    bio: 'Sees where a brand can go and keeps everyone moving towards it.',
  },
  {
    num: '02',
    initial: 'H',
    name: 'Hussain',
    role: 'MD - Operations',
    archetype: 'The Search Strategist',
    bio: 'Keeps operations on track and makes sure you show up when people search.',
  },
  {
    num: '03',
    initial: 'D',
    name: 'Deep',
    role: 'MD - Tech',
    archetype: 'The Problem Solver',
    bio: 'Turns ideas into websites and apps that work smoothly and securely.',
  },
  {
    num: '04',
    initial: 'J',
    name: 'Jalay',
    role: 'Creative Director & Content Lead',
    archetype: 'The Scene Setter',
    bio: 'Directs the shoot and makes every frame tell your story.',
  },
];

export default function AboutTeam() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: any;
    const initAnimations = async () => {
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.from('.team-card-reveal', {
            y: 28,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          });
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
      id="team"
      className="relative w-full min-h-[85vh] lg:min-h-[100svh] flex items-center !py-16 sm:!py-20 !px-6 sm:!px-10 lg:!px-16 border-b border-[var(--ln)] bg-[var(--bg)] overflow-hidden"
      aria-label="Meet the onyt Crew"
    >
      <div className="max-w-[1440px] w-full mx-auto flex flex-col gap-10 lg:gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--ln)] pb-6">
          <h2
            className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.96]"
            style={{ fontFamily: 'var(--d)' }}
          >
            Meet the <span className="text-[var(--ac)]">onyt crew.</span>
          </h2>

          <p
            className="text-sm sm:text-base text-[var(--mut)] max-w-md leading-relaxed"
            style={{ fontFamily: 'var(--b)' }}
          >
            Different talents. Same obsession: making your brand stand out.
          </p>
        </div>

        {/* 4-Column Editorial Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.num} className="team-card-reveal group flex flex-col gap-4">
              {/* Portrait Placeholder Frame */}
              <div className="relative aspect-[4/5] w-full rounded-2xl border border-[var(--ln)] bg-[var(--cd)] overflow-hidden transition-all duration-300 group-hover:border-[var(--ac)]/65">
                {/* Subtle Studio Radial Rim Light */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,77,0,0.12)_0%,transparent_70%)] opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Fine Architectural Crosshair */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-[1px] bg-[var(--ln)] opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-1/2 w-[1px] bg-[var(--ln)] opacity-45"
                />

                {/* Top Metadata Strip */}
                <div className="relative z-10 flex items-center justify-between p-4">
                  <span className="font-mono text-xs font-bold text-[var(--ac)]">
                    {member.num}
                  </span>
                  <span className="px-2.5 py-1 rounded-full border border-[var(--ln)] bg-[var(--bg)]/85 backdrop-blur-sm font-mono text-[10px] uppercase tracking-wider text-[var(--mut)]">
                    {member.archetype}
                  </span>
                </div>

                {/* Stylized Portrait Silhouette + Monogram Placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                  <span
                    className="text-[7.5rem] sm:text-[8.5rem] font-extrabold leading-none tracking-tighter text-[var(--fg)]/[0.06] group-hover:text-[var(--ac)]/[0.14] transition-colors duration-500"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {member.initial}
                  </span>
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute w-28 h-28 text-[var(--fg)]/15 group-hover:text-[var(--ac)]/35 transition-colors duration-500"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="60" cy="40" r="18" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M26 104 C26 78, 94 78, 94 104"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Bottom Placeholder Tag */}
                <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-widest text-[var(--mut)]">
                  <span>PORTRAIT</span>
                  <span className="text-[var(--ac)]">onyt CREW</span>
                </div>
              </div>

              {/* Member Details */}
              <div className="flex flex-col gap-1.5 px-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3
                    className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)] group-hover:text-[var(--ac)] transition-colors"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {member.name}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ac)] font-medium">
                    · {member.role}
                  </span>
                </div>

                <p
                  className="text-sm text-[var(--mut)] leading-relaxed"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
