'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, ArrowUpRight, Bookmark } from 'lucide-react';
import { postsService } from '../../services/posts.service';
import { categoriesService } from '../../services/categories.service';

interface BlogHeroProps {
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

const formatDate = (dateString: any) => {
  if (!dateString) return 'July 15, 2026';
  const dateObj = typeof dateString.toDate === 'function' ? dateString.toDate() : new Date(dateString);
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default function BlogHero({
  selectedCategory = 'All Blogs',
  onSelectCategory,
  searchQuery = '',
  onSearchChange,
}: BlogHeroProps) {
  const [internalCategory, setInternalCategory] = useState('All Blogs');
  const [featuredPost, setFeaturedPost] = useState<any>({
    title: 'How Restaurants, Bars, and Breweries Can Slash Wastage and Unlock Growth Margins',
    excerpt: 'Practical systems for cutting operational leakage, automating inventory telemetry, and protecting unit economics.',
    slug: 'how-restaurants-bars-and-breweries-can-slash-wastage',
    createdAt: '2026-07-15',
    featuredImage: '/How Restaurants, Bars.jpg',
    category: 'Strategy',
  });

  const activeCategory = onSelectCategory ? selectedCategory : internalCategory;

  useEffect(() => {
    let isMounted = true;
    async function loadFeatured() {
      try {
        const posts = await postsService.getPosts({ status: 'Published', isFeatured: true, limitCount: 1 });
        if (isMounted && posts && posts.length > 0) {
          setFeaturedPost(posts[0]);
        }
      } catch {}
    }
    loadFeatured();
    return () => { isMounted = false; };
  }, []);

  const [categories, setCategories] = useState<string[]>([
    'All Blogs',
    'Strategy',
    'Automation',
    'Inventory',
    'Restaurant Operations',
    'Kitchen',
  ]);

  useEffect(() => {
    let isMounted = true;
    async function loadCategories() {
      try {
        const cats = await categoriesService.getCategories();
        if (isMounted && cats && cats.length > 0) {
          const names = Array.from(new Set(['All Blogs', ...cats.map((c: any) => c.name)]));
          setCategories(names);
        }
      } catch {}
    }
    loadCategories();
    return () => { isMounted = false; };
  }, []);

  const handleCategoryClick = (category: string) => {
    if (onSelectCategory) onSelectCategory(category);
    else setInternalCategory(category);
  };

  const catName =
    typeof featuredPost.category === 'object' && featuredPost.category
      ? featuredPost.category.name
      : featuredPost.category || featuredPost.categoryName || 'Strategy';

  return (
    <section className="w-full border-b border-[var(--ln)] bg-[var(--bg)]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pb-12 sm:pb-16 space-y-12">
        {/* 12-Col Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-6 lg:min-h-[68vh]">
          {/* Left: Breadcrumb + H1 + Subcopy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--mut)]">
              <Link href="/" className="hover:text-[var(--fg)] transition-colors">HOME</Link>
              <span className="text-[var(--ac)]">~&gt;</span>
              <span className="text-[var(--fg)] font-semibold">BLOGS</span>
            </div>

            <h1
              className="text-4xl sm:text-6xl lg:text-[4.5vw] xl:text-[5rem] font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.92]"
              style={{ fontFamily: 'var(--d)' }}
            >
              <span>Ideas worth </span>
              <span className="relative inline-block text-[var(--ac)] pb-2">
                acting on.
                <svg viewBox="0 0 260 14" fill="none" className="absolute left-0 bottom-0 w-full h-3" preserveAspectRatio="none">
                  <path d="M 2 9 Q 65 2, 130 8 T 258 6" stroke="var(--ac)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--mut)] leading-relaxed max-w-lg" style={{ fontFamily: 'var(--b)' }}>
              Practical notes on building brands and technology: performance systems, engineering, and the infrastructure behind them.
            </p>

            <div className="flex items-center gap-6 pt-2 font-mono text-[11px] uppercase tracking-widest text-[var(--mut)]">
              <span>SCROLL |</span>
              <span className="text-[var(--ac)]">LATEST FROM THE TEAM ~&gt;</span>
            </div>
          </div>

          {/* Right: Fanned Stacked Article Card Deck + Circular Read-Time Ring */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-6">
            {/* Back Tilted Card */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute w-[88%] max-w-[440px] h-[340px] rounded-3xl border border-[var(--ln)] bg-[var(--cd)]/60 -rotate-6 -translate-x-5 translate-y-4 pointer-events-none"
            />

            {/* Front Featured Stacked Card */}
            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="group relative z-10 w-full max-w-[450px] rounded-3xl border border-[var(--ln)] bg-[var(--cd)] hover:border-[var(--ac)] transition-all duration-300 shadow-2xl overflow-hidden"
            >
              {/* Bookmark Ribbon */}
              <div className="absolute top-4 right-4 z-20 w-8 h-10 rounded-b-lg bg-[var(--ac)] text-white flex items-center justify-center shadow-lg">
                <Bookmark className="w-4 h-4 fill-current" />
              </div>

              <div className="relative h-52 w-full bg-[#120f0d] overflow-hidden border-b border-[var(--ln)]">
                <Image
                  src={featuredPost.featuredImage || '/How Restaurants, Bars.jpg'}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-[var(--ac)]">
                  <span>{catName}</span>
                  <span className="text-[var(--mut)]">·</span>
                  <span className="text-[var(--mut)]">{formatDate(featuredPost.createdAt)}</span>
                </div>

                <h2
                  className="text-lg sm:text-xl font-bold text-[var(--fg)] leading-snug line-clamp-2 group-hover:text-[var(--ac)] transition-colors"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {featuredPost.title}
                </h2>

                <div className="pt-2 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[var(--mut)] group-hover:text-[var(--ac)]">
                  <span>Read article</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Floating Circular Reading-Time Ring */}
            <div className="hidden sm:flex absolute -bottom-2 right-2 lg:right-4 z-20 w-24 h-24 rounded-full border border-[var(--ac)]/50 bg-[var(--bg)] shadow-xl flex-col items-center justify-center text-center">
              <span className="font-display text-lg font-extrabold text-[var(--ac)] leading-none" style={{ fontFamily: 'var(--d)' }}>
                6 MIN
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--mut)] mt-1">
                READ
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Bar + Search */}
        <div className="pt-6 border-t border-[var(--ln)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {categories.map((cat) => {
              const isAct = activeCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  aria-pressed={isAct}
                  className={`relative px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    isAct
                      ? 'text-[var(--ac)] font-bold'
                      : 'text-[var(--mut)] hover:text-[var(--fg)]'
                  }`}
                >
                  <span>{cat}</span>
                  {isAct && (
                    <span className="absolute inset-x-2 bottom-0 h-0.5 bg-[var(--ac)] rounded-full" />
                  )}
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
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[var(--ln)] bg-[var(--cd)] text-sm text-[var(--fg)] placeholder:text-[var(--mut)] focus:outline-none focus:border-[var(--ac)] transition-colors"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
