import React from 'react';
import { generateSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return await generateSeoMetadata('Page', 'blog', {
    title: 'Case Studies | onyt',
    description: 'Explore client case studies, growth outcomes, and engineering breakdowns.',
  });
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
