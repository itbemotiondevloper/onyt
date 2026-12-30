import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | onyt',
  description:
    'How onyt collects, uses, protects, and manages your personal and project information across onyt.in.',
};

const SECTIONS = [
  {
    num: '01',
    title: 'Information We',
    accent: 'Collect',
    body: [
      'When you submit a project inquiry, contact form, or newsletter request on onyt.in, we collect the details you voluntarily provide—such as your name, email address, phone number, company name, project scope, and message.',
      'We also collect limited technical metadata automatically when you browse our website, including browser type, device viewport, referring URL, and anonymized usage analytics to maintain site security and performance.',
    ],
  },
  {
    num: '02',
    title: 'How We Use',
    accent: 'Your Data',
    body: [
      'We use your information strictly to respond to project inquiries, prepare proposals, deliver contracted digital marketing, branding, web/app engineering, scaling, or cybersecurity services, and improve our website experience.',
      'onyt never sells, rents, or trades your personal or business information to third-party data brokers or advertisers.',
    ],
  },
  {
    num: '03',
    title: 'Cookies &',
    accent: 'Analytics',
    body: [
      'Our website uses essential cookies and privacy-conscious analytics to understand page performance, remember theme preferences, and keep interactive forms working reliably.',
      'You may disable cookies in your browser settings at any time; however, certain interactive features may behave differently.',
    ],
  },
  {
    num: '04',
    title: 'Data Security &',
    accent: 'Retention',
    body: [
      'We apply industry-standard technical and organizational safeguards—including encrypted HTTPS transport, access controls, and secure cloud storage—to protect your submitted information against unauthorized access or disclosure.',
      'We retain inquiry and client records only for as long as necessary to fulfill the purpose for which they were collected or to comply with applicable legal obligations.',
    ],
  },
  {
    num: '05',
    title: 'Third-Party',
    accent: 'Services',
    body: [
      'To operate our digital infrastructure and client workflows, we may rely on vetted infrastructure, analytics, and communication providers. These partners are bound by confidentiality and data-protection obligations.',
      'Our site may contain links to external websites or client case studies; onyt is not responsible for the privacy practices of external domains.',
    ],
  },
  {
    num: '06',
    title: 'Your Rights &',
    accent: 'Contact',
    body: [
      'You have the right to request access to, correction of, or deletion of your personal information held by onyt, as well as to withdraw consent for future communications at any time.',
      'To exercise any of these rights or ask privacy-related questions, reach out to us directly at hello@onyt.in.',
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              <span className="text-[var(--fg)] font-semibold">PRIVACY POLICY</span>
            </div>

            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase leading-[0.94]"
              style={{ fontFamily: 'var(--d)' }}
            >
              Privacy <span className="text-[var(--ac)]">Policy.</span>
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-base sm:text-lg text-[var(--mut)] max-w-2xl leading-relaxed">
                Transparency around how onyt collects, processes, and safeguards your data across{' '}
                <span className="text-[var(--fg)]">onyt.in</span> and client engagements.
              </p>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] shrink-0">
                LAST UPDATED · 2026
              </span>
            </div>
          </header>

          {/* Policy Sections */}
          <div className="divide-y divide-white/10">
            {SECTIONS.map((sec) => (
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
                Questions about <span className="text-[var(--ac)]">your privacy?</span>
              </h2>
              <p className="text-sm text-[var(--mut)]">
                Email us at{' '}
                <a href="mailto:hello@onyt.in" className="text-[var(--fg)] underline hover:text-[var(--ac)]">
                  hello@onyt.in
                </a>{' '}
                or review our{' '}
                <Link href="/terms" className="text-[var(--fg)] underline hover:text-[var(--ac)]">
                  Terms &amp; Conditions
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
