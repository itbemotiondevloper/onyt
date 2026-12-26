'use client';

import React from 'react';
import SmoothScrollProvider from '@/components/services/SmoothScrollProvider';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

import { getServiceDetailData, ServiceDetailData } from './serviceDetailData';
import ServiceHero from './ServiceHero';
import ServiceValue from './ServiceValue';
import ServiceCapabilities from './ServiceCapabilities';
import ServiceApproach from './ServiceApproach';
import ServiceWork from './ServiceWork';
import ServiceWhyOnyt from './ServiceWhyOnyt';
import ServiceFAQ from './ServiceFAQ';
import ServiceFinalCTA from './ServiceFinalCTA';

export interface SolutionDetailTemplateProps {
  slug?: string;
  overrideData?: Partial<ServiceDetailData>;
}

export default function SolutionDetailTemplate({
  slug = 'performance-marketing',
  overrideData,
}: SolutionDetailTemplateProps) {
  // Load structured data for this service slug
  const baseData = getServiceDetailData(slug);
  const data: ServiceDetailData = overrideData
    ? { ...baseData, ...overrideData }
    : baseData;

  return (
    <SmoothScrollProvider>
      {/* Navigation */}
      <Nav />

      <main
        id="main-content"
        className="relative w-full bg-[#070605] text-[#F2EDE6] overflow-x-hidden"
        style={{ fontFamily: 'var(--b)' }}
      >
        {/* SECTION 01 — HERO */}
        <ServiceHero data={data} />

        {/* SECTION 02 — SERVICE OVERVIEW / VALUE */}
        <ServiceValue data={data} />

        {/* SECTION 03 — WHAT WE DO */}
        <ServiceCapabilities data={data} />

        {/* SECTION 04 — OUR APPROACH */}
        <ServiceApproach data={data} />

        {/* SECTION 05 — SELECTED WORK */}
        <ServiceWork data={data} />

        {/* SECTION 06 — WHY ONYT */}
        <ServiceWhyOnyt data={data} />

        {/* SECTION 07 — FAQ */}
        <ServiceFAQ data={data} />

        {/* SECTION 08 — FINAL CTA */}
        <ServiceFinalCTA data={data} />
      </main>

      {/* Footer */}
      <Footer />
    </SmoothScrollProvider>
  );
}
