'use client';
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Footer() {
  const fbigRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fbigRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('on');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('on');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <footer id="ft">
        <div ref={fbigRef} className="fbig rv">
          <img alt="onyt" src="/logo-large.png" />
        </div>
        <div className="fcols">
          <div>
            <img
              src="/onyt-01.png"
              alt="onyt"
              style={{
                height: '56px',
                width: 'auto',
                objectFit: 'contain',
                objectPosition: 'left',
                marginBottom: '12px',
                display: 'block',
              }}
            />
            <p>Performance Marketing / Branding / Websites / Apps</p>
            <p className="m">India · Working worldwide</p>
          </div>
          <div>
            <h4>Connect</h4>
            <a href="mailto:hello@onyt.in">hello@onyt.in</a>
            <a href="tel:+919033921032">+91 90339 21032</a>
            <a href="tel:+917778888017">+91 77788 88017</a>
            <Link href="/contact" style={{ marginTop: '8px', color: 'var(--ac)' }}>
              Contact form ↗
            </Link>
          </div>
          <div>
            <h4>Quick links</h4>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/case-studies">Case Studies</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link href="/services/brand-identity">Branding</Link>
            <Link href="/services/performance-marketing">Digital Marketing</Link>
            <Link href="/services/website-development">Website &amp; App Development</Link>
            <Link href="/services/scaling-cro">Scaling &amp; CRO</Link>
            <Link href="/services/cyber-security">Cyber Security</Link>
            <Link href="/services" style={{ color: 'var(--ac)' }}>All Services ↗</Link>
          </div>
          <div>
            <h4>Industries</h4>
            <Link href="/industries/manufacturing">Manufacturing</Link>
            <Link href="/industries/healthcare">Healthcare</Link>
            <Link href="/industries/ecommerce">E-Commerce</Link>
            <Link href="/industries/fintech">FinTech &amp; SaaS</Link>
            <Link href="/industries" style={{ color: 'var(--ac)' }}>All Industries ↗</Link>
          </div>
        </div>
        <div className="fb2">
          <span>© 2026 onyt. All rights reserved.</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
