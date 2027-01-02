'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import Link from 'next/link';
import { leadsService } from '@/services/leads.service';
import { useSiteContent } from '@/hooks/useSiteContent';

const CTA_TAGS = ['Performance', 'Branding', 'Website', 'App'];

export default function Cta() {
  const { data } = useSiteContent('home');
  const c = data.cta;
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [isError, setIsError] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/\S+@\S+\.\S+/.test(trimmedEmail)) {
      setIsError(true);
      setStatusMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setIsError(false);
    setStatusMsg('');
    try {
      const nameFromEmail = trimmedEmail.split('@')[0]?.slice(0, 80) || 'Quick Enquiry';
      const chosen = selectedTags.length > 0 ? selectedTags : ['General Inquiry'];
      await leadsService.submitContactMessage({
        name: nameFromEmail,
        phone: 'Not provided',
        email: trimmedEmail,
        services: chosen,
        message: `Quick enquiry from website CTA (${chosen.join(', ')})`,
        source: 'CTA Quick Form',
      });
      setStatusMsg('Thank you! We’ll reply within one working day.');
      setEmail('');
      setSelectedTags([]);
    } catch {
      setIsError(true);
      setStatusMsg('Something went wrong. Please try again or email hello@onyt.in.');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <section className="ctx" id="contact">
      <div className="ctx-wrap">
        <div className="cx">
          <div className="rv">
            <h2>{c.headingPlain} <span style={{ color: 'var(--ac)' }}>{c.headingAccent}</span></h2>
            <div className="av">
              <i></i>{c.availability}
            </div>
          </div>
          <a className="spin rv" href={`mailto:${c.email}`} aria-label="Email onyt">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="cp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#cp" textLength="488" lengthAdjust="spacing">
                  Let’s talk ✦ Let’s talk ✦ Let’s talk ✦ Let’s talk ✦ Let’s talk ✦{' '}
                </textPath>
              </text>
            </svg>
            <b>↗</b>
          </a>
        </div>

        <div className="cr rv">
          <a className="cl2" href={`mailto:${c.email}`}>
            <small>Start a project</small>
            <b style={{ fontFamily: 'var(--d)' }}>{c.email}</b>
            <i>↗</i>
          </a>
          <div className="cl2">
            <small>Call us</small>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', alignItems: 'baseline', position: 'relative', zIndex: 1 }}>
              <a href={`tel:${c.phone1.replace(/\s+/g, '')}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <b style={{ fontFamily: 'var(--d)' }}>{c.phone1}</b>
              </a>
              <span style={{ opacity: 0.45, fontWeight: 400 }}>/</span>
              <a href={`tel:${c.phone2.replace(/\s+/g, '')}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <b style={{ fontFamily: 'var(--d)' }}>{c.phone2}</b>
              </a>
            </span>
            <i>↗</i>
          </div>
          <a className="cl2" href={c.instagramUrl} target="_blank" rel="noopener noreferrer">
            <small>Follow us</small>
            <b style={{ fontFamily: 'var(--d)' }}>Instagram</b>
            <i>↗</i>
          </a>
        </div>

        <div className="fm rv">
          <small>{c.quickFormLabel}</small>
          <div className="fm-body">
            <form className="cf2" id="cf" onSubmit={handleSubmit}>
              <div className="cc" id="cc">
                {CTA_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={selectedTags.includes(tag) ? 'on' : ''}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <div className="pf">
                <input
                  id="f2"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                />
                <button className="btn" type="submit" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send ↗'}
                </button>
              </div>
              <p className="ok" id="ok" style={isError ? { color: '#ef4444' } : undefined}>
                {statusMsg}
              </p>
            </form>
            <div className="fm-alt">
              <Link href="/contact" className="btn g" style={{ fontSize: '12px', padding: '6px 16px' }}>
                {c.fullFormLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
