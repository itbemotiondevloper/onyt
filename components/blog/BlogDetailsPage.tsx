import React from 'react';
import BlogDetails from './BlogDetails';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { postsService } from '@/services/posts.service';
import { ARTICLES_DATA } from '@/data/blogData';
import { notFound } from 'next/navigation';

interface BlogDetailsPageSharedProps {
  slug: string;
}

export async function BlogDetailsPageShared({ slug }: BlogDetailsPageSharedProps) {
  const localArticle = ARTICLES_DATA[slug];

  let plainPost: any = null;
  if (localArticle) {
    const htmlContent = [
      `<p>${localArticle.introText}</p>`,
      ...localArticle.sections.map((sec) => {
        const paras = sec.paragraphs.map((p) => `<p>${p}</p>`).join('');
        const bullets = sec.bulletPoints?.length
          ? `<ul>${sec.bulletPoints.map((b) => `<li>${b}</li>`).join('')}</ul>`
          : '';
        return `<h2 id="${sec.id}">${sec.heading}</h2>${paras}${bullets}`;
      }),
    ].join('');

    plainPost = {
      _id: localArticle.slug,
      id: localArticle.slug,
      slug: localArticle.slug,
      title: localArticle.title,
      excerpt: localArticle.secondaryIntro || '',
      featuredImage: localArticle.image,
      category: localArticle.category,
      categoryName: localArticle.category,
      author: localArticle.author,
      createdAt: localArticle.date,
      content: htmlContent,
      tags: [],
    };
  } else {
    const post = await postsService.getPublishedPostBySlug(slug);
    if (!post) {
      notFound();
    }
    plainPost = JSON.parse(JSON.stringify(post));
  }

  return (
    <>
      {/* Studio Overlays: Progress bar, film grain, magnetic cursor */}
      <div className="pb" id="pb"></div>
      <div className="gr"></div>
      <div className="cur"></div>

      <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300 flex flex-col justify-between selection:bg-[var(--ac)] selection:text-white">
        <div>
          <Nav />
          <main className="pt-24 sm:pt-28 md:pt-32">
            <BlogDetails blog={plainPost} />
          </main>
        </div>
        <Footer />
      </div>

      <Motion />
    </>
  );
}
