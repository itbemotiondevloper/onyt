'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { leadsService } from '@/services/leads.service';
import { ArrowRight, ArrowLeft, Check, Phone, Mail, MessageCircle } from 'lucide-react';

const INTEREST_OPTIONS = [
  'Performance Marketing',
  'Branding & Identity',
  'Website Development',
  'Scaling & CRO',
  'Cyber Security',
  'Something else',
];

export default function ContactPage() {
  const [step, setStep] = useState(0); // 0..5 (6 steps)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    selectedServices: [] as string[],
    message: '',
    phone: '',
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  // Calculate gamified charge percentage (6 fields)
  const completedCount = [
    formState.name.trim().length > 0,
    formState.email.trim().includes('@'),
    formState.selectedServices.length > 0,
    formState.message.trim().length > 0,
    formState.phone.trim().length > 0,
    formState.consent,
  ].filter(Boolean).length;

  const chargePct = Math.round((completedCount / 6) * 100);

  const toggleService = (service: string) => {
    setErrorMsg('');
    setFormState((prev) => {
      const exists = prev.selectedServices.includes(service);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== service)
          : [...prev.selectedServices, service],
      };
    });
  };

  const canAdvance = () => {
    if (step === 0) return formState.name.trim().length > 0;
    if (step === 1) return /\S+@\S+\.\S+/.test(formState.email.trim());
    if (step === 2) return formState.selectedServices.length > 0;
    if (step === 3) return formState.message.trim().length > 0;
    if (step === 4) return true; // phone optional
    if (step === 5) return formState.consent;
    return true;
  };

  const handleNext = async () => {
    setErrorMsg('');
    if (!canAdvance()) {
      if (step === 0) setErrorMsg('Please enter your name to continue.');
      if (step === 1) setErrorMsg('Please enter a valid email address.');
      if (step === 2) setErrorMsg('Please select at least one area of interest.');
      if (step === 3) setErrorMsg('Please tell us briefly what you want to build or fix.');
      if (step === 5) setErrorMsg('Please agree to be contacted about this enquiry.');
      return;
    }

    if (step < 5) {
      setStep((s) => s + 1);
      return;
    }

    // Submit on final step
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      await leadsService.submitContactMessage({
        name: formState.name.trim(),
        phone: formState.phone.trim() || 'Not provided',
        email: formState.email.trim(),
        services: formState.selectedServices,
        message: formState.message.trim(),
      });
      setIsSubmitting(false);
      setSubmitStatus('success');
    } catch (error) {
      console.error('Failed to submit contact message:', error);
      setIsSubmitting(false);
      setSubmitStatus('error');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && step !== 3) {
      e.preventDefault();
      handleNext();
    }
  };

  const stepLabels = [
    'What should we call you?',
    'Where can we reach you?',
    'What are you looking to build?',
    'What are you trying to build or fix?',
    'A number, if you would like a call · optional',
    'Confirm & send your enquiry',
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col selection:bg-[var(--ac)] selection:text-white">
      <Nav />

      <main className="flex-1 w-full bg-[var(--bg)] text-[var(--fg)]">
        {/* ══ 01. CONVERSATIONAL HERO ══ */}
        <section className="relative w-full min-h-[78vh] lg:min-h-[86vh] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-10 border-b border-[var(--ln)] overflow-hidden">
          <div className="absolute top-1/3 right-[8%] w-[520px] h-[380px] bg-[#FF4D00]/[0.07] blur-[160px] rounded-full pointer-events-none" />

          <div className="max-w-[1440px] w-full mx-auto relative z-10 flex-1 flex flex-col justify-between gap-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--mut)]">
              <Link href="/" className="hover:text-[var(--fg)] transition-colors">HOME</Link>
              <span className="text-[var(--ac)]">~&gt;</span>
              <span className="text-[var(--fg)] font-semibold">CONTACT</span>
            </div>

            {/* 12-Col Split: Headline Left + Conversational Chat Bubbles Right */}
            <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h1
                  className="text-4xl sm:text-6xl lg:text-[4.4vw] xl:text-[4.8rem] font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.92]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  <span>Let&apos;s talk about what you want </span>
                  <span className="relative inline-block text-[var(--ac)] pb-2">
                    to build.
                    <svg viewBox="0 0 220 14" fill="none" className="absolute left-0 bottom-0 w-full h-3" preserveAspectRatio="none">
                      <path d="M 2 9 Q 55 2, 110 8 T 218 6" stroke="var(--ac)" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[var(--mut)] leading-relaxed max-w-lg" style={{ fontFamily: 'var(--b)' }}>
                  Tell us where you are and where you want to get to. We will reply with honest next steps.
                </p>
              </div>

              {/* Right: Conversational Trajectory Visual */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl border border-[var(--ln)] bg-[var(--cd)] p-6 sm:p-8 space-y-4 overflow-hidden shadow-2xl">
                  <svg
                    viewBox="0 0 420 190"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
                    fill="none"
                  >
                    <path d="M 24 176 C 140 165, 250 130, 396 22" stroke="var(--ac)" strokeWidth="2" strokeDasharray="5 5" />
                    <circle cx="396" cy="22" r="5" fill="var(--ac)" />
                  </svg>

                  <div className="relative z-10 flex justify-start">
                    <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-bl-sm border border-[var(--ln)] bg-[#0d0b09] text-sm text-[var(--fg)] shadow-md">
                      <p>“Hi ONYT, we&apos;d like to scale our brand and digital product.”</p>
                      <span className="inline-flex gap-1 mt-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ac)] animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ac)] animate-bounce" style={{ animationDelay: '0.15s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ac)] animate-bounce" style={{ animationDelay: '0.3s' }} />
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-end">
                    <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-br-sm border border-[var(--ac)]/45 bg-[#150d09] text-sm text-[var(--fg)] flex items-center gap-2.5 shadow-md">
                      <span className="w-5 h-5 rounded-full bg-[var(--ac)] text-white flex items-center justify-center text-[10px] shrink-0">✓</span>
                      <p>We will reply with honest next steps.</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-start">
                    <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-bl-sm border border-[var(--ln)] bg-[#0d0b09] text-sm font-semibold text-[var(--fg)] shadow-md">
                      Now we&apos;re talking. Let&apos;s build it together!
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[var(--ln)] font-mono text-[11px] uppercase tracking-widest text-[var(--mut)]">
              <span>SCROLL |</span>
              <a href="#conversation" className="text-[var(--ac)] hover:underline">
                OR WRITE TO US BELOW ~&gt;
              </a>
            </div>
          </div>
        </section>

        {/* ══ 02. INTERACTIVE STEPPER FORM + WHAT HAPPENS NEXT ══ */}
        <section id="conversation" className="w-full py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
          <div className="max-w-[1440px] mx-auto space-y-12">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--ln)] pb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] font-semibold block mb-2">
                  START A CONVERSATION
                </span>
                <h2
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.95]"
                  style={{ fontFamily: 'var(--d)' }}
                >
                  Tell us about your project.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--mut)] max-w-md" style={{ fontFamily: 'var(--b)' }}>
                ~&gt; A few lines is enough. We will ask if we need more.
              </p>
            </div>

            {/* Interactive Typeform-Style Card */}
            <div className="rounded-3xl border border-[var(--ln)] bg-[var(--cd)] p-6 sm:p-10 lg:p-12 shadow-2xl space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Left Column: Gamified Charge Meter */}
                <div className="lg:col-span-4 p-6 rounded-2xl border border-[var(--ln)] bg-[var(--bg)] flex flex-col items-center text-center space-y-5">
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        stroke="var(--ac)"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray="264"
                        strokeDashoffset={264 - (264 * chargePct) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <span className="absolute font-display text-2xl font-extrabold text-[var(--fg)]" style={{ fontFamily: 'var(--d)' }}>
                      {chargePct}%
                    </span>
                  </div>

                  {/* 6 Progress Dots */}
                  <div className="flex items-center gap-2">
                    {[0, 1, 2, 3, 4, 5].map((dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => setStep(dotIdx)}
                        aria-label={`Jump to step ${dotIdx + 1}`}
                        className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                          dotIdx === step
                            ? 'bg-[var(--ac)] scale-125 shadow-[0_0_10px_var(--ac)]'
                            : dotIdx < step
                            ? 'bg-[var(--ac)]/60'
                            : 'border border-[var(--ln)] bg-transparent'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--mut)]">
                    {chargePct}% CHARGED — {6 - completedCount} {6 - completedCount === 1 ? 'field' : 'fields'} remaining
                  </p>
                </div>

                {/* Right Column: Single-Question Stepper */}
                <div className="lg:col-span-8" onKeyDown={handleKeyDown}>
                  {submitStatus === 'success' ? (
                    <div className="p-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                        <Check className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[var(--fg)]" style={{ fontFamily: 'var(--d)' }}>
                        Message received!
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--mut)] leading-relaxed">
                        Thank you, {formState.name}. A senior lead on our team will review your project details and reply to {formState.email} within one working day.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitStatus('idle');
                          setStep(0);
                          setFormState({ name: '', email: '', selectedServices: [], message: '', phone: '', consent: false });
                        }}
                        className="px-6 py-2.5 rounded-full border border-[var(--ln)] text-xs font-mono uppercase tracking-wider hover:border-[var(--ac)] cursor-pointer"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[var(--ac)] font-semibold">
                        <span>ONYT ASKS —— 0{step + 1} / 06</span>
                        {step > 0 && (
                          <button
                            type="button"
                            onClick={() => setStep((s) => Math.max(0, s - 1))}
                            className="inline-flex items-center gap-1 text-[var(--mut)] hover:text-[var(--fg)] cursor-pointer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back</span>
                          </button>
                        )}
                      </div>

                      <h3
                        className="text-2xl sm:text-4xl font-bold text-[var(--fg)] tracking-tight"
                        style={{ fontFamily: 'var(--d)' }}
                      >
                        {stepLabels[step]}
                      </h3>

                      {/* Step 0: Name */}
                      {step === 0 && (
                        <input
                          type="text"
                          autoFocus
                          value={formState.name}
                          onChange={(e) => { setErrorMsg(''); setFormState((p) => ({ ...p, name: e.target.value })); }}
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)] px-5 py-4 text-base text-[var(--fg)] placeholder:opacity-40 focus:border-[var(--ac)] outline-none transition-all"
                        />
                      )}

                      {/* Step 1: Email */}
                      {step === 1 && (
                        <input
                          type="email"
                          autoFocus
                          value={formState.email}
                          onChange={(e) => { setErrorMsg(''); setFormState((p) => ({ ...p, email: e.target.value })); }}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)] px-5 py-4 text-base text-[var(--fg)] placeholder:opacity-40 focus:border-[var(--ac)] outline-none transition-all"
                        />
                      )}

                      {/* Step 2: Services / Interest */}
                      {step === 2 && (
                        <div className="flex flex-wrap gap-3">
                          {INTEREST_OPTIONS.map((service) => {
                            const isSelected = formState.selectedServices.includes(service);
                            return (
                              <button
                                type="button"
                                key={service}
                                onClick={() => toggleService(service)}
                                className={`px-5 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2.5 cursor-pointer border ${
                                  isSelected
                                    ? 'bg-[var(--ac)] text-white border-[var(--ac)] shadow-md'
                                    : 'bg-[var(--bg)] text-[var(--fg)] border-[var(--ln)] hover:border-[var(--ac)]/50'
                                }`}
                              >
                                <span className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${isSelected ? 'bg-white text-[var(--ac)]' : 'border border-[var(--ln)]'}`}>
                                  {isSelected && '✓'}
                                </span>
                                <span>{service}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Step 3: Message */}
                      {step === 3 && (
                        <textarea
                          autoFocus
                          rows={4}
                          value={formState.message}
                          onChange={(e) => { setErrorMsg(''); setFormState((p) => ({ ...p, message: e.target.value })); }}
                          placeholder="Who is it for, and what should change once it exists?"
                          className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)] px-5 py-4 text-base text-[var(--fg)] placeholder:opacity-40 focus:border-[var(--ac)] outline-none transition-all resize-none"
                        />
                      )}

                      {/* Step 4: Phone (Optional) */}
                      {step === 4 && (
                        <input
                          type="tel"
                          autoFocus
                          value={formState.phone}
                          onChange={(e) => { setErrorMsg(''); setFormState((p) => ({ ...p, phone: e.target.value })); }}
                          placeholder="+91 70225 11122"
                          className="w-full rounded-xl border border-[var(--ln)] bg-[var(--bg)] px-5 py-4 text-base text-[var(--fg)] placeholder:opacity-40 focus:border-[var(--ac)] outline-none transition-all"
                        />
                      )}

                      {/* Step 5: Consent */}
                      {step === 5 && (
                        <label className="flex items-start gap-3.5 p-5 rounded-xl border border-[var(--ln)] bg-[var(--bg)] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formState.consent}
                            onChange={(e) => { setErrorMsg(''); setFormState((p) => ({ ...p, consent: e.target.checked })); }}
                            className="mt-1 w-4 h-4 accent-[var(--ac)]"
                          />
                          <span className="text-sm text-[var(--fg)]/85 leading-relaxed">
                            I agree to be contacted about this enquiry.
                          </span>
                        </label>
                      )}

                      {errorMsg && (
                        <p className="text-xs font-mono text-[var(--ac)]">{errorMsg}</p>
                      )}
                      {submitStatus === 'error' && (
                        <p className="text-xs font-mono text-rose-400">Submission failed. Please check your connection or email us directly.</p>
                      )}

                      <div className="flex items-center gap-4 pt-2">
                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--ac)] hover:bg-[var(--a2)] text-white font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_24px_rgba(255,77,0,0.35)] cursor-pointer"
                        >
                          <span>{isSubmitting ? 'Sending...' : step === 5 ? 'Send enquiry' : 'Continue'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        {step !== 3 && (
                          <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-widest text-[var(--mut)]">
                            PRESS ENTER ↵
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ~> WHAT HAPPENS NEXT Strip */}
              <div className="pt-10 border-t border-[var(--ln)] space-y-6">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--ac)] font-semibold block">
                  ~&gt; WHAT HAPPENS NEXT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { num: '01', title: 'We read it', desc: 'A person on the team reads your message, not a bot.' },
                    { num: '02', title: 'We reply', desc: 'You get a considered answer by email, with questions where we need them.' },
                    { num: '03', title: 'We talk it through', desc: 'If it is a fit, we set up a call to shape the work together.' },
                  ].map((item) => (
                    <div key={item.num} className="space-y-1.5 border-l-2 border-[var(--ac)]/40 pl-4">
                      <span className="font-mono text-xs text-[var(--ac)] font-bold">{item.num}</span>
                      <h4 className="font-display text-lg font-bold text-[var(--fg)]" style={{ fontFamily: 'var(--d)' }}>
                        {item.title}
                      </h4>
                      <p className="text-sm text-[var(--mut)] leading-relaxed" style={{ fontFamily: 'var(--b)' }}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Contact Bar */}
            <div className="rounded-3xl border border-[var(--ln)] bg-[var(--cd)] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="text-2xl font-bold text-[var(--fg)]" style={{ fontFamily: 'var(--d)' }}>
                  Prefer to talk now?
                </h3>
                <p className="text-sm text-[var(--mut)]">
                  Reach us directly. +91 70225 11122 · hello@onyt.com · #85, Vaibhav Bldg, Gandhi Bazaar, Basavangudi, Bangalore — 560004
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/917022511122"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--ac)] hover:bg-[var(--a2)] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp us</span>
                </a>
                <a
                  href="tel:+917022511122"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--ln)] hover:border-[var(--ac)] text-[var(--fg)] font-mono text-xs uppercase tracking-wider transition-all"
                >
                  <Phone className="w-4 h-4 text-[var(--ac)]" />
                  <span>Call us</span>
                </a>
                <a
                  href="mailto:hello@onyt.com"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--ln)] hover:border-[var(--ac)] text-[var(--fg)] font-mono text-xs uppercase tracking-wider transition-all"
                >
                  <Mail className="w-4 h-4 text-[var(--ac)]" />
                  <span>Email us</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
