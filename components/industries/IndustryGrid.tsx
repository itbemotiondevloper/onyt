'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES_PAGE_DATA } from './industriesData';

export default function IndustryGrid() {
  const { grid } = INDUSTRIES_PAGE_DATA;
  const items = grid.items;
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeItem = items[activeIdx] || items[0];

  return (
    <section
      id="explorer"
      className="relative w-full min-h-screen lg:h-[100svh] lg:min-h-[680px] lg:max-h-[980px] flex items-center justify-center bg-[var(--bg)] border-b border-[var(--ln)] px-6 sm:px-10 lg:px-16 pt-24 pb-14 lg:py-16 overflow-hidden"
      aria-label="Sectors we drive forward"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[620px] h-[460px] bg-[radial-gradient(ellipse_at_center,rgba(255,77,0,0.09)_0%,transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="w-full max-w-[1440px] mx-auto relative z-10 flex flex-col justify-center gap-6 sm:gap-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--ln)] pb-5">
          <div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--fg)] leading-[0.98]"
              style={{ fontFamily: 'var(--d)' }}
            >
              Sectors we drive <span className="text-[var(--ac)]">forward.</span>
            </h2>
          </div>

          <p
            className="text-xs sm:text-sm text-[var(--mut)] max-w-sm leading-relaxed"
            style={{ fontFamily: 'var(--b)' }}
          >
            Select a vertical to inspect how we pair performance, brand, and custom engineering for category leadership.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Open-Air 2-Column Editorial Index (No Boxy Table) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            {items.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <Link
                  key={item.slug}
                  href={`/industries/${item.slug}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className="group relative flex items-center justify-between gap-3 py-3 border-b border-[var(--ln)] transition-all duration-200"
                >
                  {/* Active bottom accent line */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-[-1px] h-[2px] bg-[var(--ac)] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-1/3'
                    }`}
                  />

                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-[11px] font-semibold transition-colors shrink-0 ${
                        isActive ? 'text-[var(--ac)]' : 'text-[var(--mut)]'
                      }`}
                    >
                      {item.number}
                    </span>

                    <h3
                      className={`text-base sm:text-[17px] font-bold tracking-tight truncate transition-all duration-200 ${
                        isActive
                          ? 'text-[var(--fg)] translate-x-1'
                          : 'text-[var(--mut)] group-hover:text-[var(--fg)]'
                      }`}
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'text-[var(--ac)] translate-x-0.5 -translate-y-0.5 opacity-100'
                        : 'text-[var(--mut)] opacity-0 group-hover:opacity-70'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Column: Cinematic Active Vertical Spotlight Card */}
          <div className="lg:col-span-5 flex">
            <Link
              href={`/industries/${activeItem.slug}`}
              className="group relative w-full min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] rounded-3xl overflow-hidden border border-[var(--ln)] bg-[#0c0a09] shadow-2xl flex flex-col justify-end p-6 sm:p-8 transition-all duration-300 hover:border-[var(--ac)]/60"
            >
              {/* Background Image */}
              <Image
                key={activeItem.slug}
                src={activeItem.image || '/svc-dev.jpg'}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale contrast-110 brightness-75 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20 pointer-events-none" />

              {/* Top Badge */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-10">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] font-semibold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  {activeItem.number} // VERTICAL
                </span>
                <span className="font-mono text-xs text-white/60 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  {activeIdx + 1} / {items.length}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 space-y-3">
                <h3
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F2EDE6] tracking-tight leading-none"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {activeItem.title}
                </h3>

                <p
                  className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {activeItem.shortDesc}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(activeItem.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/10 text-white/85 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--ac)] text-white text-xs font-semibold tracking-wide group-hover:bg-[var(--a2)] transition-colors">
                    <span>Explore Sector</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
