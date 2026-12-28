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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Column: Instant Hover / Click Vertical List */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[var(--ln)] border-y border-[var(--ln)]">
            {items.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <Link
                  key={item.slug}
                  href={`/industries/${item.slug}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`group flex items-center justify-between gap-4 py-3.5 sm:py-4 px-3 sm:px-4 transition-all duration-200 ${
                    isActive
                      ? 'bg-white/[0.04]'
                      : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold transition-colors ${
                        isActive ? 'text-[var(--ac)]' : 'text-[var(--mut)]'
                      }`}
                    >
                      {item.number}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`text-lg sm:text-xl lg:text-2xl font-bold tracking-tight truncate transition-colors ${
                          isActive ? 'text-[var(--fg)]' : 'text-[var(--fg)]/70 group-hover:text-[var(--fg)]'
                        }`}
                        style={{ fontFamily: 'var(--d)' }}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:flex items-center gap-1.5">
                      {(item.tags || []).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-medium border transition-colors ${
                            isActive
                              ? 'border-[var(--ac)]/40 text-[var(--ac)] bg-[var(--ac)]/10'
                              : 'border-[var(--ln)] text-[var(--mut)]'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        isActive
                          ? 'border-[var(--ac)] bg-[var(--ac)] text-white translate-x-0.5'
                          : 'border-[var(--ln)] text-[var(--mut)] group-hover:border-[var(--fg)]/40'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right Column: Cinematic Active Vertical Spotlight Card */}
          <div className="lg:col-span-6 flex">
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
