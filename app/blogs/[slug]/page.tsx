import React from 'react';
import { BlogDetailsPageShared } from '@/components/blog/BlogDetailsPage';
import { postsService } from '@/services/posts.service';
import { ARTICLES_DATA } from '@/data/blogData';
import { Metadata } from 'next';

interface RouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const local = ARTICLES_DATA[slug];
  if (local) {
    return {
      title: `${local.title} | onyt`,
      description: local.introText,
      openGraph: {
        title: `${local.title} | onyt`,
        description: local.introText,
        images: local.image ? [{ url: local.image }] : [],
      },
    };
  }

  const post = await postsService.getPublishedPostBySlug(slug);
  if (!post) return {};
  return {
    title: String(post.seo?.metaTitle || post.title) + ' | onyt',
    description: post.seo?.metaDescription || post.excerpt,
    alternates: {
      canonical: post.seo?.canonicalUrl || undefined,
    },
    openGraph: {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      images: post.featuredImage ? [{ url: post.featuredImage }] : [],
    },
  };
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;
  return <BlogDetailsPageShared slug={slug} />;
}
