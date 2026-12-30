import React from 'react';
import SolutionDetailTemplate from '@/components/services/detail/SolutionDetailTemplate';
import { getServiceDetailData } from '@/components/services/detail/serviceDetailData';
import { Metadata } from 'next';
import { generateSeoMetadata } from '@/lib/seo';

interface RouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getServiceDetailData(slug);

  const cleanTitle = data.title || 'Performance Marketing';

  return await generateSeoMetadata('Solution', slug, {
    title: `${cleanTitle} | onyt Studio`,
    description: data.subcopy,
    openGraph: {
      title: `${cleanTitle} | onyt Studio`,
      description: data.subcopy,
      type: 'website',
    },
  });
}

export async function generateStaticParams() {
  return [
    { slug: 'performance-marketing' },
    { slug: 'brand-identity' },
    { slug: 'scaling-cro' },
    { slug: 'cyber-security' },
    { slug: 'digital-engineering' },
    { slug: 'website-development' },
    { slug: 'search-engine-optimization' },
    { slug: 'content-strategy-creation' },
    { slug: 'custom-technology-development' },
  ];
}

export default async function Page({ params }: RouteProps) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug || 'performance-marketing';
  return <SolutionDetailTemplate slug={slug} />;
}
