import React from 'react';
import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import SolutionsHero from '@/components/services/SolutionsHero';
// import SolutionsRail from '@/components/services/SolutionsRail';
import ServicesShowcase from '@/components/services/ServicesShowcase';
import ConnectedSolutions from '@/components/services/ConnectedSolutions';
// import ApproachTimeline from '@/components/services/ApproachTimeline';
// import WhyQuest from '@/components/services/WhyQuest';
import CaseStudiesShowcase from '@/components/services/CaseStudiesShowcase';
import FinalCTA from '@/components/services/FinalCTA';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';

export const dynamic = 'force-dynamic';

export default function ServicesPage() {
  return (
    <>
      {/* Studio Overlays & Global ONYT Cursor */}
      <div className="pb" id="pb"></div>
      <div className="gr"></div>
      <div className="cur"></div>

      {/* Navigation */}
      <Nav />

      <main id="main-content" className="bg-[var(--bg)] text-[var(--fg)] min-h-screen">
        {/* 00 — Hero */}
        <SolutionsHero />

        {/* 01 — Services horizontal rail (Hidden) */}
        {/* <SolutionsRail /> */}
        <ServicesShowcase />

        {/* 02 — Connected ecosystem */}
        <ConnectedSolutions />

        {/* 03 — Our approach (Hidden) */}
        {/* <ApproachTimeline /> */}

        {/* 04 — Why onyt (Hidden) */}
        {/* <WhyQuest /> */}

        {/* 05 — Case studies */}
        <CaseStudiesShowcase />

        {/* 06 — Final CTA */}
        <FinalCTA />
      </main>

      <Footer />
      <Motion />
    </>
  );
}
