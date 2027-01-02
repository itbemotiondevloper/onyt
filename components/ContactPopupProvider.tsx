'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { X, ArrowRight, Check } from 'lucide-react';
import { leadsService } from '@/services/leads.service';
import { useSiteContent } from '@/hooks/useSiteContent';

const SERVICE_OPTIONS = [
  'Branding',
  'Web & App Development',
  'Digital Marketing',
  'Scaling & CRO',
  'Cyber Security',
  'Other',
];

export default function ContactPopupProvider() {
  const { data: globalContent } = useSiteContent('global');
  const popupCopy = globalContent.popup;
  const serviceOptions = popupCopy.serviceOptions?.length ? popupCopy.serviceOptions : SERVICE_OPTIONS;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    services: [] as string[],
    message: '',
  });
  const [serviceError, setServiceError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const openModal = useCallback(() => {
    setStatus('idle');
    setServiceError(false);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Global listener for custom event + any Let's talk / CTA links
  useEffect(() => {
    const handleCustomOpen = () => openModal();
    window.addEventListener('onyt:open-contact', handleCustomOpen);

    const handleDocumentClick = (e: MouseEvent) => {
      if (pathname?.startsWith('/admin')) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a, button') as HTMLElement | null;
      if (!anchor) return;

      // Explicit attribute
      if (anchor.getAttribute('data-contact-popup') === 'true') {
        e.preventDefault();
        openModal();
        return;
      }

      // Intercept /contact or #contact CTA links & buttons (preserve main nav "Contact" page link)
      if (anchor.tagName === 'A') {
        const href = anchor.getAttribute('href') || '';
        const text = (anchor.textContent || '').trim().toLowerCase();
        const isMainNavContactLink = Boolean(anchor.closest('#nv')) || Boolean(anchor.closest('.mm') && text === 'contact');

        if ((href === '/contact' || href === '#contact') && !isMainNavContactLink && pathname !== '/contact') {
          e.preventDefault();
          openModal();
        }
      }
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => {
      window.removeEventListener('onyt:open-contact', handleCustomOpen);
      document.removeEventListener('click', handleDocumentClick, true);
    };
  }, [pathname, openModal]);

  // Escape key & scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeModal]);

  const toggleService = (svc: string) => {
    setServiceError(false);
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(svc)
        ? prev.services.filter((s) => s !== svc)
        : [...prev.services, svc],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.services.length === 0) {
      setServiceError(true);
      return;
    }
    setSubmitting(true);
    setStatus('idle');
    try {
      await leadsService.submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || 'Not provided',
        services: form.services,
        message: form.message.trim(),
        source: 'Popup Modal',
      });
      setSubmitting(false);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', services: [], message: '' });
    } catch {
      setSubmitting(false);
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Start a project with onyt"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0c0a08] text-[#F2EDE6] p-6 sm:p-9 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close popup"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-[#FF4D00] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {status === 'success' ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--d)' }}>
              Message sent!
            </h3>
            <p className="text-sm sm:text-base text-white/70 max-w-md mx-auto">
              Thanks for reaching out. A senior lead on the onyt team will get back to you within one working day.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-2 px-7 py-3 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white font-mono text-xs uppercase tracking-wider font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="pr-10 flex flex-col gap-1.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ fontFamily: 'var(--d)' }}>
                {popupCopy.headingPlain} <span className="text-[#FF4D00]">{popupCopy.headingAccent}</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/60">
                {popupCopy.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-white/80">
                  Name <span className="text-[#FF4D00]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/15 bg-[#070605] px-4 py-3 text-sm text-[#F2EDE6] placeholder:text-white/30 focus:border-[#FF4D00] outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-white/80">
                  Email <span className="text-[#FF4D00]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/15 bg-[#070605] px-4 py-3 text-sm text-[#F2EDE6] placeholder:text-white/30 focus:border-[#FF4D00] outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/80">
                Phone <span className="text-white/40">(optional)</span>
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+91 00000 00000"
                className="w-full rounded-xl border border-white/15 bg-[#070605] px-4 py-3 text-sm text-[#F2EDE6] placeholder:text-white/30 focus:border-[#FF4D00] outline-none"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-semibold text-white/80 block">
                What do you need help with? <span className="text-[#FF4D00]">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((svc) => {
                  const active = form.services.includes(svc);
                  return (
                    <button
                      type="button"
                      key={svc}
                      onClick={() => toggleService(svc)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${active
                        ? 'bg-[#FF4D00] text-white border-[#FF4D00]'
                        : 'bg-[#070605] text-white/75 border-white/15 hover:border-[#FF4D00]/50'
                        }`}
                    >
                      {svc}
                    </button>
                  );
                })}
              </div>
              {serviceError && (
                <p className="text-xs text-[#FF4D00]">Please select at least one service.</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/80">
                Project brief <span className="text-[#FF4D00]">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Tell us about your goals, timeline, and what you're building..."
                className="w-full rounded-xl border border-white/15 bg-[#070605] px-4 py-3 text-sm text-[#F2EDE6] placeholder:text-white/30 focus:border-[#FF4D00] outline-none resize-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-xs text-rose-400">Something went wrong. Please try again or email hello@onyt.in.</p>
            )}

            <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/10">
              <span className="font-mono text-[11px] text-white/40 hidden sm:inline">
                hello@onyt.in · +91 90339 21032 · +91 77788 88017
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="!ml-auto inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_24px_rgba(255,77,0,0.35)] cursor-pointer disabled:opacity-50"
              >
                <span>{submitting ? 'Sending...' : 'Send message'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
