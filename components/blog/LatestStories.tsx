'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ARTICLES_DATA } from '@/data/blogData';

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  date: string;
  image: string;
  category: string;
}

const INITIAL_STORIES: Article[] = Object.values(ARTICLES_DATA).map((article) => ({
  id: article.slug,
  slug: article.slug,
  title: article.title,
  excerpt: article.introText,
  date: article.date,
  image: article.image || '/svc-performance.jpg',
  category: article.category,
}));

interface LatestStoriesProps {
  selectedCategory?: string;
  searchQuery?: string;
}

export default function LatestStories({
  selectedCategory = 'All Case Studies',
  searchQuery = '',
}: LatestStoriesProps) {
  const [visibleCount, setVisibleCount] = useState(12);
  const allStories = INITIAL_STORIES;

  const filteredStories = allStories.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All Case Studies' ||
      article.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      searchQuery.trim() === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleStories = filteredStories.slice(0, visibleCount);

  return (
    <section id="case-study-list" className="w-full max-w-[1440px] mx-auto !px-6 sm:!px-10 lg:!px-16 !py-12 md:!py-16 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ln)] pb-5">
        <h2
          className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)] uppercase"
          style={{ fontFamily: 'var(--d)' }}
        >
          All <span className="text-[var(--ac)]">case studies</span>
        </h2>
        <span className="font-mono text-xs text-[var(--mut)] uppercase tracking-widest">
          {filteredStories.length} {filteredStories.length === 1 ? 'CASE STUDY' : 'CASE STUDIES'}
        </span>
      </div>

      {/* 2-Column Editorial Case Study Showcase */}
      {filteredStories.length === 0 ? (
        <div className="py-16 text-center text-[var(--mut)] font-mono text-sm">
          No case studies match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {visibleStories.map((story, idx) => (
            <Link
              key={story.id}
              href={`/case-studies/${story.slug}`}
              className="group rounded-2xl border border-[var(--ln)] bg-[var(--cd)] hover:border-[var(--ac)]/65 overflow-hidden flex flex-col sm:flex-row transition-all duration-300"
            >
              <div className="relative w-full sm:w-[46%] aspect-[16/9] sm:aspect-auto sm:min-h-[210px] bg-[#070605] overflow-hidden border-b sm:border-b-0 sm:border-r border-[var(--ln)] shrink-0">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-widest">
                    <span className="text-[var(--ac)] font-semibold">{story.category}</span>
                    <span className="text-[var(--mut)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3
                    className="text-lg sm:text-xl font-bold text-[var(--fg)] leading-snug group-hover:text-[var(--ac)] transition-colors line-clamp-2"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {story.title}
                  </h3>

                  {story.excerpt && (
                    <p
                      className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed line-clamp-2"
                      style={{ fontFamily: 'var(--b)' }}
                    >
                      {story.excerpt}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[var(--ln)] flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--mut)] group-hover:text-[var(--ac)]">
                  <span>{story.date || 'Case Study'}</span>
                  <span className="inline-flex items-center gap-1">
                    Read <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {filteredStories.length > visibleCount && (
        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((v) => v + 8)}
            className="px-7 py-3 rounded-full border border-[var(--ln)] hover:border-[var(--ac)] text-xs font-mono uppercase tracking-wider text-[var(--fg)] hover:text-[var(--ac)] transition-colors cursor-pointer"
          >
            Load more case studies
          </button>
        </div>
      )}
    </section>
  );
}
