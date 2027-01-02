'use client';

import React from 'react';
import SmoothScrollProvider from '@/components/services/SmoothScrollProvider';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';

import { getServiceDetailData, ServiceDetailData } from './serviceDetailData';
import { useSiteContent } from '@/hooks/useSiteContent';
import ServiceHero from './ServiceHero';
import ServiceValue from './ServiceValue';
import ServiceCapabilities from './ServiceCapabilities';
import ServiceApproach from './ServiceApproach';
import ServiceCompare from './ServiceCompare';
import ServiceDeliverables from './ServiceDeliverables';
import ServicePricing from './ServicePricing';
import ServiceProcess from './ServiceProcess';
import ServiceStandards from './ServiceStandards';
import ServiceFAQ from './ServiceFAQ';
import ServiceFinalCTA from './ServiceFinalCTA';

export interface SolutionDetailTemplateProps {
  slug?: string;
  overrideData?: Partial<ServiceDetailData>;
}

export default function SolutionDetailTemplate({
  slug = 'website-development',
  overrideData,
}: SolutionDetailTemplateProps) {
  const { data: cmsDetails } = useSiteContent('serviceDetails');
  const baseData = (cmsDetails as Record<string, ServiceDetailData>)?.[slug] || getServiceDetailData(slug);
  const data: ServiceDetailData = overrideData
    ? { ...baseData, ...overrideData }
    : baseData;

  return (
    <SmoothScrollProvider>
      <div className="pb" id="pb"></div>
      <div className="gr"></div>
      <div className="cur"></div>
      <Nav />

      <main
        id="main-content"
        className="relative w-full bg-[#070605] text-[#F2EDE6]"
        style={{ fontFamily: 'var(--b)' }}
      >
        <ServiceHero data={data} />
        <ServiceValue data={data} />
        <ServiceCapabilities data={data} />
        <ServiceApproach data={data} />
        <ServiceCompare data={data} />
        <ServiceDeliverables data={data} />
        <ServicePricing data={data} />
        <ServiceProcess data={data} />
        <ServiceStandards data={data} />
        <ServiceFAQ data={data} />
        <ServiceFinalCTA data={data} />
      </main>

      <Footer />
      <Motion />
    </SmoothScrollProvider>
  );
}
