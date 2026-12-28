'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { postsService } from '@/services/posts.service';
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

const formatDate = (dateString: any) => {
  if (!dateString) return '';
  const dateObj = typeof dateString.toDate === 'function' ? dateString.toDate() : new Date(dateString);
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const INITIAL_STORIES: Article[] = Object.values(ARTICLES_DATA).map((article: any) => ({
  id: article.slug,
  slug: article.slug,
  title: (article.title || '').replace(/Digitory/gi, 'ONYT'),
  excerpt: (article.excerpt || '').replace(/Digitory/gi, 'ONYT'),
  date: article.date || 'July 2026',
  image: article.image || '/blogpage.jpg',
  category: article.category || 'Strategy',
}));

interface LatestStoriesProps {
  selectedCategory?: string;
  searchQuery?: string;
}

export default function LatestStories({
  selectedCategory = 'All Blogs',
  searchQuery = '',
}: LatestStoriesProps) {
  const [visibleCount, setVisibleCount] = useState(12);
  const [allStories, setAllStories] = useState<Article[]>(INITIAL_STORIES);

  useEffect(() => {
    let isMounted = true;
    async function loadPosts() {
      try {
        const posts = await postsService.getPosts({ status: 'Published', contentType: 'blog' });
        if (isMounted && posts && posts.length > 0) {
          const mapped: Article[] = posts.map((p: any) => ({
            id: p._id || p.id || p.slug,
            slug: p.slug,
            title: (p.title || '').replace(/Digitory/gi, 'ONYT'),
            excerpt: p.excerpt || '',
            date: formatDate(p.createdAt || p.publishedAt),
            image: p.featuredImage || '/hero-workspace.jpg',
            category: p.category?.name || p.categoryName || 'Strategy',
          }));
          setAllStories(mapped);
        }
      } catch {}
    }
    loadPosts();
    return () => { isMounted = false; };
  }, []);

  const filteredStories = allStories.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All Blogs' ||
      article.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      searchQuery.trim() === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featured = filteredStories[0];
  const gridStories = filteredStories.slice(1, visibleCount + 1);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 md:py-16 space-y-16">
      {/* Featured Article Split */}
      {featured && (
        <Link
          href={`/blogs/${featured.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-3xl border border-[var(--ln)] bg-[var(--cd)] hover:border-[var(--ac)]/60 transition-all"
        >
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[var(--ac)] text-white font-mono text-[10.5px] uppercase tracking-widest font-bold">
                FEATURED ARTICLE
              </span>
              <span className="px-3 py-1 rounded-full border border-[var(--ln)] text-[var(--mut)] font-mono text-[10.5px] uppercase tracking-widest">
                {featured.category}
              </span>
            </div>

            <h2
              className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--fg)] leading-tight group-hover:text-[var(--ac)] transition-colors"
              style={{ fontFamily: 'var(--d)' }}
            >
              {featured.title}
            </h2>

            {featured.excerpt && (
              <p className="text-sm sm:text-base text-[var(--mut)] leading-relaxed line-clamp-3" style={{ fontFamily: 'var(--b)' }}>
                {featured.excerpt}
              </p>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[var(--ln)]">
              <span className="font-mono text-xs text-[var(--mut)] uppercase tracking-wider">
                {featured.date}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ac)] font-semibold">
                <span>Read article</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--ln)] bg-[#120f0d]">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700"
            />
          </div>
        </Link>
      )}

      {/* Latest Stories Grid */}
      <div className="space-y-8">
        <div className="flex items-end justify-between border-b border-[var(--ln)] pb-5">
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)] uppercase"
            style={{ fontFamily: 'var(--d)' }}
          >
            Latest <span className="text-[var(--ac)]">stories</span>
          </h2>
          <span className="font-mono text-xs text-[var(--mut)] uppercase tracking-widest">
            {filteredStories.length} ARTICLES
          </span>
        </div>

        {filteredStories.length === 0 ? (
          <div className="py-16 text-center text-[var(--mut)] font-mono text-sm">
            No articles match your current filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {gridStories.map((story) => (
              <Link
                key={story.id}
                href={`/blogs/${story.slug}`}
                className="group rounded-2xl border border-[var(--ln)] bg-[var(--cd)] hover:border-[var(--ac)]/60 overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-[#120f0d] overflow-hidden border-b border-[var(--ln)]">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-widest text-[var(--ac)] mb-2">
                      <span>{story.category}</span>
                      <span className="text-[var(--mut)]">·</span>
                      <span className="text-[var(--mut)]">{story.date}</span>
                    </div>

                    <h3
                      className="text-lg sm:text-xl font-bold text-[var(--fg)] leading-snug group-hover:text-[var(--ac)] transition-colors line-clamp-2"
                      style={{ fontFamily: 'var(--d)' }}
                    >
                      {story.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-[var(--ln)] flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[var(--mut)] group-hover:text-[var(--ac)]">
                    <span>Read article</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filteredStories.length > visibleCount + 1 && (
          <div className="pt-6 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((v) => v + 9)}
              className="px-7 py-3 rounded-full border border-[var(--ln)] hover:border-[var(--ac)] text-xs font-mono uppercase tracking-wider text-[var(--fg)] hover:text-[var(--ac)] transition-colors cursor-pointer"
            >
              Load more articles
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
