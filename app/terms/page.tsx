import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms & Conditions | onyt',
  description:
    'Terms and conditions governing the use of onyt.in and digital studio engagements with onyt.',
};

const TERMS_SECTIONS = [
  {
    num: '01',
    title: 'Acceptance of',
    accent: 'Terms',
    body: [
      'By accessing or using onyt.in, you agree to be bound by these Terms & Conditions and all applicable laws. If you do not agree with any part of these terms, please refrain from using our website.',
      'Project-specific deliverables, timelines, fees, and service scopes are governed by a separate written Statement of Work (SOW) or Master Services Agreement executed between you and onyt.',
    ],
  },
  {
    num: '02',
    title: 'Scope of',
    accent: 'Services',
    body: [
      'onyt provides branding, digital marketing, website and application development, conversion rate optimization (scaling), and cybersecurity services.',
      'Information published on this website—including case study metrics, benchmarks, and service descriptions—is provided for general informational purposes and does not constitute a binding offer or guaranteed outcome.',
    ],
  },
  {
    num: '03',
    title: 'Intellectual',
    accent: 'Property',
    body: [
      'All website content, visual systems, code, typography, brand marks, copy, and graphics on onyt.in are the intellectual property of onyt or its respective licensors and may not be reproduced or redistributed without prior written permission.',
      'For client engagements, ownership and licensing of final deliverables transfer in accordance with the signed project agreement upon full settlement of agreed invoices.',
    ],
  },
  {
    num: '04',
    title: 'Acceptable',
    accent: 'Use',
    body: [
      'You agree not to misuse onyt.in by attempting unauthorized access, probing vulnerabilities without explicit written authorization, scraping automated content at scale, or transmitting malicious payloads.',
      'We reserve the right to restrict access to any user or automated client that compromises the security or availability of our digital infrastructure.',
    ],
  },
  {
    num: '05',
    title: 'Limitation of',
    accent: 'Liability',
    body: [
      'To the fullest extent permitted by law, onyt shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your access to or inability to use onyt.in.',
      'While we strive to keep all site content accurate and available continuously, the website is provided on an "as is" and "as available" basis.',
    ],
  },
  {
    num: '06',
    title: 'Updates &',
    accent: 'Contact',
    body: [
      'onyt may update these Terms & Conditions periodically to reflect operational, legal, or regulatory changes. Continued use of the website after updates are posted constitutes acceptance of the revised terms.',
      'If you have questions regarding these terms or an active studio engagement, contact us at hello@onyt.in.',
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main
        id="main-content"
        className="min-h-screen bg-[#070605] text-[#F2EDE6] pt-32 pb-24 px-6 sm:px-10 lg:px-16"
        style={{ fontFamily: 'var(--b)' }}
      >
        <div className="max-w-[1120px] mx-auto space-y-16">
          {/* Header */}
          <header className="space-y-6 border-b border-white/10 pb-12">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--mut)]">
              <Link href="/" className="hover:text-[var(--fg)] transition-colors">
                HOME
              </Link>
              <span className="text-[var(--ac)]">~&gt;</span>
              <span className="text-[var(--fg)] font-semibold">TERMS &amp; CONDITIONS</span>
            </div>

            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase leading-[0.94]"
              style={{ fontFamily: 'var(--d)' }}
            >
              Terms &amp; <span className="text-[var(--ac)]">Conditions.</span>
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-base sm:text-lg text-[var(--mut)] max-w-2xl leading-relaxed">
                Clear terms governing your use of <span className="text-[var(--fg)]">onyt.in</span> and
                digital studio collaborations with onyt.
              </p>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] shrink-0">
                LAST UPDATED · 2026
              </span>
            </div>
          </header>

          {/* Terms Sections */}
          <div className="divide-y divide-white/10">
            {TERMS_SECTIONS.map((sec) => (
              <section
                key={sec.num}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] block">
                    {sec.num}
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-bold tracking-tight uppercase leading-tight"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {sec.title} <span className="text-[var(--ac)]">{sec.accent}</span>
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-white/75 leading-relaxed">
                  {sec.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom Contact Strip */}
          <div className="rounded-3xl border border-white/10 bg-[#100D0B] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ fontFamily: 'var(--d)' }}
              >
                Need clarification on <span className="text-[var(--ac)]">our terms?</span>
              </h2>
              <p className="text-sm text-[var(--mut)]">
                Write to{' '}
                <a href="mailto:hello@onyt.in" className="text-[var(--fg)] underline hover:text-[var(--ac)]">
                  hello@onyt.in
                </a>{' '}
                or read our{' '}
                <Link href="/privacy-policy" className="text-[var(--fg)] underline hover:text-[var(--ac)]">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <Link href="/contact" data-contact-popup="true" className="btn shrink-0">
              Let’s talk ↗
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
