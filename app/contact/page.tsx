'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { leadsService } from '@/services/leads.service';
import { ArrowDownRight, ArrowUpRight, Check } from 'lucide-react';

const DISCIPLINES = [
  'Performance Marketing',
  'Branding',
  'Web & App Dev',
  'Scaling & CRO',
  'Cyber Security',
];

export default function ContactPage() {
  const [istTime, setIstTime] = useState('--:--');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyBrief, setCompanyBrief] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
          })
        );
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const toggleService = (service: string) => {
    setErrorMsg('');
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!brandName.trim()) {
      setErrorMsg('Please enter your brand name.');
      return;
    }
    if (!companyBrief.trim()) {
      setErrorMsg('Please enter your company brief.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please tell us briefly about your project and goals.');
      return;
    }
    if (!consent) {
      setErrorMsg('Please confirm that we may contact you regarding this enquiry.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      await leadsService.submitContactMessage({
        name: name.trim(),
        phone: phone.trim() || 'Not provided',
        email: email.trim(),
        businessName: brandName.trim(),
        companyBrief: companyBrief.trim(),
        services: selectedServices.length > 0 ? selectedServices : ['General Inquiry'],
        message: message.trim(),
        source: 'Contact Page',
      });
      setIsSubmitting(false);
      setSubmitStatus('success');
    } catch (error) {
      console.error('Failed to submit contact message:', error);
      setIsSubmitting(false);
      setSubmitStatus('error');
    }
  };

  const resetForm = () => {
    setSubmitStatus('idle');
    setErrorMsg('');
    setSelectedServices([]);
    setName('');
    setEmail('');
    setBrandName('');
    setPhone('');
    setCompanyBrief('');
    setMessage('');
    setConsent(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col selection:bg-[var(--ac)] selection:text-white">
      <div className="pb" id="pb"></div>
      <div className="gr"></div>
      <div className="cur"></div>
      <Nav />

      <main className="flex-1 w-full bg-[var(--bg)] text-[var(--fg)]">
        {/* ══ 01. MINIMAL STUDIO HERO ══ */}
        <section className="relative w-full lg:min-h-[68vh] flex flex-col justify-start lg:justify-between !px-5 sm:!px-10 lg:!px-16 !pt-24 sm:!pt-28 lg:!pt-32 !pb-10 sm:!pb-14 lg:!pb-16 border-b border-[var(--ln)] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-24 right-[10%] w-[460px] h-[360px] bg-[var(--ac)]/[0.07] blur-[150px] rounded-full pointer-events-none"
          />

          <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-start lg:justify-between gap-8 sm:gap-12 lg:gap-14">
            {/* Top Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--mut)]">
                <Link href="/" className="hover:text-[var(--fg)] transition-colors">
                  HOME
                </Link>
                <span className="text-[var(--ac)]">~&gt;</span>
                <span className="text-[var(--fg)] font-semibold">CONTACT</span>
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--mut)]">
                <span className="w-2 h-2 rounded-full bg-[#35d07f] animate-pulse" />
                <span>Now booking Q1 2027 · {istTime} IST</span>
              </div>
            </div>

            {/* Center Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-8 space-y-6">
                <h1
                  className="text-4xl sm:text-6xl lg:text-[5vw] xl:text-[5.4rem] font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.92]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  Build what
                  <br />
                  moves <span className="text-[var(--ac)]">markets.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-6">
                <p
                  className="text-base sm:text-lg text-[var(--mut)] leading-relaxed"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  Strategy, brand, engineering, and performance — aligned under one sharp team.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a href="#inquiry-form" className="btn">
                    <span>Write a brief</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:hello@onyt.in"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg)] hover:text-[var(--ac)] transition-colors"
                  >
                    <span>hello@onyt.in</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[var(--mut)]">
                  <a href="tel:+919033921032" className="hover:text-[var(--ac)] transition-colors">
                    +91 90339 21032
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="tel:+917778888017" className="hover:text-[var(--ac)] transition-colors">
                    +91 77788 88017
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 02. CENTERED PROJECT BRIEF FORM ══ */}
        <section id="inquiry-form" className="w-full !py-12 sm:!py-14 !px-6 sm:!px-10 lg:!px-16 flex justify-center">
          <div className="w-full max-w-[760px] !mx-auto flex flex-col gap-6 sm:gap-7">
            {/* Top Centered Heading */}
            <div className="flex flex-col items-center text-center gap-2">
              <h2
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.98]"
                style={{ fontFamily: 'var(--d)' }}
              >
                Start a <span className="text-[var(--ac)]">conversation.</span>
              </h2>
              <p
                className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed max-w-md"
                style={{ fontFamily: 'var(--b)' }}
              >
                A few clear lines are enough. A founder or senior lead replies within one working day.
              </p>
            </div>

            {/* Centered Studio Card Form */}
            <div className="w-full rounded-3xl border border-[var(--ln)] bg-[var(--cd)] p-6 sm:p-8 lg:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.22)] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--ac)]/70 to-transparent"
              />

              {submitStatus === 'success' ? (
                <div className="py-10 flex flex-col items-center text-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-500 flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl font-bold text-[var(--fg)]"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    Received, <span className="text-[var(--ac)]">{name}.</span>
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--mut)] max-w-md leading-relaxed">
                    We have your brief and will reply to <span className="text-[var(--fg)]">{email}</span>{' '}
                    within one working day.
                  </p>
                  <button type="button" onClick={resetForm} className="btn g cursor-pointer">
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Discipline Selection */}
                  <div className="flex flex-col items-center text-center gap-2.5 pb-2 border-b border-[var(--ln)]">
                    <span
                      className="text-[11px] uppercase tracking-widest text-[var(--mut)] block"
                      style={{ fontFamily: 'var(--b)' }}
                    >
                      What are we building?
                    </span>
                    <div className="flex flex-wrap justify-center gap-2">
                      {DISCIPLINES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${active
                              ? 'bg-[var(--ac)] text-white border-[var(--ac)] shadow-[0_0_16px_rgba(255,77,0,0.3)]'
                              : 'bg-[var(--bg)]/55 text-[var(--fg)] border-[var(--ln)] hover:border-[var(--ac)]/60'
                              }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inputs: Row 1 (Name + Email) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setErrorMsg('');
                        setName(e.target.value);
                      }}
                      placeholder="Your name *"
                      className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/40 focus:border-[var(--ac)] outline-none transition-colors"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setErrorMsg('');
                        setEmail(e.target.value);
                      }}
                      placeholder="Work email *"
                      className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/40 focus:border-[var(--ac)] outline-none transition-colors"
                    />
                  </div>

                  {/* Inputs: Row 2 (Brand Name + Phone) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => {
                        setErrorMsg('');
                        setBrandName(e.target.value);
                      }}
                      placeholder="Brand name *"
                      className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/40 focus:border-[var(--ac)] outline-none transition-colors"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone or WhatsApp (Optional)"
                      className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/40 focus:border-[var(--ac)] outline-none transition-colors"
                    />
                  </div>

                  {/* Company Brief (Mandatory) */}
                  <div>
                    <textarea
                      rows={2}
                      required
                      value={companyBrief}
                      onChange={(e) => {
                        setErrorMsg('');
                        setCompanyBrief(e.target.value);
                      }}
                      placeholder="Company brief *"
                      className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/40 focus:border-[var(--ac)] outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Project & Goals (No Timeline Word) */}
                  <div>
                    <textarea
                      rows={2}
                      required
                      value={message}
                      onChange={(e) => {
                        setErrorMsg('');
                        setMessage(e.target.value);
                      }}
                      placeholder="Tell us about your project and goals *"
                      className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/40 focus:border-[var(--ac)] outline-none transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-mono text-[var(--ac)]">{errorMsg}</p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="text-xs font-mono text-rose-500">
                      Something went wrong. Please try again or email hello@onyt.in.
                    </p>
                  )}

                  {/* Consent + Compact Pill Submit */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[var(--ln)]">
                    <label className="flex items-start gap-2.5 cursor-pointer max-w-md">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setErrorMsg('');
                          setConsent(e.target.checked);
                        }}
                        className="mt-0.5 w-4 h-4 accent-[var(--ac)] shrink-0"
                      />
                      <span className="text-xs text-[var(--mut)] leading-relaxed">
                        I agree to be contacted by onyt regarding this enquiry and acknowledge the{' '}
                        <Link
                          href="/privacy-policy"
                          className="text-[var(--fg)] underline hover:text-[var(--ac)]"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn shrink-0 self-end sm:self-auto cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Sending brief...' : 'Send project brief ↗'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Motion />
    </div>
  );
}
