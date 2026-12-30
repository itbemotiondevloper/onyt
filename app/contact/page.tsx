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
  const [phone, setPhone] = useState('');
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
    if (!message.trim()) {
      setErrorMsg('Please tell us briefly about your project.');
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
        services: selectedServices.length > 0 ? selectedServices : ['General Inquiry'],
        message: message.trim(),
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
    setPhone('');
    setMessage('');
    setConsent(false);
  };

  const isReady = name.trim().length > 0 && /\S+@\S+\.\S+/.test(email.trim()) && message.trim().length > 0 && consent;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col selection:bg-[var(--ac)] selection:text-white">
      <div className="pb" id="pb"></div>
      <div className="gr"></div>
      <div className="cur"></div>
      <Nav />

      <main className="flex-1 w-full bg-[var(--bg)] text-[var(--fg)]">
        {/* ══ 01. MINIMAL STUDIO HERO ══ */}
        <section className="relative w-full min-h-[68vh] flex flex-col justify-between !px-6 sm:!px-10 lg:!px-16 !pt-28 sm:!pt-32 !pb-10 border-b border-[var(--ln)] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-24 right-[10%] w-[460px] h-[360px] bg-[var(--ac)]/[0.07] blur-[150px] rounded-full pointer-events-none"
          />

          <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-between gap-14">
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

              <div className="lg:col-span-4 space-y-6">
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
              </div>
            </div>
          </div>
        </section>

        {/* ══ 02. EDITORIAL BRIEF & LIVE DISPATCH ══ */}
        <section id="inquiry-form" className="w-full !py-16 sm:!py-20 !px-6 sm:!px-10 lg:!px-16">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left Sticky Column: Heading + Live Studio Dispatch Ticket */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <h2
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.96]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  Start a <span className="text-[var(--ac)]">conversation.</span>
                </h2>
                <p
                  className="text-sm sm:text-base text-[var(--mut)] leading-relaxed max-w-md"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  A few clear lines are enough. A founder or senior lead replies within one working day.
                </p>
              </div>

              {/* Minimal Live Dispatch Card */}
              <div className="rounded-2xl border border-[var(--ln)] bg-[var(--cd)] p-6 flex flex-col gap-5 font-mono text-xs">
                <div className="flex items-center justify-between pb-3.5 border-b border-[var(--ln)] text-[var(--mut)]">
                  <span>STUDIO DISPATCH</span>
                  <span className={isReady ? 'text-[#35d07f]' : 'text-[var(--ac)]'}>
                    {isReady ? '● READY TO SEND' : '○ DRAFTING'}
                  </span>
                </div>

                <div className="flex flex-col gap-3.5 text-[12px]">
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--mut)]">TO</span>
                    <span className="text-[var(--fg)]">hello@onyt.in</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--mut)]">FROM</span>
                    <span className="text-[var(--fg)] truncate max-w-[220px]">
                      {name.trim() || 'Your name'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--mut)]">FOCUS</span>
                    <span className="text-[var(--fg)] text-right truncate max-w-[220px]">
                      {selectedServices.length > 0 ? selectedServices.join(', ') : 'Select on the right'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Borderless Underline Form */}
            <div className="lg:col-span-7">
              {submitStatus === 'success' ? (
                <div className="py-12 border-t border-[var(--ln)] space-y-5">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-500 flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-3xl sm:text-4xl font-bold text-[var(--fg)]"
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    Received, <span className="text-[var(--ac)]">{name}.</span>
                  </h3>
                  <p className="text-base text-[var(--mut)] max-w-md leading-relaxed">
                    We have your brief and will reply to <span className="text-[var(--fg)]">{email}</span>{' '}
                    within one working day.
                  </p>
                  <button type="button" onClick={resetForm} className="btn g cursor-pointer">
                    Send another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                  {/* Discipline Selection */}
                  <div className="flex flex-col gap-3.5">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--mut)] block">
                      What are we building?
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {DISCIPLINES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-[var(--ac)] text-white border-[var(--ac)]'
                                : 'bg-transparent text-[var(--fg)] border-[var(--ln)] hover:border-[var(--ac)]'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Underline Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setErrorMsg('');
                        setName(e.target.value);
                      }}
                      placeholder="Your name *"
                      className="w-full border-b border-[var(--ln)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--mut)]/55 focus:border-[var(--ac)] outline-none transition-colors"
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
                      className="w-full border-b border-[var(--ln)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--mut)]/55 focus:border-[var(--ac)] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone or WhatsApp (Optional)"
                      className="w-full border-b border-[var(--ln)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--mut)]/55 focus:border-[var(--ac)] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={2}
                      required
                      value={message}
                      onChange={(e) => {
                        setErrorMsg('');
                        setMessage(e.target.value);
                      }}
                      placeholder="Tell us about your project, goals, and timeline *"
                      className="w-full border-b border-[var(--ln)] bg-transparent py-3 text-base text-[var(--fg)] placeholder:text-[var(--mut)]/55 focus:border-[var(--ac)] outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Consent + Submit */}
                  <div className="flex flex-col gap-5 pt-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setErrorMsg('');
                          setConsent(e.target.checked);
                        }}
                        className="mt-1 w-4 h-4 accent-[var(--ac)]"
                      />
                      <span className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed">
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

                    {errorMsg && (
                      <p className="text-xs font-mono text-[var(--ac)]">{errorMsg}</p>
                    )}
                    {submitStatus === 'error' && (
                      <p className="text-xs font-mono text-rose-500">
                        Something went wrong. Please try again or email hello@onyt.in.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn cursor-pointer"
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
