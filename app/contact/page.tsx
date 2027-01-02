'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { leadsService } from '@/services/leads.service';
import { ArrowDownRight, ArrowUpRight, Check, User, Mail, Building2, Phone, FileText, Target } from 'lucide-react';
import { useSiteContent } from '@/hooks/useSiteContent';

const DISCIPLINES = [
  'Performance Marketing',
  'Branding',
  'Web & App Dev',
  'Scaling & CRO',
  'Cyber Security',
];

export default function ContactPage() {
  const { data: contactData } = useSiteContent('contact');
  const ch = contactData.hero;
  const cf = contactData.form;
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

  const filledCount = [
    name.trim(),
    email.trim(),
    brandName.trim(),
    companyBrief.trim(),
    message.trim(),
    consent ? '1' : '',
  ].filter(Boolean).length;
  const briefProgress = Math.round((filledCount / 6) * 100);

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
                <span>{ch.availability} · {istTime} IST</span>
              </div>
            </div>

            {/* Center Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-8 space-y-6">
                <h1
                  className="text-4xl sm:text-6xl lg:text-[5vw] xl:text-[5.4rem] font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.92]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  {ch.line1}
                  <br />
                  {ch.line2} <span className="text-[var(--ac)]">{ch.accentWord}</span>
                </h1>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-6">
                <p
                  className="text-base sm:text-lg text-[var(--mut)] leading-relaxed"
                  style={{ fontFamily: 'var(--b)' }}
                >
                  {ch.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a href="#inquiry-form" className="btn">
                    <span>{ch.ctaLabel}</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${ch.email}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg)] hover:text-[var(--ac)] transition-colors"
                  >
                    <span>{ch.email}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[var(--mut)]">
                  <a href={`tel:${ch.phone1.replace(/\s+/g, '')}`} className="hover:text-[var(--ac)] transition-colors">
                    {ch.phone1}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href={`tel:${ch.phone2.replace(/\s+/g, '')}`} className="hover:text-[var(--ac)] transition-colors">
                    {ch.phone2}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ 02. CENTERED PROJECT BRIEF FORM ══ */}
        <section id="inquiry-form" className="relative w-full min-h-[calc(100svh-72px)] py-8 sm:py-10 px-5 sm:px-10 lg:px-16 flex items-center justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full bg-[var(--ac)]/[0.05] blur-[110px]"
          />

          <div className="relative z-10 w-full max-w-[760px] mx-auto flex flex-col gap-4 sm:gap-5">
            {/* Compact Centered Heading */}
            <div className="flex flex-col items-center text-center gap-1.5">
              <h2
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.96]"
                style={{ fontFamily: 'var(--d)' }}
              >
                Start a <span className="text-[var(--ac)]">conversation.</span>
              </h2>
              <p
                className="text-xs sm:text-sm text-[var(--mut)] leading-snug max-w-md"
                style={{ fontFamily: 'var(--b)' }}
              >
                A few clear lines are enough. A founder or senior lead replies within one working day.
              </p>
            </div>

            {/* Compact Studio Card Form */}
            <div className="w-full rounded-2xl border border-[var(--ln)] bg-gradient-to-b from-white/[0.04] via-[var(--cd)]/95 to-[var(--cd)] backdrop-blur-md p-5 sm:p-6 shadow-[0_32px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.07)] relative overflow-hidden">
              {/* Subtle Studio Dot Grid Texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
              {/* Live Top Progress Hairline */}
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-white/[0.06]">
                <div
                  className="h-full bg-gradient-to-r from-[var(--ac)] via-[#ff7a33] to-[var(--ac)] transition-all duration-500 ease-out shadow-[0_0_12px_rgba(255,77,0,0.6)]"
                  style={{ width: `${Math.max(12, briefProgress)}%` }}
                />
              </div>
              {/* Subtle Architectural Corner Brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[var(--ac)]/65 rounded-tl-[2px]" />
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[var(--ac)]/65 rounded-tr-[2px]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-white/25 rounded-bl-[2px]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-white/25 rounded-br-[2px]" />

              {submitStatus === 'success' ? (
                <div className="py-8 flex flex-col items-center text-center gap-4">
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
                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                  {/* Discipline Selection */}
                  <div className="flex flex-col items-center text-center gap-2 pb-3 border-b border-[var(--ln)]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--mut)]">
                      What are we building?
                    </span>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {DISCIPLINES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                              active
                                ? 'bg-gradient-to-r from-[var(--ac)] to-[#ff6b26] text-white border-[var(--ac)] shadow-[0_0_18px_rgba(255,77,0,0.38)]'
                                : 'bg-[#090706]/90 text-[var(--fg)]/85 border-[var(--ln)] hover:border-[var(--ac)]/60 hover:bg-white/[0.04] hover:text-[var(--fg)]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                active ? 'bg-white' : 'bg-[var(--mut)]/50'
                              }`}
                            />
                            <span>{service}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 1: Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="group relative flex items-center rounded-xl border border-[var(--ln)] bg-[var(--bg)]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] focus-within:border-[var(--ac)] focus-within:shadow-[0_0_20px_rgba(255,77,0,0.14)] transition-all">
                      <User className="w-3.5 h-3.5 ml-3.5 shrink-0 text-[var(--mut)]/70 group-focus-within:text-[var(--ac)] transition-colors" />
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setErrorMsg('');
                          setName(e.target.value);
                        }}
                        placeholder="Your name *"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/45 outline-none"
                      />
                      <span className="pr-3 font-mono text-[9px] text-[var(--mut)]/40 group-focus-within:text-[var(--ac)]/80 transition-colors select-none">01</span>
                    </div>

                    <div className="group relative flex items-center rounded-xl border border-[var(--ln)] bg-[var(--bg)]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] focus-within:border-[var(--ac)] focus-within:shadow-[0_0_20px_rgba(255,77,0,0.14)] transition-all">
                      <Mail className="w-3.5 h-3.5 ml-3.5 shrink-0 text-[var(--mut)]/70 group-focus-within:text-[var(--ac)] transition-colors" />
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setErrorMsg('');
                          setEmail(e.target.value);
                        }}
                        placeholder="Work email *"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/45 outline-none"
                      />
                      <span className="pr-3 font-mono text-[9px] text-[var(--mut)]/40 group-focus-within:text-[var(--ac)]/80 transition-colors select-none">02</span>
                    </div>
                  </div>

                  {/* Row 2: Brand Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="group relative flex items-center rounded-xl border border-[var(--ln)] bg-[var(--bg)]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] focus-within:border-[var(--ac)] focus-within:shadow-[0_0_20px_rgba(255,77,0,0.14)] transition-all">
                      <Building2 className="w-3.5 h-3.5 ml-3.5 shrink-0 text-[var(--mut)]/70 group-focus-within:text-[var(--ac)] transition-colors" />
                      <input
                        id="contact-brand"
                        name="brandName"
                        type="text"
                        required
                        value={brandName}
                        onChange={(e) => {
                          setErrorMsg('');
                          setBrandName(e.target.value);
                        }}
                        placeholder="Brand name *"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/45 outline-none"
                      />
                      <span className="pr-3 font-mono text-[9px] text-[var(--mut)]/40 group-focus-within:text-[var(--ac)]/80 transition-colors select-none">03</span>
                    </div>

                    <div className="group relative flex items-center rounded-xl border border-[var(--ln)] bg-[var(--bg)]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] focus-within:border-[var(--ac)] focus-within:shadow-[0_0_20px_rgba(255,77,0,0.14)] transition-all">
                      <Phone className="w-3.5 h-3.5 ml-3.5 shrink-0 text-[var(--mut)]/70 group-focus-within:text-[var(--ac)] transition-colors" />
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone or WhatsApp (Optional)"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/45 outline-none"
                      />
                      <span className="pr-3 font-mono text-[9px] text-[var(--mut)]/40 group-focus-within:text-[var(--ac)]/80 transition-colors select-none">04</span>
                    </div>
                  </div>

                  {/* Row 3: Company Brief + Project & Goals side-by-side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="group relative flex items-start rounded-xl border border-[var(--ln)] bg-[var(--bg)]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] focus-within:border-[var(--ac)] focus-within:shadow-[0_0_20px_rgba(255,77,0,0.14)] transition-all">
                      <FileText className="w-3.5 h-3.5 ml-3.5 mt-3 shrink-0 text-[var(--mut)]/70 group-focus-within:text-[var(--ac)] transition-colors" />
                      <textarea
                        id="contact-company-brief"
                        name="companyBrief"
                        rows={3}
                        required
                        value={companyBrief}
                        onChange={(e) => {
                          setErrorMsg('');
                          setCompanyBrief(e.target.value);
                        }}
                        placeholder="Company brief *"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/45 outline-none resize-none"
                      />
                      <span className="pr-3 pt-3 font-mono text-[9px] text-[var(--mut)]/40 group-focus-within:text-[var(--ac)]/80 transition-colors select-none">05</span>
                    </div>

                    <div className="group relative flex items-start rounded-xl border border-[var(--ln)] bg-[var(--bg)]/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] focus-within:border-[var(--ac)] focus-within:shadow-[0_0_20px_rgba(255,77,0,0.14)] transition-all">
                      <Target className="w-3.5 h-3.5 ml-3.5 mt-3 shrink-0 text-[var(--mut)]/70 group-focus-within:text-[var(--ac)] transition-colors" />
                      <textarea
                        id="contact-goals"
                        name="message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => {
                          setErrorMsg('');
                          setMessage(e.target.value);
                        }}
                        placeholder="Tell us about your project and goals *"
                        className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--mut)]/45 outline-none resize-none"
                      />
                      <span className="pr-3 pt-3 font-mono text-[9px] text-[var(--mut)]/40 group-focus-within:text-[var(--ac)]/80 transition-colors select-none">06</span>
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-mono text-[var(--ac)]">{errorMsg}</p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="text-xs font-mono text-rose-500">
                      Something went wrong. Please try again or email hello@onyt.in.
                    </p>
                  )}

                  {/* Consent + Submit */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[var(--ln)]">
                    <label className="flex items-start gap-2.5 cursor-pointer max-w-md group select-none">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setErrorMsg('');
                          setConsent(e.target.checked);
                        }}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-all ${
                          consent
                            ? 'bg-[var(--ac)] border-[var(--ac)] text-white shadow-[0_0_10px_rgba(255,77,0,0.4)]'
                            : 'bg-[var(--bg)]/80 border-[var(--ln)] group-hover:border-[var(--ac)]/60'
                        }`}
                      >
                        {consent && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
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
