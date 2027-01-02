'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Search } from 'lucide-react';
import { useSiteContent } from '@/hooks/useSiteContent';

interface BlogHeroProps {
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

const STUDIO_PROOF = [
  { value: '₹1,500Cr+', label: 'Client Revenue' },
  { value: '300+', label: 'Clients' },
  { value: '22x', label: 'Peak ROAS' },
  { value: '10+', label: 'Global Markets' },
];

const CASE_STUDY_CATEGORIES = [
  'All Case Studies',
  'Performance Marketing',
  'Brand Marketing',
  'Social Media & Content',
  'Website & CRO',
];

export default function BlogHero({
  selectedCategory = 'All Case Studies',
  onSelectCategory,
  searchQuery = '',
  onSearchChange,
}: BlogHeroProps) {
  const { data } = useSiteContent('caseStudies');
  const ch = data.hero;
  const [internalCategory, setInternalCategory] = useState('All Case Studies');
  const activeCategory = onSelectCategory ? selectedCategory : internalCategory;
  const categories = CASE_STUDY_CATEGORIES;

  const handleCategoryClick = (cat: string) => {
    if (onSelectCategory) onSelectCategory(cat);
    else setInternalCategory(cat);
  };

  return (
    <section className="relative w-full min-h-[100svh] flex flex-col justify-between !px-5 sm:!px-10 lg:!px-16 !pt-20 sm:!pt-28 lg:!pt-32 !pb-6 sm:!pb-8 border-b border-[var(--ln)] overflow-hidden bg-[var(--bg)]">
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-[8%] w-[560px] h-[420px] bg-[var(--ac)]/[0.09] blur-[160px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-between gap-5 sm:gap-10">
        {/* Top Bar: Breadcrumb + Studio Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--mut)]"
            style={{ fontFamily: 'var(--b)' }}
          >
            <Link href="/" className="hover:text-[var(--fg)] transition-colors">
              Home
            </Link>
            <span className="text-[var(--ac)]">~&gt;</span>
            <span className="text-[var(--fg)] font-semibold">Case Studies</span>
          </div>

          <div
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--mut)]"
            style={{ fontFamily: 'var(--b)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[var(--ac)] animate-pulse" />
            <span>Verified Client Outcomes</span>
          </div>
        </div>

        {/* Centerpiece: Oversized Headline + Subcopy + 2x2 Proof Grid */}
        <div className="my-auto flex flex-col gap-10 lg:gap-12">
          <h1
            className="text-5xl sm:text-7xl lg:text-[6.2vw] xl:text-[6.8rem] font-extrabold tracking-[-0.035em] text-[var(--fg)] leading-[0.94]"
            style={{ fontFamily: 'var(--d)' }}
          >
            Real brands.
            <br />
            Compound <span className="text-[var(--ac)]">outcomes.</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <p
                className="text-base sm:text-xl text-[var(--mut)] leading-relaxed max-w-xl"
                style={{ fontFamily: 'var(--b)' }}
              >
                {ch.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#case-study-list" className="btn">
                  <span>Browse Case Studies</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <Link href="/contact" data-contact-popup="true" className="btn g">
                  <span>Start a project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Clean 2x2 Hairline Studio Proof Strip */}
            <div className="lg:col-span-5 grid grid-cols-2 border border-[var(--ln)] rounded-2xl overflow-hidden bg-[var(--cd)]">
              {(ch.proofStats || STUDIO_PROOF).map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`p-5 sm:p-6 flex flex-col justify-between gap-2 ${
                    idx % 2 === 0 ? 'border-r border-[var(--ln)]' : ''
                  } ${idx < 2 ? 'border-b border-[var(--ln)]' : ''}`}
                >
                  <span
                    className="text-2xl sm:text-3xl font-extrabold text-[var(--ac)] tracking-tight leading-none"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs font-medium tracking-wide text-[var(--mut)]"
                    style={{ fontFamily: 'var(--b)' }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Anchored Filter Bar + Search */}
        <div className="pt-5 border-t border-[var(--ln)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isAct = activeCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  aria-pressed={isAct}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    isAct
                      ? 'bg-[var(--ac)] text-white border-[var(--ac)] font-semibold'
                      : 'bg-transparent text-[var(--mut)] border-[var(--ln)] hover:border-[var(--ac)]/60 hover:text-[var(--fg)]'
                  }`}
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {onSearchChange && (
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[var(--mut)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search case studies..."
                style={{ fontFamily: 'var(--b)' }}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-[var(--ln)] bg-[var(--cd)] text-sm text-[var(--fg)] placeholder:text-[var(--mut)] focus:outline-none focus:border-[var(--ac)] transition-colors"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
