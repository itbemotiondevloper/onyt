'use client';

import React from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';

import AboutHero from '@/components/about/AboutHero';
import AboutStudioReel from '@/components/about/AboutStudioReel';
import AboutStory from '@/components/about/AboutStory';
import AboutDisciplines from '@/components/about/AboutDisciplines';
import AboutPrinciples from '@/components/about/AboutPrinciples';
// import AboutPeople from '@/components/about/AboutPeople';
import AboutTeam from '@/components/about/AboutTeam';
// import AboutCrew from '@/components/about/AboutCrew';
import AboutPartners from '@/components/about/AboutPartners';
import AboutPresence from '@/components/about/AboutPresence';
// import AboutWorkProof from '@/components/about/AboutWorkProof';
import IndustryFAQSection from '@/components/industries/IndustryFAQSection';
// import AboutInsights from '@/components/about/AboutInsights';

export default function AboutPage() {
  return (
    <>
      {/* Studio Overlays: Progress bar, film grain, magnetic cursor */}
      <div className="pb" id="pb"></div>
      <div className="gr"></div>
      <div className="cur"></div>

      {/* Global studio navbar */}
      <Nav />

      <main
        id="main-content"
        className="relative"
        style={{
          background: 'var(--bg, #070605)',
          color: 'var(--fg, #F2EDE6)',
          fontFamily: 'var(--b)',
          minHeight: '100vh',
        }}
      >
        {/* 01 / 12 — ABOUT onyt HERO */}
        <AboutHero />

        {/* 02 / 12 — STUDIO REEL */}
        <AboutStudioReel />

        {/* 03 / 12 — OUR STORY */}
        <AboutStory />

        {/* 04 / 12 — WHAT MAKES US onyt (DISCIPLINES) */}
        <AboutDisciplines />

        {/* 05 / 12 — OUR PRINCIPLES */}
        <AboutPrinciples />

        {/* 06 / 12 — THE PEOPLE (Hidden) */}
        {/* <AboutPeople /> */}

        {/* 07 / 12 — WHO WE PARTNER WITH */}
        <AboutPartners />

        {/* 08 / 12 — OUR PRESENCE */}
        <AboutPresence />

        {/* 09 / 12 — OUR WORK (Hidden) */}
        {/* <AboutWorkProof /> */}
        {/* 11 / 12 — MEET THE onyt CREW (Hidden) */}
        {/* <AboutTeam /> */}
        {/* <AboutCrew /> */}

        {/* 10 / 12 — FAQ (INDUSTRY PAGE FAQ & TESTIMONIAL) */}
        <IndustryFAQSection />



        {/* 12 / 12 — INSIGHTS (Hidden) */}
        {/* <AboutInsights /> */}
      </main>

      {/* Global studio footer */}
      <Footer />

      {/* Client-side motion controller */}
      <Motion />
    </>
  );
}

